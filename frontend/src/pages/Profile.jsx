import { useEffect, useState } from "react";
import api, { getErrorMessage } from "../services/api";
import {
  FiLayers,
  FiCheckCircle,
  FiZap,
  FiCamera,
  FiUser,
  FiMail,
  FiLock,
  FiEdit3
} from "react-icons/fi";
import {
  PageHeader,
  StatCard,
  Button,
  Input,
  Modal,
  Toast
} from "../components/ui";

const getAvatarKey = (u) => (u?.id ? `profileImage_${u.id}` : "profileImage");

function Profile() {
  const [habits, setHabits] = useState([]);
  const [showEdit, setShowEdit] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  });

  const [name, setName] = useState(() => currentUser?.name || "");
  const [email, setEmail] = useState(() => currentUser?.email || "");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [avatar, setAvatar] = useState(
    () => localStorage.getItem(getAvatarKey(currentUser)) || ""
  );
  const [loading, setLoading] = useState(false);
  const [editError, setEditError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2600);
  };

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const [meRes, habitsRes] = await Promise.all([
          api.get("/auth/me"),
          api.get("/habits")
        ]);
        if (meRes.data?.user) {
          setCurrentUser(meRes.data.user);
          setName(meRes.data.user.name || "");
          setEmail(meRes.data.user.email || "");
          localStorage.setItem("user", JSON.stringify(meRes.data.user));
          setAvatar(localStorage.getItem(getAvatarKey(meRes.data.user)) || "");
          window.dispatchEvent(new Event("userUpdated"));
        }
        setHabits(habitsRes.data);
      } catch (error) {
        console.error("Error loading profile data:", error);
      }
    };

    fetchProfileData();
  }, []);

  const totalCompleted = habits.reduce(
    (acc, h) => acc + (h.completedDates?.length || 0),
    0
  );
  const bestStreak =
    habits.length === 0 ? 0 : Math.max(...habits.map((h) => Number(h.streak) || 0));

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      showToast("Please select a valid image file.", "error");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      showToast("Please choose an image smaller than 2MB.", "error");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      localStorage.setItem(getAvatarKey(currentUser), reader.result);
      setAvatar(reader.result);
      window.dispatchEvent(new Event("userUpdated"));
      showToast("Profile photo updated");
    };
    reader.readAsDataURL(file);
  };

  const handleProfileUpdate = async (event) => {
    event.preventDefault();
    setEditError("");

    if (!name.trim()) {
      setEditError("Name is required.");
      return;
    }
    if (!email.trim()) {
      setEditError("Email is required.");
      return;
    }

    try {
      setLoading(true);
      const response = await api.put("/auth/profile", {
        name: name.trim(),
        email: email.trim()
      });

      localStorage.setItem("user", JSON.stringify(response.data.user));
      setCurrentUser(response.data.user);
      window.dispatchEvent(new Event("userUpdated"));
      setShowEdit(false);
      showToast("Profile updated successfully");
    } catch (error) {
      console.error("Error updating profile:", error);
      setEditError(getErrorMessage(error, "Could not update profile details."));
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordChange = async (event) => {
    event.preventDefault();
    setPasswordError("");
    setPasswordSuccess("");

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError("Please fill all password fields.");
      return;
    }
    if (newPassword.length < 6) {
      setPasswordError("New password must be at least 6 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);
      await api.put("/auth/password", { currentPassword, newPassword });
      setPasswordSuccess("Password updated successfully.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      showToast("Password changed successfully");

      setTimeout(() => {
        setShowPassword(false);
        setPasswordSuccess("");
      }, 1200);
    } catch (error) {
      console.error("Error changing password:", error);
      setPasswordError(getErrorMessage(error, "Could not change password."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-view">
      <PageHeader
        pretitle="ACCOUNT"
        title="User Profile"
        subtitle="Manage your personal credentials, avatar, and account overview."
      />

      <section className="profile-header-card">
        <div className="profile-header-left">
          <div className="profile-avatar-container">
            <div className="profile-avatar-display">
              {avatar ? (
                <img src={avatar} alt="User Profile" />
              ) : (
                <span>{currentUser?.name?.charAt(0).toUpperCase() || "U"}</span>
              )}
            </div>

            <label className="avatar-camera-btn" title="Change photo">
              <FiCamera />
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                style={{ display: "none" }}
              />
            </label>
          </div>

          <div>
            <h2 className="profile-user-name">{currentUser?.name || "User"}</h2>
            <p className="profile-user-email">{currentUser?.email || "No email"}</p>
          </div>
        </div>

        <div className="profile-header-actions">
          <Button
            variant="primary"
            onClick={() => {
              setName(currentUser?.name || "");
              setEmail(currentUser?.email || "");
              setEditError("");
              setShowEdit(true);
            }}
          >
            <FiEdit3 /> Edit Profile
          </Button>
          <Button
            variant="secondary"
            onClick={() => {
              setPasswordError("");
              setPasswordSuccess("");
              setShowPassword(true);
            }}
          >
            <FiLock /> Change Password
          </Button>
        </div>
      </section>

      <section className="stats-grid three-col">
        <StatCard
          title="Total Habits"
          value={habits.length}
          description="Active routines"
          icon={<FiLayers />}
          tone="violet"
        />
        <StatCard
          title="Completions"
          value={totalCompleted}
          description="Finished check-ins"
          icon={<FiCheckCircle />}
          tone="green"
        />
        <StatCard
          title="Best Streak"
          value={`${bestStreak}d`}
          description="Days at your peak"
          icon={<FiZap />}
          tone="orange"
        />
      </section>

      <section className="dashboard-section">
        <div className="section-header-compact">
          <div>
            <span className="section-pretitle">DETAILS</span>
            <h3 className="section-title">Account Information</h3>
          </div>
        </div>

        <div className="account-details-grid">
          <div className="account-detail-item">
            <div className="detail-icon"><FiUser /></div>
            <div className="detail-meta">
              <span className="detail-label">Full Name</span>
              <strong className="detail-val">{currentUser?.name || "Not specified"}</strong>
            </div>
          </div>

          <div className="account-detail-item">
            <div className="detail-icon"><FiMail /></div>
            <div className="detail-meta">
              <span className="detail-label">Email Address</span>
              <strong className="detail-val">{currentUser?.email || "Not specified"}</strong>
            </div>
          </div>
        </div>
      </section>

      <Modal
        isOpen={showEdit}
        onClose={() => setShowEdit(false)}
        title="Edit Profile"
      >
        <form onSubmit={handleProfileUpdate} className="modal-form">
          <Input
            label="Full Name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name"
            disabled={loading}
          />
          <Input
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            disabled={loading}
          />
          {editError && <div className="form-error-msg">{editError}</div>}
          <div className="modal-actions">
            <Button variant="secondary" onClick={() => setShowEdit(false)} disabled={loading}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" loading={loading}>
              {loading ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={showPassword}
        onClose={() => setShowPassword(false)}
        title="Change Password"
      >
        <form onSubmit={handlePasswordChange} className="modal-form">
          <Input
            label="Current Password"
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Enter current password"
            disabled={loading}
          />
          <Input
            label="New Password"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="At least 6 characters"
            disabled={loading}
          />
          <Input
            label="Confirm New Password"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Repeat new password"
            disabled={loading}
          />
          {passwordError && <div className="form-error-msg">{passwordError}</div>}
          {passwordSuccess && (
            <div className="auth-inline-alert success" style={{ marginBottom: 0 }}>
              <FiCheckCircle /> <span>{passwordSuccess}</span>
            </div>
          )}
          <div className="modal-actions">
            <Button variant="secondary" onClick={() => setShowPassword(false)} disabled={loading}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" loading={loading}>
              {loading ? "Updating..." : "Update Password"}
            </Button>
          </div>
        </form>
      </Modal>

      <Toast toast={toast} />
    </div>
  );
}

export default Profile;
