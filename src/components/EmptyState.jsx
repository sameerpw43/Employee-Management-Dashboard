import './EmptyState.css';

export default function EmptyState({
    icon = '📋',
    title = 'No Data Found',
    message = 'There are no items to display.',
    action = null
}) {
    return (
        <div className="empty-state">
            <div className="empty-state-icon">{icon}</div>
            <h3 className="empty-state-title">{title}</h3>
            <p className="empty-state-text">{message}</p>
            {action && (
                <div className="empty-state-action">
                    {action}
                </div>
            )}
        </div>
    );
}
