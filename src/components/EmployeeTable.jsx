import { getInitials, formatDate } from '../utils/helpers';
import './EmployeeTable.css';

export default function EmployeeTable({
    employees,
    onEdit,
    onDelete,
    onToggleStatus
}) {
    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="employee-table-wrapper">
            <div className="table-header no-print">
                <h3 className="table-title">Employee List</h3>
                <button className="btn btn-secondary" onClick={handlePrint}>
                    <span>🖨️</span>
                    <span>Print List</span>
                </button>
            </div>

            <div className="table-container">
                <table className="employee-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Profile</th>
                            <th>Full Name</th>
                            <th>Gender</th>
                            <th>Date of Birth</th>
                            <th>State</th>
                            <th className="no-print">Status</th>
                            <th className="no-print actions-header">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {employees.map((employee) => (
                            <tr key={employee.id}>
                                <td>
                                    <span className="employee-id">{employee.id}</span>
                                </td>
                                <td>
                                    <div className="avatar">
                                        {employee.profileImage ? (
                                            <img
                                                src={employee.profileImage}
                                                alt={employee.fullName}
                                            />
                                        ) : (
                                            getInitials(employee.fullName)
                                        )}
                                    </div>
                                </td>
                                <td>
                                    <div className="employee-name">
                                        <span className="name-text">{employee.fullName}</span>
                                        <span className={`status-dot ${employee.isActive ? 'active' : 'inactive'}`}></span>
                                    </div>
                                </td>
                                <td>
                                    <span className="gender-badge">{employee.gender}</span>
                                </td>
                                <td>
                                    <span className="dob-text">{formatDate(employee.dob)}</span>
                                </td>
                                <td>
                                    <span className="state-text">{employee.state}</span>
                                </td>
                                <td className="no-print">
                                    <label className="toggle">
                                        <input
                                            type="checkbox"
                                            checked={employee.isActive}
                                            onChange={() => onToggleStatus(employee.id)}
                                        />
                                        <span className="toggle-slider"></span>
                                    </label>
                                </td>
                                <td className="no-print actions-cell">
                                    <div className="action-buttons">
                                        <button
                                            className="btn btn-ghost btn-icon action-btn edit"
                                            onClick={() => onEdit(employee)}
                                            title="Edit Employee"
                                        >
                                            ✏️
                                        </button>
                                        <button
                                            className="btn btn-ghost btn-icon action-btn delete"
                                            onClick={() => onDelete(employee)}
                                            title="Delete Employee"
                                        >
                                            🗑️
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
