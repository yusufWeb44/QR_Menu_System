import React, { useState } from "react";
import axios from "axios";
import styles from './AddRestaurantPage.module.css';
import logo from '../../../public/assets/images/VECTECH.png';

export default function AddRestaurantPage() {
  // ========== States ==========
  const [formData, setFormData] = useState({
    restaurant_name: "",
    restaurant_email: "",
    restaurant_phone: "",
    restaurant_description: "",
  });

  const [errors, setErrors] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const token = localStorage.getItem("token");
  const email = localStorage.getItem("developer_email");

  // ========== Validation ==========
  const validateForm = () => {
    const newErrors: any = {};

    if (!formData.restaurant_name.trim()) {
      newErrors.restaurant_name = "اسم المطعم مطلوب";
    }
    
    if (!formData.restaurant_email.trim()) {
      newErrors.restaurant_email = "البريد الإلكتروني مطلوب";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.restaurant_email)) {
      newErrors.restaurant_email = "البريد الإلكتروني غير صحيح";
    }

    if (!formData.restaurant_phone.trim()) {
      newErrors.restaurant_phone = "رقم الهاتف مطلوب";
    } else if (!/^\d{7,}$/.test(formData.restaurant_phone.replace(/[^0-9]/g, ""))) {
      newErrors.restaurant_phone = "رقم الهاتف يجب أن يكون 7 أرقام على الأقل";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ========== Handlers ==========
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const response = await axios.post(
        "http://localhost:5000/api/restaurants",
        formData
      );

      setSuccessMessage("تم إضافة المطعم بنجاح!");
      
      // Reset form
      setFormData({
        restaurant_name: "",
        restaurant_email: "",
        restaurant_phone: "",
        restaurant_description: "",
      });

      // Redirect after 1.5 seconds
      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 1500);
    } catch (error: any) {
      console.error("Error creating restaurant:", error);
      
      const message = error.response?.data?.message || "حدث خطأ في إضافة المطعم";
      setErrorMessage(message);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    window.location.href = "/dashboard";
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("developer_email");
    window.location.href = "/login";
  };

  // Check authentication
  if (!token) {
    window.location.href = "/login";
    return null;
  }

  return (
    <div className={styles["add-restaurant-page"]}>
      {/* ========== NAVBAR ========== */}
      <div className={styles.navbar}>
        <div className={styles["navbar-left"]}>
          <img
            className={styles.logo}
            src={logo}
            alt="Logo"
          />
        </div>
        <div className={styles["navbar-right"]}>
          <span className={styles["user-email"]}>{email}</span>
          <button onClick={handleLogout} className={styles["logout-btn"]}>
            تسجيل الخروج
          </button>
        </div>
      </div>

      {/* ========== CONTENT ========== */}
      <div className={styles["page-content"]}>
        <div className={styles["form-container"]}>
          <h1 className={styles["page-title"]}>إضافة مطعم جديد</h1>

          {/* ========== SUCCESS MESSAGE ========== */}
          {successMessage && (
            <div className={`${styles["message"]} ${styles.success}`}>
              ✓ {successMessage}
            </div>
          )}

          {/* ========== ERROR MESSAGE ========== */}
          {errorMessage && (
            <div className={`${styles["message"]} ${styles.error}`}>
              ✕ {errorMessage}
            </div>
          )}

          {/* ========== FORM ========== */}
          <form onSubmit={handleSubmit} className={styles["form"]}>
            {/* Row 1: Restaurant Name */}
            <div className={styles["form-group"]}>
              <label htmlFor="restaurant_name">اسم المطعم :</label>
              <input
                id="restaurant_name"
                type="text"
                name="restaurant_name"
                value={formData.restaurant_name}
                onChange={handleInputChange}
                placeholder="أدخل اسم المطعم"
                className={`${styles["form-input"]} ${errors.restaurant_name ? styles.error : ""}`}
              />
              {errors.restaurant_name && (
                <span className={styles["error-text"]}>{errors.restaurant_name}</span>
              )}
            </div>

            {/* Row 2: Email and Phone */}
            <div className={styles["form-row"]}>
              <div className={styles["form-group"]}>
                <label htmlFor="restaurant_email">البريد الإلكتروني :</label>
                <input
                  id="restaurant_email"
                  type="email"
                  name="restaurant_email"
                  value={formData.restaurant_email}
                  onChange={handleInputChange}
                  placeholder="example@email.com"
                  className={`${styles["form-input"]} ${errors.restaurant_email ? styles.error : ""}`}
                />
                {errors.restaurant_email && (
                  <span className={styles["error-text"]}>{errors.restaurant_email}</span>
                )}
              </div>

              <div className={styles["form-group"]}>
                <label htmlFor="restaurant_phone">رقم الهاتف :</label>
                <input
                  id="restaurant_phone"
                  type="tel"
                  name="restaurant_phone"
                  value={formData.restaurant_phone}
                  onChange={handleInputChange}
                  placeholder="مثال: 0123456789"
                  className={`${styles["form-input"]} ${errors.restaurant_phone ? styles.error : ""}`}
                />
                {errors.restaurant_phone && (
                  <span className={styles["error-text"]}>{errors.restaurant_phone}</span>
                )}
              </div>
            </div>

            {/* Row 3: Description */}
            <div className={styles["form-group"]}>
              <label htmlFor="restaurant_description">وصف المطعم :</label>
              <textarea
                id="restaurant_description"
                name="restaurant_description"
                value={formData.restaurant_description}
                onChange={handleInputChange}
                placeholder="أدخل وصف المطعم (اختياري)"
                className={styles["form-textarea"]}
                rows={5}
              />
            </div>

            {/* ========== BUTTONS ========== */}
            <div className={styles["form-buttons"]}>
              <button
                type="submit"
                disabled={loading}
                className={styles["submit-btn"]}
              >
                {loading ? "جاري الحفظ..." : "إضافة المطعم"}
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className={styles["cancel-btn"]}
              >
                إلغاء
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}