import React, { useState } from 'react';
import axios from 'axios';
import './LoginPage.css';
import loginBg from '../../assets/images/LoginPage.jpg';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [errors, setErrors] = useState<{email?: string; password?: string}>({});

  // التحقق من صحة البيانات
  const validateForm = () => {
    const newErrors: {email?: string; password?: string} = {};

    // التحقق من البريد
    if (!email.trim()) {
      newErrors.email = 'البريد الإلكتروني مطلوب';
    } else if (!email.includes('@')) {
      newErrors.email = 'صيغة البريد غير صحيحة';
    }

    // التحقق من كلمة المرور
    if (!password.trim()) {
      newErrors.password = 'كلمة المرور مطلوبة';
    } else if (password.length < 6) {
      newErrors.password = 'كلمة المرور يجب أن تكون 6 أحرف على الأقل';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    setError('');

    // التحقق من الصحة أولاً
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/developers/login', {
        email,
        password
      });

      localStorage.setItem('token', response.data.token);
      localStorage.setItem('developer_email', response.data.developer.email);

      window.location.href = '/dashboard';
      
    } catch (err: any) {
      if (err.response?.status === 401) {
        setError('البريد أو كلمة المرور غير صحيحة');
      } else {
        setError('حدث خطأ في الاتصال، حاول مرة أخرى');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div 
      className="login-page-wrapper"
      style={{ backgroundImage: `url(${loginBg})` }}
    >
      <div className="login-container">
        <h2 className="login-subtitle">تسجيل دخول إلى لوحة التحكم</h2>

        <div className="login-form-card">
          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label className="form-label">EMAIL</label>
              <input
                type="email"
                className={`form-input ${errors.email ? 'input-error' : ''}`}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="أدخل بريدك الإلكتروني"
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">PASSWORD</label>
              <input
                type="password"
                className={`form-input ${errors.password ? 'input-error' : ''}`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="أدخل كلمة المرور"
              />
              {errors.password && <span className="field-error">{errors.password}</span>}
            </div>

            <button type="submit" className="login-submit-btn" disabled={loading}>
              {loading ? 'جاري التحميل...' : 'تسجيل الدخول'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}