import './LoadingState.css';

interface LoadingStateProps {
  message?: string;
}

export default function LoadingState({ message = "جارٍ التحميل..." }: LoadingStateProps) {
  return (
    <div className="loading-container">
      <div className="loading-spinner"></div>
      <p className="loading-message">{message}</p>
    </div>
  );
}