const DEV_FALLBACK_JWT_SECRET = "habit_tracker_dev_jwt_secret_key";

/**
 * Returns the configured JWT signing secret.
 * In production, JWT_SECRET must be explicitly set.
 */
const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET && process.env.JWT_SECRET.trim();
  if (secret) {
    return secret;
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error("JWT_SECRET environment variable is required in production.");
  }

  return DEV_FALLBACK_JWT_SECRET;
};

module.exports = { getJwtSecret };
