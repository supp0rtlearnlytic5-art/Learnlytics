import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios"; // ✅ Added Axios
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password || !role) {
      alert("Please fill all fields and select a role.");
      return;
    }

    setIsLoading(true);

    try {
      // ✅ Replaced fetch with Axios
      const response = await axios.post("http://localhost:5000/api/auth/login", {
        loginId: email,
        password,
      });

      const data = response.data;

      if (response.status === 200) {
        const { fullName, role: userRole, email } = data.user;
        localStorage.setItem("user", JSON.stringify(data.user));

        // ✅ Redirect based on selected role
        if (role === "Student") navigate("/student-dashboard");
        else if (role === "Teacher") navigate("/teacher-dashboard");
        else if (role === "Parent") navigate("/parent-dashboard");
        else if (role === "Administrator") navigate("/admin-dashboard");
        else navigate("/");
      }
    } catch (error) {
      if (error.response && error.response.data?.message) {
        alert(error.response.data.message);
      } else {
        alert("Server error. Please try again later.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = (provider) => {
    alert(`${provider} login will be integrated soon!`);
  };

  const goToSignup = () => {
    navigate("/signup");
  };

  const goToForgotPassword = () => {
    alert("Password recovery feature coming soon!");
  };

  return (
    <div className="login-page">
      {/* Left Side - Branding/Information */}
      <div className="login-left">
        <div className="brand-section">
          <div className="logo-container">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
              <path d="M2 17l10 5 10-5"></path>
              <path d="M2 12l10 5 10-5"></path>
            </svg>
            <h1>Learnlytics</h1>
          </div>
          <p className="tagline">Welcome Back to Smart Learning</p>

          <div className="stats-grid">
            <div className="stat-box">
              <div className="stat-icon">📊</div>
              <h3>50K+</h3>
              <p>Active Users</p>
            </div>
            <div className="stat-box">
              <div className="stat-icon">🎓</div>
              <h3>1,200+</h3>
              <p>Schools</p>
            </div>
            <div className="stat-box">
              <div className="stat-icon">⭐</div>
              <h3>98%</h3>
              <p>Satisfaction</p>
            </div>
          </div>

          <div className="features-showcase">
            <div className="showcase-item">
              <div className="showcase-icon">✓</div>
              <p>Real-time performance tracking</p>
            </div>
            <div className="showcase-item">
              <div className="showcase-icon">✓</div>
              <p>AI-powered learning insights</p>
            </div>
            <div className="showcase-item">
              <div className="showcase-icon">✓</div>
              <p>Collaborative education platform</p>
            </div>
          </div>

          <div className="testimonial">
            <p>"Learnlytics has transformed how we track and improve student outcomes. It's intuitive and powerful!"</p>
            <div className="testimonial-author">
              <div className="author-avatar">MS</div>
              <div>
                <strong>Dr. Maya Singh</strong>
                <span>Principal, Modern Academy</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="login-right">
        <div className="login-container">
          <div className="login-header">
            <h2>Welcome Back</h2>
            <p className="subtitle">Log in to continue your learning journey</p>
          </div>

          <div className="social-login">
            <button type="button" className="social-btn google-btn" onClick={() => handleSocialLogin("Google")}>
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continue with Google
            </button>

            <button type="button" className="social-btn github-btn" onClick={() => handleSocialLogin("GitHub")}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
              </svg>
              Continue with GitHub
            </button>
          </div>

          <div className="divider"><span>or</span></div>

          <form onSubmit={handleSubmit}>
            {/* Email */}
            <div className="input-group">
              <label htmlFor="email">Email Address</label>
              <div className="input-wrapper">
                <svg className="input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
                <input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            {/* Role */}
            <div className="input-group">
              <label htmlFor="role">Select Role</label>
              <div className="input-wrapper">
                <svg className="input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
                <select
                  id="role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option value="">Choose your role</option>
                  <option value="Teacher">Teacher</option>
                  <option value="Student">Student</option>
                  <option value="Parent">Parent</option>
                  <option value="Administrator">Administrator</option>
                </select>
              </div>
            </div>

            {/* Password */}
            <div className="input-group">
              <label htmlFor="password">Password</label>
              <div className="input-wrapper password-field">
                <svg className="input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <span
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "👁️" : "👁️‍🗨️"}
                </span>
              </div>
            </div>

            <div className="form-options">
              <label className="remember-me">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              <button
                type="button"
                className="forgot-link"
                onClick={goToForgotPassword}
              >
                Forgot password?
              </button>
            </div>

            <button type="submit" className="primary-btn" disabled={isLoading}>
              {isLoading ? (
                <>
                  <span className="spinner"></span>
                  Logging in...
                </>
              ) : (
                <>
                  Log In
                  <svg className="btn-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </>
              )}
            </button>
          </form>

          <div className="already-account">
            Don't have an account?{" "}
            <span className="signup-link" onClick={goToSignup}>
              Create account
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
