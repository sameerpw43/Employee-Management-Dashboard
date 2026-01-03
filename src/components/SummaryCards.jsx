import './SummaryCards.css';

export default function SummaryCards({ total, active, inactive }) {
    const cards = [
        {
            title: 'Total Employees',
            value: total,
            icon: '👥',
            gradient: 'primary',
        },
        {
            title: 'Active Employees',
            value: active,
            icon: '✅',
            gradient: 'success',
        },
        {
            title: 'Inactive Employees',
            value: inactive,
            icon: '⏸️',
            gradient: 'warning',
        },
    ];

    return (
        <div className="summary-cards">
            {cards.map((card, index) => (
                <div key={index} className={`summary-card ${card.gradient}`}>
                    <div className="card-icon">{card.icon}</div>
                    <div className="card-info">
                        <span className="card-value">{card.value}</span>
                        <span className="card-title">{card.title}</span>
                    </div>
                </div>
            ))}
        </div>
    );
}
