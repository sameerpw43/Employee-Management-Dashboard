import './LoadingSpinner.css';

export default function LoadingSpinner({ size = 'default', text = '' }) {
    return (
        <div className="loading-container">
            <div className={`spinner ${size === 'small' ? 'spinner-sm' : ''}`}></div>
            {text && <p className="loading-text">{text}</p>}
        </div>
    );
}
