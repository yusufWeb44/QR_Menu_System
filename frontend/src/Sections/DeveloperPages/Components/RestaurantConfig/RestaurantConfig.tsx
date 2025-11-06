import React, { useState, useEffect } from "react";
import { RestaurantConfigAPI } from '../../../../api/restaurant_configAPI';
import { UploadAPI } from '../../../../api/uploadAPI';
import styles from './RestaurantConfig.module.css';

interface RestaurantConfigProps {
  restaurantId: number;
}

interface ConfigData {
  restaurant_logo: string;
  background_image: string;
  background_color: string;
}

export default function RestaurantConfig({ restaurantId }: RestaurantConfigProps) {
  // ========== States ==========
  const [configData, setConfigData] = useState<ConfigData>({
    restaurant_logo: "",
    background_image: "",
    background_color: "#ffffff",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");

  // ========== Effects ==========
  useEffect(() => {
    fetchConfigData();
  }, [restaurantId]);

  // ========== Fetch Functions ==========
  const fetchConfigData = async () => {
    try {
      const response = await RestaurantConfigAPI.getByRestaurantId(restaurantId);
      if (response.data) {
        const logoUrl = response.data.restaurant_logo || "";
        setConfigData({
          restaurant_logo: logoUrl,
          background_image: response.data.background_image || "",
          background_color: response.data.background_color || "#ffffff",
        });
        // تعيين رابط المعاينة إذا كان هناك صورة موجودة
        if (logoUrl) {
          setPreviewUrl(`http://localhost:5000${logoUrl}`);
        }
      }
    } catch (error) {
      console.error("Error fetching config:", error);
      // إذا لم يكن هناك config موجود، سنبقى على القيم الافتراضية
    } finally {
      setLoading(false);
    }
  };

  // ========== Handlers ==========
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    // التحقق من نوع الملف
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      setErrorMessage('يجب أن يكون الملف صورة (jpeg, jpg, png, gif, webp)');
      return;
    }

    // التحقق من حجم الملف (5MB كحد أقصى)
    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage('حجم الملف يجب أن يكون أقل من 5 ميجابايت');
      return;
    }

    setSelectedFile(file);
    setErrorMessage('');

    // إنشاء معاينة للصورة
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviewUrl(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // التحقق من وجود ملف محدد
    if (!selectedFile) {
      setErrorMessage("يرجى اختيار صورة أولاً");
      return;
    }

    setSaving(true);
    setUploading(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      // 1. رفع الصورة إلى السيرفر
      const uploadResponse = await UploadAPI.uploadRestaurantLogo(selectedFile);

      if (!uploadResponse.data.success) {
        throw new Error(uploadResponse.data.message || "فشل رفع الصورة");
      }

      const imageUrl = uploadResponse.data.data.imageUrl;

      // 2. تحديث أو إنشاء الـ config في قاعدة البيانات
      const configPayload = {
        ...configData,
        restaurant_logo: imageUrl,
      };

      try {
        await RestaurantConfigAPI.update(restaurantId, configPayload);
      } catch (updateError: any) {
        // إذا فشل التحديث (لا يوجد سجل)، نقوم بالإنشاء
        if (updateError.response?.status === 404) {
          await RestaurantConfigAPI.create(restaurantId, configPayload);
        } else {
          throw updateError;
        }
      }

      // تحديث الـ state بالرابط الجديد
      setConfigData({
        ...configData,
        restaurant_logo: imageUrl,
      });

      setSuccessMessage("تم حفظ صورة المطعم بنجاح!");
      setSelectedFile(null);

      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
    } catch (error: any) {
      console.error("Error saving config:", error);
      const message = error.response?.data?.message || error.message || "حدث خطأ في حفظ الإعدادات";
      setErrorMessage(message);
    } finally {
      setSaving(false);
      setUploading(false);
    }
  };

  const handleDeleteLogo = async () => {
    if (!configData.restaurant_logo) {
      setErrorMessage("لا توجد صورة لحذفها");
      return;
    }

    // تأكيد الحذف
    if (!window.confirm("هل أنت متأكد من حذف صورة المطعم؟")) {
      return;
    }

    setDeleting(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      // استخراج اسم الملف من الرابط
      const filename = configData.restaurant_logo.split('/').pop();

      if (filename) {
        // حذف الملف من السيرفر
        await UploadAPI.deleteRestaurantLogo(filename);
      }

      // تحديث قاعدة البيانات لإزالة رابط الصورة
      const configPayload = {
        ...configData,
        restaurant_logo: "",
      };

      try {
        await RestaurantConfigAPI.update(restaurantId, configPayload);
      } catch (updateError: any) {
        if (updateError.response?.status === 404) {
          await RestaurantConfigAPI.create(restaurantId, configPayload);
        } else {
          throw updateError;
        }
      }

      // تحديث الـ state
      setConfigData({
        ...configData,
        restaurant_logo: "",
      });
      setPreviewUrl("");

      setSuccessMessage("تم حذف صورة المطعم بنجاح!");

      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
    } catch (error: any) {
      console.error("Error deleting logo:", error);
      const message = error.response?.data?.message || error.message || "حدث خطأ في حذف الصورة";
      setErrorMessage(message);
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className={styles["config-section"]}>
        <p className={styles["loading-text"]}>جاري تحميل الإعدادات...</p>
      </div>
    );
  }

  return (
    <div className={styles["config-section"]}>
      <h2 className={styles["section-title"]}>صورة المطعم</h2>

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

      <form onSubmit={handleSubmit} className={styles["config-form"]}>
        {/* ========== LOGO ========== */}
        <div className={styles["form-group"]}>
          <label htmlFor="restaurant_logo">صورة المطعم :</label>
          <input
            id="restaurant_logo"
            type="file"
            name="restaurant_logo"
            accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
            onChange={handleFileChange}
            className={styles["form-input"]}
          />
          <small className={styles["help-text"]}>
            اختر صورة للمطعم (الحد الأقصى: 5 ميجابايت، الأنواع المدعومة: JPEG, PNG, GIF, WebP)
          </small>

          {/* معاينة الصورة */}
          {previewUrl && (
            <div className={styles["image-preview"]}>
              <img
                src={previewUrl}
                alt="Logo Preview"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            </div>
          )}
        </div>

        {/* ========== SUBMIT BUTTON ========== */}
        <div className={styles["form-buttons"]}>
          <button
            type="submit"
            disabled={saving || !selectedFile}
            className={styles["submit-btn"]}
          >
            {saving ? (uploading ? "جاري رفع الصورة..." : "جاري الحفظ...") : "حفظ صورة المطعم"}
          </button>

          {configData.restaurant_logo && !selectedFile && (
            <button
              type="button"
              onClick={handleDeleteLogo}
              disabled={deleting || saving}
              className={styles["delete-btn"]}
            >
              {deleting ? "جاري الحذف..." : "حذف الصورة"}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
