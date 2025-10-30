import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faPhone,faEnvelope,faLocationDot,faClock,faX} from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import './infoPage.css'

interface InfoPageProps {
  isOpen: boolean;
  onClose: () => void;
  branch_address: string;
  branch_phone: string;
  restaurant_email: string;
  branch_workingHours: { day: string; hours: string }[]
}

export default function InfoPage(
  {
   isOpen,
   onClose,
   branch_address,
   branch_phone, 
   restaurant_email, 
   branch_workingHours
  }: InfoPageProps) {

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <FontAwesomeIcon icon={faX} className='close-icon' onClick={onClose}/>

        <h2 className="modal-title">معلومات المطعم</h2>

        <div className="info-item">
          <FontAwesomeIcon icon={faLocationDot} />
          <div className="info-text">
            <p>{branch_address}</p>
          </div>
        </div>

        <div className="info-item">
          <FontAwesomeIcon icon={faPhone} />
          <div className="info-text">
            <p>{branch_phone}</p>
          </div>
        </div>

        <div className="info-item">
          <FontAwesomeIcon icon={faWhatsapp} />
          <div className="info-text">
            <p>{branch_phone}</p>
          </div>
        </div>

        <div className="info-item">
          <FontAwesomeIcon icon={faEnvelope} />
          <div className="info-text">
            <p>{restaurant_email}</p>
          </div>
        </div>

        <div className="info-item">
          <FontAwesomeIcon icon={faClock} />
          <div className="info-text">
            <div className="working-hours">
              <strong className="info-label">ساعات العمل</strong>
              {branch_workingHours.map((item, index) => (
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