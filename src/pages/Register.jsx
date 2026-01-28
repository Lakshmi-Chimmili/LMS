import { useState } from "react";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [user, setUser] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    // Strong password validation
    const strongPassword = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
    if (!strongPassword.test(password)) {
      alert(
        "Password must contain at least 8 chars, 1 uppercase, 1 number, 1 symbol"
      );
      return;
    }

    const newUser = { name, email, password };
    setUser(newUser);
    setSuccess(true);
    e.target.reset();
    setShowPassword(false);
  };

  return (
    <div className="page register-bg">
      <form className="card" onSubmit={handleRegister}>
        <h2>Register</h2>
        {success && <div className="success-msg">✅ Account Created Successfully!</div>}

        <input name="name" placeholder="Full Name" required />
        <input name="email" type="email" placeholder="Email" required />
        <input
          name="password"
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          required
        />
        <label className="show">
          <input type="checkbox" onChange={() => setShowPassword(!showPassword)} /> Show password
        </label>
        <small>Password must have 8+ chars, 1 uppercase, 1 number, 1 symbol</small>

        <button>Create Account</button>
      </form>

      {/* PROFILE AVATAR */}
      {user && (
        <div className="profile-widget">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="avatar"
            onClick={() => setProfileOpen(!profileOpen)}
          />

          {/* DROPDOWN */}
          {profileOpen && (
            <div className="profile-dropdown">
              <h3>{user.name}</h3>
              <p>
                <strong>Email:</strong> {user.email}
              </p>
              <p>
                <strong>Password:</strong>{" "}
                <span>{showPassword ? user.password : "••••••••"}</span>
              </p>
              <label className="show">
                <input
                  type="checkbox"
                  checked={showPassword}
                  onChange={() => setShowPassword(!showPassword)}
                />{" "}
                Show password
              </label>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
