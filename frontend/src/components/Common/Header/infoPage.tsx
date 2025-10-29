import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faPhone,faEnvelope,faLocationDot,faClock,faX} from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import './infoPage.css'

interface InfoPageProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function InfoPage({ isOpen, onClose }: InfoPageProps) {
  
  const restaurantInfo = {
    location: "الفاتح - اسطنبول",
    phone: "2086 451 551 90+",
    whatsapp: "2086 451 551 90+",
    email: "restaurant.com@",
    workingHours: [
      { day: "الإثنين - الجمعة", hours: "09:00 - 23:00" },
      { day: "السبت - الأحد", hours: "10:00 - 00:00" }
    ]
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <FontAwesomeIcon icon={faX} className='close-icon' onClick={onClose}/>

        <h2 className="modal-title">معلومات المطعم</h2>

        <div className="info-item">
          <FontAwesomeIcon icon={faLocationDot} />
          <div className="info-text">
            <p>{restaurantInfo.location}</p>
          </div>
        </div>

        <div className="info-item">
          <FontAwesomeIcon icon={faPhone} />
          <div className="info-text">
            <p>{restaurantInfo.phone}</p>
          </div>
        </div>

        <div className="info-item">
          <FontAwesomeIcon icon={faWhatsapp} />
          <div className="info-text">
            <p>{restaurantInfo.whatsapp}</p>
          </div>
        </div>

        <div className="info-item">
          <FontAwesomeIcon icon={faEnvelope} />
          <div className="info-text">
            <p>{restaurantInfo.email}</p>
          </div>
        </div>

        <div className="info-item">
          <FontAwesomeIcon icon={faClock} />
          <div className="info-text">
            <div className="working-hours">
              <strong className="info-label">ساعات العمل</strong>
              {restaurantInfo.workingHours.map((item, index) => (
                <p key={index}>
                  <strong>{item.day}:</strong> {item.hours}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}