import React, { useState } from 'react';
import axios from 'axios';
import './AddRestaurantPage.css';

export default function AddRestaurantPage() {
  const [formData, setFormData] = useState({
    restaurant_name: '',
    restaurant_email: '',
    restaurant_phone: '',
    restaurant_description: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};

    if (!formData.restaurant_name.trim()) {
      newErrors.restaurant_name = 'اسم المطعم مطلوب';
    }

    if (!formData.restaurant_email.trim()) {
      newErrors.restaurant_email = 'البريد الإلكتروني مطلوب';
    } else if (!formData.restaurant_email.includes('@')) {
      newErrors.restaurant_email = 'صيغة البريد غير صحيحة';
    }

    if (!formData.restaurant_phone.trim()) {
      newErrors.restaurant_phone = 'رقم الهاتف مطلوب';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/restaurants', formData);

      setSuccess('تم إضافة المطعم بنجاح!');
      setFormData({
        restaurant_name: '',
        restaurant_email: '',
        restaurant_phone: '',
        restaurant_description: ''
      });

      // الرجوع للـ Dashboard بعد ثانيتين
      setTimeout(() => {
        window.location.href = '/dashboard';
      }, 2000);

    } catch (err: any) {
      setError('حدث خطأ في إضافة المطعم. حاول مرة أخرى');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    window.location.href = '/dashboard';
  };

  return (
    <div className="add-restaurant-page">
      <div className="form-container">
        <div className="form-header">
          <h1>إضافة مطعم جديد</h1>
          <p>ملء البيانات الأساسية للمطعم</p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit} className="restaurant-form">
          <div className="form-group">
            <label>اسم المطعم *</label>
            <input
              type="text"
              name="restaurant_name"
              value={formData.restaurant_name}
              onChange={handleChange}
              placeholder="أدخل اسم المطعم"
              className={errors.restaurant_name ? 'input-error' : ''}
            />
            {errors.restaurant_name && <span className="field-error">{errors.restaurant_name}</span>}
          </div>

          <div className="form-group">
            <label>البريد الإلكتروني *</label>
            <input
              type="email"
              name="restaurant_email"
              value={formData.restaurant_email}
              onChange={handleChange}
              placeholder="أدخل البريد الإلكتروني"
              className={errors.restaurant_email ? 'input-error' : ''}
            />
            {errors.restaurant_email && <span className="field-error">{errors.restaurant_email}</span>}
          </div>

          <div className="form-group">
            <label>رقم الهاتف *</label>
            <input
              type="tel"
              name="restaurant_phone"
              value={formData.restaurant_phone}
              onChange={handleChange}
              placeholder="أدخل رقم الهاتف"
              className={errors.restaurant_phone ? 'input-error' : ''}
            />
            {errors.restaurant_phone && <span className="field-error">{errors.restaurant_phone}</span>}
          </div>

          <div className="form-group">
            <label>الوصف</label>
            <textarea
              name="restaurant_description"
              value={formData.restaurant_description}
              onChange={handleChange}
              placeholder="أدخل وصف المطعم (اختياري)"
              rows={5}
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'جاري الإضافة...' : 'إضافة المطعم'}
            </button>
            <button type="button" className="btn btn-secondary" onClick={handleCancel}>
              إلغاء
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}