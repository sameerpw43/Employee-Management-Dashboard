import { useState, useCallback, useMemo } from 'react';
import { useEmployees } from '../contexts/EmployeeContext';
import SummaryCards from '../components/SummaryCards';
import SearchFilter from '../components/SearchFilter';
import EmployeeTable from '../components/EmployeeTable';
import EmployeeForm from '../components/EmployeeForm';
import ConfirmModal from '../components/ConfirmModal';
import EmptyState from '../components/EmptyState';
import LoadingSpinner from '../components/LoadingSpinner';
import { searchEmployees, filterEmployees } from '../utils/helpers';
import './DashboardPage.css';

export default function DashboardPage() {
    const {
        employees,
        loading,
        totalEmployees,
        activeEmployees,
        inactiveEmployees,
        addEmployee,
        updateEmployee,
        deleteEmployee,
        toggleStatus,
    } = useEmployees();

    // Modal states
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [formMode, setFormMode] = useState('add');
    const [selectedEmployee, setSelectedEmployee] = useState(null);

    // Search & Filter states
    const [searchTerm, setSearchTerm] = useState('');
    const [filters, setFilters] = useState({ gender: '', status: '' });

    // Filtered employees
    const filteredEmployees = useMemo(() => {
        let result = employees;
        result = searchEmployees(result, searchTerm);
        result = filterEmployees(result, filters);
        return result;
    }, [employees, searchTerm, filters]);

    // Handlers
    const handleAddEmployee = () => {
        setFormMode('add');
        setSelectedEmployee(null);
        setIsFormOpen(true);
    };

    const handleEditEmployee = (employee) => {
        setFormMode('edit');
        setSelectedEmployee(employee);
        setIsFormOpen(true);
    };

    const handleDeleteClick = (employee) => {
        setSelectedEmployee(employee);
        setIsDeleteModalOpen(true);
    };

    const handleFormSubmit = async (data) => {
        if (formMode === 'add') {
            addEmployee(data);
        } else if (formMode === 'edit' && selectedEmployee) {
            updateEmployee(selectedEmployee.id, data);
        }
        setIsFormOpen(false);
    };

    const handleConfirmDelete = async () => {
        if (selectedEmployee) {
            deleteEmployee(selectedEmployee.id);
            setIsDeleteModalOpen(false);
            setSelectedEmployee(null);
        }
    };

    const handleSearch = useCallback((term) => {
        setSearchTerm(term);
    }, []);

    const handleFilter = useCallback((newFilters) => {
        setFilters(newFilters);
    }, []);

    if (loading) {
        return <LoadingSpinner text="Loading employees..." />;
    }

    return (
        <div className="dashboard-page">
            {/* Page Header */}
            <div className="page-header">
                <div className="header-content">
                    <h1 className="page-title">Employee Dashboard</h1>
                    <p className="page-subtitle">Manage your workforce efficiently</p>
                </div>
                <button className="btn btn-primary" onClick={handleAddEmployee}>
                    <span>➕</span>
                    <span>Add Employee</span>
                </button>
            </div>

            {/* Summary Cards */}
            <SummaryCards
                total={totalEmployees}
                active={activeEmployees}
                inactive={inactiveEmployees}
            />

            {/* Search & Filter */}
            <div className="no-print">
                <SearchFilter
                    onSearch={handleSearch}
                    onFilter={handleFilter}
                />
            </div>

            {/* Employee Table or Empty State */}
            {filteredEmployees.length > 0 ? (
                <EmployeeTable
                    employees={filteredEmployees}
                    onEdit={handleEditEmployee}
                    onDelete={handleDeleteClick}
                    onToggleStatus={toggleStatus}
                />
            ) : (
                <EmptyState
                    icon={searchTerm || filters.gender || filters.status ? '🔍' : '👥'}
                    title={searchTerm || filters.gender || filters.status
                        ? 'No Matching Employees'
                        : 'No Employees Yet'
                    }
                    message={searchTerm || filters.gender || filters.status
                        ? 'Try adjusting your search or filter criteria.'
                        : 'Get started by adding your first employee to the system.'
                    }
                    action={
                        !(searchTerm || filters.gender || filters.status) && (
                            <button className="btn btn-primary" onClick={handleAddEmployee}>
                                <span>➕</span>
                                <span>Add First Employee</span>
                            </button>
                        )
                    }
                />
            )}

            {/* Employee Form Modal */}
            <EmployeeForm
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                employee={selectedEmployee}
                mode={formMode}
            />

            {/* Delete Confirmation Modal */}
            <ConfirmModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={handleConfirmDelete}
                title="Delete Employee"
                message={`Are you sure you want to delete "${selectedEmployee?.fullName}"? This action cannot be undone.`}
                confirmText="Delete"
                cancelText="Cancel"
                variant="danger"
            />
        </div>
    );
}
