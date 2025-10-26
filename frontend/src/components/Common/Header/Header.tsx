import React, { useState } from 'react';

const RestaurantHeader: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setIsModalOpen(false);
    document.body.style.overflow = 'auto';
  };

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Navigation Icons */}
            <nav className="flex items-center gap-4">
              <a href="#info" onClick={openModal} className="text-gray-700 hover:text-teal-500 transition">
                <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" fill="#4db8a8" />
                  <text x="12" y="17" textAnchor="middle" fontSize="13" fontWeight="bold" fill="white">i</text>
                </svg>
              </a>
              <a href="#location" className="text-gray-700 hover:text-teal-500 transition">
                <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.5 3l-5.5 2-6-2-6.5 2v17l6.5-2 6 2 5.5-2V3zm-6.5 2.1l4 1.3v12.9l-4-1.3V5.1zm-6 0l4 1.3v12.9l-4-1.3V5.1z" />
                </svg>
              </a>
              <a href="#language" className="text-gray-700 hover:text-teal-500 transition">
                <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z" />
                </svg>
              </a>
              <a href="#cart" className="text-gray-700 hover:text-teal-500 transition">
                <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
                </svg>
              </a>
            </nav>

            {/* Restaurant Name */}
            <div className="text-xl font-bold text-gray-800">اسم المطعم</div>

            {/* Logo */}
            <a href="#" className="block">
              <div className="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">Logo</span>
              </div>
            </a>
          </div>
        </div>
      </header>

      {/* Modal Overlay */}
      {isModalOpen && (
        <>
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={closeModal}
          />

          {/* Info Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                {/* Close Button */}
                <button
                  onClick={closeModal}
                  className="float-left text-gray-400 hover:text-gray-600 text-3xl font-light leading-none"
                >
                  ×
                </button>

                <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center clear-both">
                  معلومات المطعم
                </h2>

                {/* Location */}
                <div className="flex items-center gap-3 mb-4">
                  <svg className="text-teal-500 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" width="22" height="22">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                  <span className="font-semibold text-gray-700">التاتح - اسطنبول</span>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-3 mb-4">
                  <svg className="text-teal-500 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" width="22" height="22">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                  </svg>
                  <a href="tel:+905515535555" className="text-blue-600 hover:underline">
                    +90 551 553 55 55
                  </a>
                </div>

                {/* WhatsApp */}
                <div className="flex items-center gap-3 mb-4">
                  <svg className="text-teal-500 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" width="22" height="22">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  <a href="https://wa.me/905515535555" className="text-blue-600 hover:underline">
                    +90 551 553 55 55
                  </a>
                </div>

                {/* Email */}
                <div className="flex items-center gap-3 mb-6">
                  <svg className="text-teal-500 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" width="22" height="22">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                  <a href="mailto:chikiwiki@gmail.com" className="text-blue-600 hover:underline">
                    chikiwiki@gmail.com
                  </a>
                </div>

                <hr className="border-gray-300 my-6" />

                {/* Working Hours */}
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <svg className="text-teal-500 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" width="22" height="22">
                      <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" />
                      <path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                    </svg>
                    <span className="font-bold text-gray-800">أوقات العمل :</span>
                  </div>

                  <div className="space-y-2">
                    {['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'].map((day) => (
                      <div key={day} className="flex justify-between items-center py-2 border-b border-gray-100">
                        <span className="text-gray-700 font-medium">{day}</span>
                        <span className="text-gray-600">يفتح 24 ساعة</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Main Content Area */}
      <main className="container mx-auto px-4 py-8">
        <div className="text-center text-gray-600">
          <p>محتوى الصفحة الرئيسية</p>
        </div>
      </main>
    </div>
  );
};

export default RestaurantHeader;