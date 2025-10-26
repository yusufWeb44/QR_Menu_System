import React from 'react';
import { MapPin, ExternalLink } from 'lucide-react';
import './location.css'

interface LocationInfo {
  address: string;
  mapUrl: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

const LocationPage: React.FC = () => {
  const locationInfo: LocationInfo = {
    address: 'سيتم إضافة العنوان قريباً...',
    mapUrl: 'https://maps.google.com', // يمكن تعديل الرابط
    coordinates: {
      lat: 41.0082,
      lng: 28.9784
    }
  };

  const handleOpenMap = () => {
    if (locationInfo.coordinates) {
      const url = `https://www.google.com/maps/search/?api=1&query=${locationInfo.coordinates.lat},${locationInfo.coordinates.lng}`;
      window.open(url, '_blank');
    } else {
      window.open(locationInfo.mapUrl, '_blank');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0f9ff] to-[#e0f2fe] p-6" dir="rtl">
      <div className="max-w-2xl mx-auto">
        {/* Title */}
        <h1 className="text-4xl font-bold text-gray-800 text-center mb-8">
          موقعنا
        </h1>

        {/* Map Section */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-6">
          {/* Map Placeholder */}
          <div className="relative bg-gradient-to-br from-[#27ae60] to-[#229954] h-64 flex flex-col items-center justify-center">
            <div className="absolute inset-0 opacity-10">
              <div className="w-full h-full" style={{
                backgroundImage: `repeating-linear-gradient(
                  45deg,
                  transparent,
                  transparent 10px,
                  rgba(255,255,255,0.1) 10px,
                  rgba(255,255,255,0.1) 20px
                )`
              }}></div>
            </div>
            
            <MapPin className="w-20 h-20 text-white mb-3 relative z-10 animate-bounce" />
            <p className="text-white text-xl font-semibold relative z-10">
              خريطة الموقع
            </p>
          </div>

          {/* Open in Maps Button */}
          <div className="p-6">
            <button
              onClick={handleOpenMap}
              className="w-full bg-[#27ae60] hover:bg-[#229954] text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-3 transition-all transform hover:scale-105 shadow-lg"
            >
              <MapPin className="w-6 h-6" />
              افتح الموقع في الخرائط
              <ExternalLink className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Address Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-[#27ae60] p-2 rounded-lg">
              <MapPin className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">العنوان</h2>
          </div>
          
          <div className="bg-gray-50 rounded-xl p-4 border-2 border-dashed border-gray-300">
            <p className="text-gray-600 text-center text-lg">
              {locationInfo.address}
            </p>
          </div>
        </div>

        {/* Additional Info Card */}
        <div className="mt-6 bg-gradient-to-r from-[#27ae60] to-[#229954] rounded-2xl shadow-lg p-6 text-white">
          <div className="flex items-start gap-3">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="w-6 h-6 flex-shrink-0 mt-1"
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 16v-4M12 8h.01"/>
            </svg>
            <div>
              <h3 className="font-bold text-lg mb-2">ملاحظة</h3>
              <p className="text-white/90">
                للوصول إلينا بسهولة، يمكنك استخدام خرائط جوجل أو أي تطبيق ملاحة آخر.
              </p>
            </div>
          </div>
        </div>

        {/* Back Button */}
        <div className="mt-6 text-center">
          <button
            onClick={() => window.history.back()}
            className="text-gray-600 hover:text-gray-800 font-medium transition-colors"
          >
            ← العودة للصفحة الرئيسية
          </button>
        </div>
      </div>
    </div>
  );
};

export default LocationPage;