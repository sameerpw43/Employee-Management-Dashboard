import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { initialEmployees } from '../data/mockData';

const EmployeeContext = createContext(null);

const STORAGE_KEY = 'emp_dashboard_employees';
const COUNTER_KEY = 'emp_dashboard_counter';

export function EmployeeProvider({ children }) {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [idCounter, setIdCounter] = useState(7); // Start after mock data

    // Load employees from localStorage on mount
    useEffect(() => {
        const storedEmployees = localStorage.getItem(STORAGE_KEY);
        const storedCounter = localStorage.getItem(COUNTER_KEY);

        if (storedEmployees) {
            try {
                setEmployees(JSON.parse(storedEmployees));
                if (storedCounter) {
                    setIdCounter(parseInt(storedCounter, 10));
                }
            } catch (e) {
                setEmployees(initialEmployees);
            }
        } else {
            setEmployees(initialEmployees);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(initialEmployees));
        }
        setLoading(false);
    }, []);

    // Persist employees to localStorage whenever they change
    useEffect(() => {
        if (!loading) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
        }
    }, [employees, loading]);

    // Persist counter
    useEffect(() => {
        if (!loading) {
            localStorage.setItem(COUNTER_KEY, idCounter.toString());
        }
    }, [idCounter, loading]);

    const addEmployee = useCallback((employeeData) => {
        const newEmployee = {
            ...employeeData,
            id: `EMP${String(idCounter).padStart(3, '0')}`,
            createdAt: new Date().toISOString(),
        };
        setEmployees(prev => [...prev, newEmployee]);
        setIdCounter(prev => prev + 1);
        return newEmployee;
    }, [idCounter]);

    const updateEmployee = useCallback((id, employeeData) => {
        setEmployees(prev =>
            prev.map(emp =>
                emp.id === id
                    ? { ...emp, ...employeeData, updatedAt: new Date().toISOString() }
                    : emp
            )
        );
    }, []);

    const deleteEmployee = useCallback((id) => {
        setEmployees(prev => prev.filter(emp => emp.id !== id));
    }, []);

    const toggleStatus = useCallback((id) => {
        setEmployees(prev =>
            prev.map(emp =>
                emp.id === id
                    ? { ...emp, isActive: !emp.isActive }
                    : emp
            )
        );
    }, []);

    const getEmployee = useCallback((id) => {
        return employees.find(emp => emp.id === id);
    }, [employees]);

    // Computed values
    const totalEmployees = employees.length;
    const activeEmployees = employees.filter(emp => emp.isActive).length;
    const inactiveEmployees = employees.filter(emp => !emp.isActive).length;

    const value = {
        employees,
        loading,
        totalEmployees,
        activeEmployees,
        inactiveEmployees,
        addEmployee,
        updateEmployee,
        deleteEmployee,
        toggleStatus,
        getEmployee,
    };

    return (
        <EmployeeContext.Provider value={value}>
            {children}
        </EmployeeContext.Provider>
    );
}

export function useEmployees() {
    const context = useContext(EmployeeContext);
    if (!context) {
        throw new Error('useEmployees must be used within an EmployeeProvider');
    }
    return context;
}
