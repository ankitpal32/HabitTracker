const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const path = require("node:path");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config({ path: path.resolve(__dirname, "../.env") });
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

// Isolate all test writes into a dedicated test database
process.env.MONGODB_DB_NAME = "HabitTracker_AuditTest";
process.env.NODE_ENV = "test";

const app = require("../server");
const connectDB = require("../config/db");
const User = require("../models/User");
const Habit = require("../models/Habit");

let server;
let baseUrl;

const request = async (method, urlPath, { body, token } = {}) => {
  const headers = {};
  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${baseUrl}${urlPath}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined
  });

  let data = null;
  const text = await res.text();
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }

  return { status: res.status, data };
};

test.before(async () => {
  await connectDB();
  await User.deleteMany({});
  await Habit.deleteMany({});

  server = http.createServer(app);
  await new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      baseUrl = `http://127.0.0.1:${addr.port}`;
      resolve();
    });
  });
});

test.after(async () => {
  if (mongoose.connection.readyState === 1) {
    await User.deleteMany({});
    await Habit.deleteMany({});
  }
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close();
  }
});

test("Health check reports backend and database connected", async () => {
  const res = await request("GET", "/api/health");
  assert.equal(res.status, 200);
  assert.equal(res.data.status, "ok");
  assert.equal(res.data.database, "connected");
});

test("Full Auth, Habit CRUD, Streak, and Multi-User Isolation flow", async () => {
  const suffix = Date.now();
  const user1 = {
    name: "Audit User One",
    email: `audit1+${suffix}@example.com`,
    password: "Password@123"
  };
  const user2 = {
    name: "Audit User Two",
    email: `audit2+${suffix}@example.com`,
    password: "Password@123"
  };

  // 1. Unauthenticated request blocked
  const unauthRes = await request("GET", "/api/habits");
  assert.equal(unauthRes.status, 401);

  // 2. Invalid token blocked
  const badTokenRes = await request("GET", "/api/habits", { token: "invalid.token.here" });
  assert.equal(badTokenRes.status, 401);

  // 3. Reject non-string / NoSQL injection payload on register
  const injRes = await request("POST", "/api/auth/register", {
    body: { name: "Bad", email: { $ne: "" }, password: "Password@123" }
  });
  assert.equal(injRes.status, 400);

  // 4. Register User 1 (with '+' in email)
  const reg1 = await request("POST", "/api/auth/register", { body: user1 });
  assert.equal(reg1.status, 201);
  assert.equal(reg1.data.user.email, user1.email.toLowerCase());

  // 5. Duplicate registration rejected with 409
  const dupReg = await request("POST", "/api/auth/register", { body: user1 });
  assert.equal(dupReg.status, 409);

  // 6. Login wrong password rejected
  const badLogin = await request("POST", "/api/auth/login", {
    body: { email: user1.email, password: "WrongPassword" }
  });
  assert.equal(badLogin.status, 401);

  // 7. Login User 1
  const login1 = await request("POST", "/api/auth/login", {
    body: { email: user1.email, password: user1.password }
  });
  assert.equal(login1.status, 200);
  assert.ok(login1.data.token);
  const token1 = login1.data.token;

  // 8. Verify /api/auth/me returns DB user without password
  const me1 = await request("GET", "/api/auth/me", { token: token1 });
  assert.equal(me1.status, 200);
  assert.equal(me1.data.user.name, user1.name);
  assert.equal(me1.data.user.password, undefined);

  // 9. Update profile
  const profUpd = await request("PUT", "/api/auth/profile", {
    token: token1,
    body: { name: "Audit User Updated", email: user1.email }
  });
  assert.equal(profUpd.status, 200);
  assert.equal(profUpd.data.user.name, "Audit User Updated");

  // 10. Create habit
  const createRes = await request("POST", "/api/habits", {
    token: token1,
    body: { name: "Read 20 pages", frequency: "Daily" }
  });
  assert.equal(createRes.status, 201);
  assert.equal(createRes.data.name, "Read 20 pages");
  const habitId = createRes.data._id;

  // 11. Read habits (persistence check)
  const listRes = await request("GET", "/api/habits", { token: token1 });
  assert.equal(listRes.status, 200);
  assert.equal(listRes.data.length, 1);
  assert.equal(listRes.data[0]._id, habitId);

  // 12. Update habit
  const updRes = await request("PUT", `/api/habits/${habitId}`, {
    token: token1,
    body: { name: "Read 30 pages", frequency: "Daily" }
  });
  assert.equal(updRes.status, 200);
  assert.equal(updRes.data.name, "Read 30 pages");

  // 13. Complete habit & streak calculation
  const compRes = await request("PUT", `/api/habits/${habitId}/complete`, { token: token1 });
  assert.equal(compRes.status, 200);
  assert.equal(compRes.data.completedToday, true);
  assert.equal(compRes.data.streak, 1);
  assert.equal(compRes.data.completedDates.length, 1);

  // Completing again same day is idempotent
  const compAgainRes = await request("PUT", `/api/habits/${habitId}/complete`, { token: token1 });
  assert.equal(compAgainRes.status, 200);
  assert.equal(compAgainRes.data.streak, 1);
  assert.equal(compAgainRes.data.completedDates.length, 1);

  // 14. Register & login User 2 -> verify strict data isolation
  const reg2 = await request("POST", "/api/auth/register", { body: user2 });
  assert.equal(reg2.status, 201);
  const login2 = await request("POST", "/api/auth/login", {
    body: { email: user2.email, password: user2.password }
  });
  const token2 = login2.data.token;

  const list2 = await request("GET", "/api/habits", { token: token2 });
  assert.equal(list2.status, 200);
  assert.equal(list2.data.length, 0);

  const getOther = await request("GET", `/api/habits/${habitId}`, { token: token2 });
  assert.equal(getOther.status, 404);

  const updOther = await request("PUT", `/api/habits/${habitId}`, {
    token: token2,
    body: { name: "Hacked" }
  });
  assert.equal(updOther.status, 404);

  const delOther = await request("DELETE", `/api/habits/${habitId}`, { token: token2 });
  assert.equal(delOther.status, 404);

  // 15. Delete habit as User 1
  const delRes = await request("DELETE", `/api/habits/${habitId}`, { token: token1 });
  assert.equal(delRes.status, 200);

  const listAfterDel = await request("GET", "/api/habits", { token: token1 });
  assert.equal(listAfterDel.status, 200);
  assert.equal(listAfterDel.data.length, 0);

  // 16. Change password & login with new password
  const pwRes = await request("PUT", "/api/auth/password", {
    token: token1,
    body: { currentPassword: user1.password, newPassword: "NewPassword@123" }
  });
  assert.equal(pwRes.status, 200);

  const loginNewPw = await request("POST", "/api/auth/login", {
    body: { email: user1.email, password: "NewPassword@123" }
  });
  assert.equal(loginNewPw.status, 200);
  assert.ok(loginNewPw.data.token);
});
