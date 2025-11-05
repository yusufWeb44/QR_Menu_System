import React, { useState, useEffect } from "react";
import axios from "axios";
import SearchIcon from "@mui/icons-material/Search";
import styles from './DashboardPage.module.css';
import logo from '../../../public/assets/images/VECTECH.png';

export default function DashboardPage() {
  // ========== States ==========
  const [restaurants, setRestaurants] = useState<any[]>([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState<any[]>([]);
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    inactive: 0,
  });
  const [loading, setLoading] = useState(true);
  
  // ========== Search States ==========
  const [searchQuery, setSearchQuery] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const token = localStorage.getItem("token");
  const email = localStorage.getItem("developer_email");

  // ========== Effects ==========
  useEffect(() => {
    if (!token) {
      window.location.href = "/login";
      return;
    }
    fetchRestaurants();
  }, [token]);

  // تحديث الفلترة عند تغيير معايير البحث
  useEffect(() => {
    filterRestaurants();
  }, [restaurants, searchQuery, startDate, endDate]);

  // ========== Functions ==========
  const fetchRestaurants = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/restaurants");
      setRestaurants(response.data);

      // حساب الإحصائيات
      setStats({
        total: response.data.length,
        active: response.data.filter((r: any) => r.status === "active").length,
        inactive: response.data.filter((r: any) => r.status === "inactive").length,
      });
    } catch (error) {
      console.error("Error fetching restaurants:", error);
    } finally {
      setLoading(false);
    }
  };

  // دالة الفلترة والبحث
  const filterRestaurants = () => {
    let filtered = restaurants;

    // البحث النصي
    if (searchQuery.trim()) {
      filtered = filtered.filter((restaurant) =>
        restaurant.restaurant_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.restaurant_email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.restaurant_phone.includes(searchQuery)
      );
    }

    // تصفية التاريخ - من
    if (startDate) {
      filtered = filtered.filter(
        (restaurant) =>
          new Date(restaurant.created_at) >= new Date(startDate)
      );
    }

    // تصفية التاريخ - إلى
    if (endDate) {
      const endDateTime = new Date(endDate);
      endDateTime.setHours(23, 59, 59, 999);
      filtered = filtered.filter(
        (restaurant) =>
          new Date(restaurant.created_at) <= endDateTime
      );
    }

    setFilteredRestaurants(filtered);
  };

  // إعادة تعيين البحث
  const handleResetSearch = () => {
    setSearchQuery("");
    setStartDate("");
    setEndDate("");
  };

  // التعديل
  const handleEdit = (restaurantId: string) => {
    window.location.href = `/edit-restaurant/${restaurantId}`;
  };

  // الحذف
  const handleDelete = async (restaurantId: string) => {
    if (window.confirm("هل أنت متأكد من رغبتك في حذف هذا المطعم؟")) {
      try {
        await axios.delete(`http://localhost:5000/api/restaurants/${restaurantId}`);
        // إزالة من القائمة
        setRestaurants(restaurants.filter(r => r.restaurant_id !== restaurantId));
        alert("تم حذف المطعم بنجاح");
      } catch (error) {
        console.error("Error deleting restaurant:", error);
        alert("حدث خطأ في حذف المطعم");
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("developer_email");
    window.location.href = "/login";
  };

  const handleAddRestaurant = () => {
    window.location.href = "/add-restaurant";
  };

  return (
    <div className={styles["dashboard-page"]}>
      {/* ========== NAVBAR ========== */}
      <div className={styles.navbar}>
        <div className={styles["navbar-left"]}>
          <img
            className={styles.logo}
            src= {logo}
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
      <div className={styles["dashboard-content"]}>
        
        {/* ========== STATS ========== */}
        <div className={styles["stats-container"]}>
          <div className={styles["stat-card"]}>
            <h3>عدد المطاعم</h3>
            <p className={styles["stat-number"]}>{stats.total}</p>
          </div>
          <div className={`${styles["stat-card"]} ${styles.active}`}>
            <h3>المطاعم المفعلة</h3>
            <p className={styles["stat-number"]}>{stats.active}</p>
          </div>
          <div className={`${styles["stat-card"]} ${styles.inactive}`}>
            <h3>المطاعم غير النشطة</h3>
            <p className={styles["stat-number"]}>{stats.inactive}</p>
          </div>
        </div>

        {/* ========== SEARCH SECTION ========== */}
        <div className={styles["search-section"]}>
          <h3 className={styles["search-title"]}>البحث :</h3>

          <div className={styles["search-row"]}>
            {/* اليمين - حقل البحث */}
            <div className={styles["search-right"]}>
              <input
                type="text"
                placeholder="ابحث عن اسم المطعم أو البريد..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={styles["search-input"]}
              />
              <button 
                className={styles["search-btn"]}
                onClick={filterRestaurants}
                title="بحث"
              >
                <SearchIcon />
              </button>
            </div>

            {/* اليسار - تصفية التاريخ */}
            <div className={styles["search-left"]}>
              <div className={styles["date-filter"]}>
                <label>من</label>
                <input 
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className={styles["date-input"]}
                />
              </div>
              <div className={styles["date-filter"]}>
                <label>إلى</label>
                <input 
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className={styles["date-input"]}
                />
              </div>
              <button
                className={styles["reset-btn"]}
                onClick={handleResetSearch}
                title="إعادة تعيين البحث"
              >
                ✕
              </button>
            </div>
          </div>
        </div>

        {/* ========== RESTAURANTS SECTION ========== */}
        <div className={styles["restaurants-section"]}>
          <div className={styles["section-header"]}>
            <h2>قائمة المطاعم</h2>
            <button
              className={styles["add-restaurant-btn"]}
              onClick={handleAddRestaurant}
            >
              + إضافة مطعم
            </button>
          </div>

          {loading ? (
            <p className={styles["loading-text"]}>جاري التحميل...</p>
          ) : filteredRestaurants.length === 0 ? (
            <p className={styles["no-data"]}>
              {searchQuery || startDate || endDate
                ? "لا توجد مطاعم مطابقة لمعايير البحث"
                : "لا توجد مطاعم حالياً"}
            </p>
          ) : (
            <div className={styles["table-responsive"]}>
              <table className={styles["restaurants-table"]}>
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
                  {filteredRestaurants.map((restaurant) => (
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
                        <button 
                          className={`${styles["action-btn"]} ${styles.edit}`}
                          onClick={() => handleEdit(restaurant.restaurant_id)}
                        >
                          تعديل
                        </button>
                        <button 
                          className={`${styles["action-btn"]} ${styles.delete}`}
                          onClick={() => handleDelete(restaurant.restaurant_id)}
                        >
                          حذف
                        </button>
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