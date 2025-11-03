import api from './axiosInstance';

export const UploadAPI = {
  // رفع صورة المطعم
  uploadRestaurantLogo: (file: File) => {
    const formData = new FormData();
    formData.append('image', file);

    return api.post('/upload/restaurant-logo', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  // حذف صورة المطعم
  deleteRestaurantLogo: (filename: string) =>
    api.delete(`/upload/restaurant-logo/${filename}`),
};
