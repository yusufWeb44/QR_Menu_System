import React, { useState } from "react";
import "./LoginPage.css";
import logo from '../../../public/assets/images/LoginPage.jpg';

export default function LoginPage() {
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // تخزين بيانات وهمية
    localStorage.setItem("token", "fake_token_123");
    localStorage.setItem("developer_email", "demo@jibo.com");

    // الانتقال إلى لوحة التحكم
    window.location.href = "/dashboard";
  };

  return (
    <div
      className="login-page-wrapper"
      style={{ backgroundImage: `url(${loginBg})` }}
    >
      <div className="login-container">
        <h2 className="login-subtitle">تسجيل دخول إلى لوحة التحكم</h2>

        <div className="login-form-card">
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label className="form-label">EMAIL</label>
              <input
                type="email"
                className="form-input"
                value="demo@jibo.com"
                readOnly
              />
            </div>

            <div className="form-group">
              <label className="form-label">PASSWORD</label>
              <input
                type="password"
                className="form-input"
                value="123456"
                readOnly
              />
            </div>

            <button
              type="submit"
              className="login-submit-btn"
              disabled={loading}
            >
              {loading ? "جاري الدخول..." : "تسجيل الدخول"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
