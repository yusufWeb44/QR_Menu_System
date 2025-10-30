import React, { useState, useEffect } from "react";
import axios from "axios";
import "./DashboardPage.css";
import SearchIcon from "@mui/icons-material/Search";
export default function DashboardPage() {
  const [restaurants, setRestaurants] = useState<any[]>([]);
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    inactive: 0,
  });
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");
  const email = localStorage.getItem("developer_email");

  useEffect(() => {
    if (!token) {
      window.location.href = "/login";
      return;
    }
    fetchRestaurants();
  }, [token]);

  const fetchRestaurants = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/restaurants");
      setRestaurants(response.data);

      // حساب الإحصائيات
      setStats({
        total: response.data.length,
        active: response.data.filter((r: any) => r.status === "active").length,
        inactive: response.data.filter((r: any) => r.status === "inactive")
          .length,
      });
    } catch (error) {
      console.error("Error fetching restaurants:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("developer_email");
    window.location.href = "/login";
  };

  return (
    <div className="dashboard-page">
      <div className="navbar">
        <div className="navbar-left">
          <img
            className="logo"
            src="../../assets/images/لوغو المطعم.png"
            alt=""
          />
        </div>
        <div className="navbar-right">
          <span className="user-email">{email}</span>
          <button onClick={handleLogout} className="logout-btn">
            تسجيل الخروج
          </button>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="stats-container">
          <div className="stat-card">
            <h3>عدد المطاعم</h3>
            <p className="stat-number">{stats.total}</p>
          </div>
          <div className="stat-card active">
            <h3>المطاعم المفعلة</h3>
            <p className="stat-number">{stats.active}</p>
          </div>
          <div className="stat-card inactive">
            <h3>المطاعم غير النشطة</h3>
            <p className="stat-number">{stats.inactive}</p>
          </div>
        </div>

        <div className="search-section">
          <h3 className="search-title">البحث :</h3>

          <div className="search-row">
            <div className="search-right">
              <input
                type="text"
                placeholder="اسم المطعم..."
                className="search-input"
              />
              <button className="search-btn">
                <SearchIcon />
              </button>
            </div>

            <div className="search-left">
              <div className="date-filter">
                <label>من</label>
                <input type="date" />
              </div>
              <div className="date-filter">
                <label>إلى</label>
                <input type="date" />
              </div>
            </div>
          </div>
        </div>

        <div className="restaurants-section">
          <div className="section-header">
            <h2>قائمة المطاعم</h2>
            <button
              className="add-restaurant-btn"
              onClick={() => (window.location.href = "/add-restaurant")}
            >
              + إضافة مطعم
            </button>
          </div>

          {loading ? (
            <p className="loading-text">جاري التحميل...</p>
          ) : restaurants.length === 0 ? (
            <p className="no-data">لا توجد مطاعم حالياً</p>
          ) : (
            <div className="table-responsive">
              <table className="restaurants-table">
                <thead>
                  <tr>
                    <th>اسم المطعم</th>
                    <th>البريد الإلكتروني</th>
                    <th>الهاتف</th>
                    <th>تاريخ الإنشاء</th>
                    <th>الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {restaurants.map((restaurant) => (
                    <tr key={restaurant.restaurant_id}>
                      <td>{restaurant.restaurant_name}</td>
                      <td>{restaurant.restaurant_email}</td>
                      <td>{restaurant.restaurant_phone}</td>
                      <td>
                        {new Date(restaurant.created_at).toLocaleDateString(
                          "ar-SA"
                        )}
                      </td>
                      <td>
                        <button className="action-btn edit">تعديل</button>
                        <button className="action-btn delete">حذف</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
