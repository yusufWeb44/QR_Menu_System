import React, { useState, useEffect } from "react";
import { RestaurantsAPI } from '../../api/restaurantsAPI';
import { BranchesAPI } from '../../api/branchesAPI';
import RestaurantConfig from '../../components/Developer/RestaurantConfig/RestaurantConfig';
import styles from './EditRestaurantPage.module.css';
import logo from '../../assets/images/VECTECH.png';

interface Branch {
  branch_id: number;
  branch_name: string;
  branch_address: string | null;
  branch_phone: string | null;
  branch_work_days: string | null;
}

export default function EditRestaurantPage() {
  // ========== States ==========
  const [restaurantData, setRestaurantData] = useState({
    restaurant_name: "",
    restaurant_email: "",
    restaurant_phone: "",
    restaurant_description: "",
  });

  const [branches, setBranches] = useState<Branch[]>([]);
  const [editingBranchId, setEditingBranchId] = useState<number | null>(null);
  const [isAddingNewBranch, setIsAddingNewBranch] = useState(false);
  const [branchFormData, setBranchFormData] = useState({
    branch_name: "",
    branch_address: "",
    branch_phone: "",
    branch_work_days: "",
  });

  const [errors, setErrors] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const token = localStorage.getItem("token");
  const email = localStorage.getItem("developer_email");

  // الحصول على restaurant_id من URL
  const restaurantId = window.location.pathname.split('/').pop();

  // ========== Effects ==========
  useEffect(() => {
    if (!token) {
      window.location.href = "/login";
      return;
    }
    if (restaurantId) {
      fetchRestaurantData();
      fetchBranches();
    }
  }, [token, restaurantId]);

  // ========== Fetch Functions ==========
  const fetchRestaurantData = async () => {
    try {
      const response = await RestaurantsAPI.getById(Number(restaurantId));
      const data = response.data;
      setRestaurantData({
        restaurant_name: data.restaurant_name || "",
        restaurant_email: data.restaurant_email || "",
        restaurant_phone: data.restaurant_phone || "",
        restaurant_description: data.restaurant_description || "",
      });
    } catch (error) {
      console.error("Error fetching restaurant:", error);
      setErrorMessage("حدث خطأ في جلب بيانات المطعم");
    } finally {
      setLoading(false);
    }
  };

  const fetchBranches = async () => {
    try {
      const response = await BranchesAPI.getAllByRestaurantId(Number(restaurantId));
      setBranches(response.data);
    } catch (error) {
      console.error("Error fetching branches:", error);
    }
  };

  // ========== Validation ==========
  const validateRestaurantForm = () => {
    const newErrors: any = {};

    if (!restaurantData.restaurant_name.trim()) {
      newErrors.restaurant_name = "اسم المطعم مطلوب";
    }

    if (!restaurantData.restaurant_email.trim()) {
      newErrors.restaurant_email = "البريد الإلكتروني مطلوب";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(restaurantData.restaurant_email)) {
      newErrors.restaurant_email = "البريد الإلكتروني غير صحيح";
    }

    if (!restaurantData.restaurant_phone.trim()) {
      newErrors.restaurant_phone = "رقم الهاتف مطلوب";
    } else if (!/^\d{7,}$/.test(restaurantData.restaurant_phone.replace(/[^0-9]/g, ""))) {
      newErrors.restaurant_phone = "رقم الهاتف يجب أن يكون 7 أرقام على الأقل";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateBranchForm = () => {
    const newErrors: any = {};

    if (!branchFormData.branch_name.trim()) {
      newErrors.branch_name = "اسم الفرع مطلوب";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ========== Restaurant Handlers ==========
  const handleRestaurantInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setRestaurantData({
      ...restaurantData,
      [name]: value,
    });
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  const handleRestaurantSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateRestaurantForm()) {
      return;
    }

    setSaving(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      await RestaurantsAPI.update(Number(restaurantId), restaurantData);

      setSuccessMessage("تم تحديث معلومات المطعم بنجاح!");

      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
    } catch (error: any) {
      console.error("Error updating restaurant:", error);
      const message = error.response?.data?.message || "حدث خطأ في تحديث المطعم";
      setErrorMessage(message);
    } finally {
      setSaving(false);
    }
  };

  // ========== Branch Handlers ==========
  const handleEditBranch = (branch: Branch) => {
    setEditingBranchId(branch.branch_id);
    setBranchFormData({
      branch_name: branch.branch_name || "",
      branch_address: branch.branch_address || "",
      branch_phone: branch.branch_phone || "",
      branch_work_days: branch.branch_work_days || "",
    });
    setErrors({});
  };

  const handleCancelBranchEdit = () => {
    setEditingBranchId(null);
    setIsAddingNewBranch(false);
    setBranchFormData({
      branch_name: "",
      branch_address: "",
      branch_phone: "",
      branch_work_days: "",
    });
    setErrors({});
  };

  const handleAddNewBranch = () => {
    setIsAddingNewBranch(true);
    setEditingBranchId(null);
    setBranchFormData({
      branch_name: "",
      branch_address: "",
      branch_phone: "",
      branch_work_days: "",
    });
    setErrors({});
  };

  const handleDeleteBranch = async (branchId: number) => {
    if (window.confirm("هل أنت متأكد من رغبتك في حذف هذا الفرع؟")) {
      try {
        await BranchesAPI.delete(branchId);
        setSuccessMessage("تم حذف الفرع بنجاح!");

        // إعادة جلب الأفرع
        await fetchBranches();

        setTimeout(() => {
          setSuccessMessage("");
        }, 3000);
      } catch (error: any) {
        console.error("Error deleting branch:", error);
        const message = error.response?.data?.message || "حدث خطأ في حذف الفرع";
        setErrorMessage(message);
      }
    }
  };

  const handleBranchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setBranchFormData({
      ...branchFormData,
      [name]: value,
    });
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  const handleBranchSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateBranchForm()) {
      return;
    }

    setSaving(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      if (isAddingNewBranch) {
        // إضافة فرع جديد
        await BranchesAPI.create({
          restaurant_id: restaurantId,
          branch_name: branchFormData.branch_name,
          branch_address: branchFormData.branch_address || null,
          branch_phone: branchFormData.branch_phone || null,
          branch_work_days: branchFormData.branch_work_days || null,
        });

        setSuccessMessage("تم إضافة الفرع بنجاح!");
      } else {
        // تحديث فرع موجود
        if (branchFormData.branch_name !== branches.find(b => b.branch_id === editingBranchId)?.branch_name) {
          await BranchesAPI.updateName(editingBranchId!, branchFormData.branch_name);
        }

        if (branchFormData.branch_address) {
          await BranchesAPI.updateAddress(editingBranchId!, branchFormData.branch_address);
        }

        if (branchFormData.branch_phone) {
          await BranchesAPI.updatePhone(editingBranchId!, branchFormData.branch_phone);
        }

        if (branchFormData.branch_work_days) {
          await BranchesAPI.updateWorkDays(editingBranchId!, branchFormData.branch_work_days);
        }

        setSuccessMessage("تم تحديث معلومات الفرع بنجاح!");
      }

      // إعادة جلب الأفرع
      await fetchBranches();

      // إغلاق نموذج التعديل
      setEditingBranchId(null);
      setIsAddingNewBranch(false);
      setBranchFormData({
        branch_name: "",
        branch_address: "",
        branch_phone: "",
        branch_work_days: "",
      });

      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
    } catch (error: any) {
      console.error("Error saving branch:", error);
      const message = error.response?.data?.message || (isAddingNewBranch ? "حدث خطأ في إضافة الفرع" : "حدث خطأ في تحديث الفرع");
      setErrorMessage(message);
    } finally {
      setSaving(false);
    }
  };

  // ========== Other Handlers ==========
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("developer_email");
    window.location.href = "/login";
  };

  const handleBack = () => {
    window.location.href = "/dashboard";
  };

  if (loading) {
    return (
      <div className={styles["edit-restaurant-page"]}>
        <div className={styles.navbar}>
          <div className={styles["navbar-left"]}>
            <img className={styles.logo} src={logo} alt="Logo" />
          </div>
          <div className={styles["navbar-right"]}>
            <span className={styles["user-email"]}>{email}</span>
            <button onClick={handleLogout} className={styles["logout-btn"]}>
              تسجيل الخروج
            </button>
          </div>
        </div>
        <div className={styles["page-content"]}>
          <p className={styles["loading-text"]}>جاري التحميل...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles["edit-restaurant-page"]}>
      {/* ========== NAVBAR ========== */}
      <div className={styles.navbar}>
        <div className={styles["navbar-left"]}>
          <img className={styles.logo} src={logo} alt="Logo" />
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
        <div className={styles["content-container"]}>

          {/* ========== HEADER ========== */}
          <div className={styles["page-header"]}>
            <h1 className={styles["page-title"]}>تعديل المطعم</h1>
            <button onClick={handleBack} className={styles["back-btn"]}>
              ← العودة للوحة التحكم
            </button>
          </div>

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

          {/* ========== RESTAURANT INFO SECTION ========== */}
          <div className={styles["section"]}>
            <h2 className={styles["section-title"]}>المعلومات الأساسية</h2>
            <form onSubmit={handleRestaurantSubmit} className={styles["form"]}>

              {/* اسم المطعم */}
              <div className={styles["form-group"]}>
                <label htmlFor="restaurant_name">اسم المطعم :</label>
                <input
                  id="restaurant_name"
                  type="text"
                  name="restaurant_name"
                  value={restaurantData.restaurant_name}
                  onChange={handleRestaurantInputChange}
                  placeholder="أدخل اسم المطعم"
                  className={`${styles["form-input"]} ${errors.restaurant_name ? styles.error : ""}`}
                />
                {errors.restaurant_name && (
                  <span className={styles["error-text"]}>{errors.restaurant_name}</span>
                )}
              </div>

              {/* البريد والهاتف */}
              <div className={styles["form-row"]}>
                <div className={styles["form-group"]}>
                  <label htmlFor="restaurant_email">البريد الإلكتروني :</label>
                  <input
                    id="restaurant_email"
                    type="email"
                    name="restaurant_email"
                    value={restaurantData.restaurant_email}
                    onChange={handleRestaurantInputChange}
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
                    value={restaurantData.restaurant_phone}
                    onChange={handleRestaurantInputChange}
                    placeholder="مثال: 0123456789"
                    className={`${styles["form-input"]} ${errors.restaurant_phone ? styles.error : ""}`}
                  />
                  {errors.restaurant_phone && (
                    <span className={styles["error-text"]}>{errors.restaurant_phone}</span>
                  )}
                </div>
              </div>

              {/* الوصف */}
              <div className={styles["form-group"]}>
                <label htmlFor="restaurant_description">وصف المطعم :</label>
                <textarea
                  id="restaurant_description"
                  name="restaurant_description"
                  value={restaurantData.restaurant_description}
                  onChange={handleRestaurantInputChange}
                  placeholder="أدخل وصف المطعم (اختياري)"
                  className={styles["form-textarea"]}
                  rows={5}
                />
              </div>

              {/* زر الحفظ */}
              <div className={styles["form-buttons"]}>
                <button
                  type="submit"
                  disabled={saving}
                  className={styles["submit-btn"]}
                >
                  {saving ? "جاري الحفظ..." : "حفظ التغييرات"}
                </button>
              </div>
            </form>
          </div>

        

          {/* ========== RESTAURANT CONFIG SECTION ========== */}
          <RestaurantConfig restaurantId={Number(restaurantId)} />

          {/* ========== BRANCHES SECTION ========== */}
          <div className={styles["section"]}>
            <div className={styles["section-header-with-button"]}>
              <h2 className={styles["section-title"]}>الأفرع</h2>
              <button
                type="button"
                onClick={handleAddNewBranch}
                className={styles["add-branch-btn"]}
                disabled={isAddingNewBranch || editingBranchId !== null}
              >
                + إضافة فرع جديد
              </button>
            </div>

            {/* نموذج إضافة فرع جديد */}
            {isAddingNewBranch && (
              <div className={styles["branch-card"]}>
                <h3 className={styles["new-branch-title"]}>فرع جديد</h3>
                <form onSubmit={handleBranchSubmit} className={styles["branch-form"]}>
                  <div className={styles["form-group"]}>
                    <label htmlFor="new_branch_name">اسم الفرع :</label>
                    <input
                      id="new_branch_name"
                      type="text"
                      name="branch_name"
                      value={branchFormData.branch_name}
                      onChange={handleBranchInputChange}
                      placeholder="أدخل اسم الفرع"
                      className={`${styles["form-input"]} ${errors.branch_name ? styles.error : ""}`}
                    />
                    {errors.branch_name && (
                      <span className={styles["error-text"]}>{errors.branch_name}</span>
                    )}
                  </div>

                  <div className={styles["form-group"]}>
                    <label htmlFor="new_branch_address">العنوان :</label>
                    <input
                      id="new_branch_address"
                      type="text"
                      name="branch_address"
                      value={branchFormData.branch_address}
                      onChange={handleBranchInputChange}
                      placeholder="أدخل عنوان الفرع"
                      className={styles["form-input"]}
                    />
                  </div>

                  <div className={styles["form-group"]}>
                    <label htmlFor="new_branch_phone">رقم الهاتف :</label>
                    <input
                      id="new_branch_phone"
                      type="tel"
                      name="branch_phone"
                      value={branchFormData.branch_phone}
                      onChange={handleBranchInputChange}
                      placeholder="أدخل رقم الهاتف"
                      className={styles["form-input"]}
                    />
                  </div>

                  <div className={styles["form-group"]}>
                    <label htmlFor="new_branch_work_days">أيام العمل :</label>
                    <input
                      id="new_branch_work_days"
                      type="text"
                      name="branch_work_days"
                      value={branchFormData.branch_work_days}
                      onChange={handleBranchInputChange}
                      placeholder="مثال: السبت - الخميس"
                      className={styles["form-input"]}
                    />
                  </div>

                  <div className={styles["branch-buttons"]}>
                    <button
                      type="submit"
                      disabled={saving}
                      className={styles["save-branch-btn"]}
                    >
                      {saving ? "جاري الحفظ..." : "إضافة الفرع"}
                    </button>
                    <button
                      type="button"
                      onClick={handleCancelBranchEdit}
                      className={styles["cancel-branch-btn"]}
                    >
                      إلغاء
                    </button>
                  </div>
                </form>
              </div>
            )}

            {branches.length === 0 && !isAddingNewBranch ? (
              <p className={styles["no-data"]}>لا توجد أفرع لهذا المطعم</p>
            ) : (
              <div className={styles["branches-list"]}>
                {branches.map((branch) => (
                  <div key={branch.branch_id} className={styles["branch-card"]}>
                    {editingBranchId === branch.branch_id ? (
                      // ========== EDIT MODE ==========
                      <form onSubmit={handleBranchSubmit} className={styles["branch-form"]}>
                        <div className={styles["form-group"]}>
                          <label htmlFor="branch_name">اسم الفرع :</label>
                          <input
                            id="branch_name"
                            type="text"
                            name="branch_name"
                            value={branchFormData.branch_name}
                            onChange={handleBranchInputChange}
                            placeholder="أدخل اسم الفرع"
                            className={`${styles["form-input"]} ${errors.branch_name ? styles.error : ""}`}
                          />
                          {errors.branch_name && (
                            <span className={styles["error-text"]}>{errors.branch_name}</span>
                          )}
                        </div>

                        <div className={styles["form-group"]}>
                          <label htmlFor="branch_address">العنوان :</label>
                          <input
                            id="branch_address"
                            type="text"
                            name="branch_address"
                            value={branchFormData.branch_address}
                            onChange={handleBranchInputChange}
                            placeholder="أدخل عنوان الفرع"
                            className={styles["form-input"]}
                          />
                        </div>

                        <div className={styles["form-group"]}>
                          <label htmlFor="branch_phone">رقم الهاتف :</label>
                          <input
                            id="branch_phone"
                            type="tel"
                            name="branch_phone"
                            value={branchFormData.branch_phone}
                            onChange={handleBranchInputChange}
                            placeholder="أدخل رقم الهاتف"
                            className={styles["form-input"]}
                          />
                        </div>

                        <div className={styles["form-group"]}>
                          <label htmlFor="branch_work_days">أيام العمل :</label>
                          <input
                            id="branch_work_days"
                            type="text"
                            name="branch_work_days"
                            value={branchFormData.branch_work_days}
                            onChange={handleBranchInputChange}
                            placeholder="مثال: السبت - الخميس"
                            className={styles["form-input"]}
                          />
                        </div>

                        <div className={styles["branch-buttons"]}>
                          <button
                            type="submit"
                            disabled={saving}
                            className={styles["save-branch-btn"]}
                          >
                            {saving ? "جاري الحفظ..." : "حفظ"}
                          </button>
                          <button
                            type="button"
                            onClick={handleCancelBranchEdit}
                            className={styles["cancel-branch-btn"]}
                          >
                            إلغاء
                          </button>
                        </div>
                      </form>
                    ) : (
                      // ========== VIEW MODE ==========
                      <>
                        <div className={styles["branch-info"]}>
                          <h3 className={styles["branch-name"]}>{branch.branch_name}</h3>
                          <div className={styles["branch-details"]}>
                            <p>
                              <strong>العنوان:</strong>{" "}
                              {branch.branch_address || "غير محدد"}
                            </p>
                            <p>
                              <strong>الهاتف:</strong>{" "}
                              {branch.branch_phone || "غير محدد"}
                            </p>
                            <p>
                              <strong>أيام العمل:</strong>{" "}
                              {branch.branch_work_days || "غير محدد"}
                            </p>
                          </div>
                        </div>
                        <div className={styles["branch-action-buttons"]}>
                          <button
                            onClick={() => handleEditBranch(branch)}
                            className={styles["edit-branch-btn"]}
                          >
                            تعديل الفرع
                          </button>
                          <button
                            onClick={() => handleDeleteBranch(branch.branch_id)}
                            className={styles["delete-branch-btn"]}
                          >
                            حذف الفرع
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
