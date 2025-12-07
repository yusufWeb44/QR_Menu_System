// src/Sections/CustomerPages/Components/Common/ErrorState/ErrorState.tsx
import './ErrorState.css';

interface ErrorStateProps {
  title?: string;
  message?: string;
  showRetryButton?: boolean;
  onRetry?: () => void;
}

export default function ErrorState({ 
  title = "الصفحة غير موجودة",
  message = "هذا الفرع غير موجود أو الرابط غير صحيح",
  showRetryButton = true,
  onRetry
}: ErrorStateProps) {
  
  const handleRetry = () => {
    if (onRetry) {
      onRetry();
    } else {
      window.location.href = '/';
    }
  };

  return (
    <div className="error-container">
      <div className="error-icon">⚠️</div>
      <h2 className="error-title">{title}</h2>
      <p className="error-code">404</p>
      <p className="error-message">{message}</p>
      
      <div className="error-details">
        <p>الرجاء التحقق من:</p>
        <ul>
          <li>✓ اسم المطعم في الرابط صحيح</li>
          <li>✓ رقم الفرع صحيح</li>
          <li>✓ الرابط كامل وبدون أخطاء</li>
        </ul>
      </div>
      
      {showRetryButton && (
        <button className="retry-button" onClick={handleRetry}>
          {onRetry ? 'إعادة المحاولة' : 'العودة للصفحة الرئيسية'}
        </button>
      )}
    </div>
  );
}