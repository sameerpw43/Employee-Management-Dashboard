/**
 * Format date string to readable format
 * @param {string} dateString - Date in YYYY-MM-DD format
 * @returns {string} Formatted date string
 */
export const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    });
};

/**
 * Generate unique employee ID
 * @param {number} counter - Current employee count
 * @returns {string} Employee ID in format EMP001
 */
export const generateEmployeeId = (counter) => {
    return `EMP${String(counter).padStart(3, '0')}`;
};

/**
 * Get initials from full name
 * @param {string} name - Full name
 * @returns {string} Initials (max 2 characters)
 */
export const getInitials = (name) => {
    if (!name) return '?';
    const names = name.trim().split(' ');
    if (names.length === 1) return names[0].charAt(0).toUpperCase();
    return (names[0].charAt(0) + names[names.length - 1].charAt(0)).toUpperCase();
};

/**
 * Validate email format
 * @param {string} email - Email address
 * @returns {boolean} Is valid email
 */
export const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

/**
 * Validate required field
 * @param {string} value - Field value
 * @returns {boolean} Is not empty
 */
export const isRequired = (value) => {
    return value !== null && value !== undefined && value.toString().trim() !== '';
};

/**
 * Validate date of birth (must be in past and person must be at least 18)
 * @param {string} dob - Date of birth in YYYY-MM-DD format
 * @returns {object} Validation result with isValid and message
 */
export const validateDOB = (dob) => {
    if (!dob) {
        return { isValid: false, message: 'Date of birth is required' };
    }

    const birthDate = new Date(dob);
    const today = new Date();

    if (birthDate >= today) {
        return { isValid: false, message: 'Date of birth must be in the past' };
    }

    const age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        if (age - 1 < 18) {
            return { isValid: false, message: 'Employee must be at least 18 years old' };
        }
    } else {
        if (age < 18) {
            return { isValid: false, message: 'Employee must be at least 18 years old' };
        }
    }

    return { isValid: true, message: '' };
};

/**
 * Convert image file to base64
 * @param {File} file - Image file
 * @returns {Promise<string>} Base64 encoded image
 */
export const fileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = (error) => reject(error);
    });
};

/**
 * Debounce function
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in ms
 * @returns {Function} Debounced function
 */
export const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

/**
 * Search employees by name
 * @param {Array} employees - Employee array
 * @param {string} searchTerm - Search query
 * @returns {Array} Filtered employees
 */
export const searchEmployees = (employees, searchTerm) => {
    if (!searchTerm.trim()) return employees;
    const term = searchTerm.toLowerCase();
    return employees.filter(emp =>
        emp.fullName.toLowerCase().includes(term)
    );
};

/**
 * Filter employees by criteria
 * @param {Array} employees - Employee array
 * @param {object} filters - Filter criteria { gender, status }
 * @returns {Array} Filtered employees
 */
export const filterEmployees = (employees, filters) => {
    return employees.filter(emp => {
        const genderMatch = !filters.gender || emp.gender === filters.gender;
        const statusMatch = filters.status === '' ||
            (filters.status === 'active' && emp.isActive) ||
            (filters.status === 'inactive' && !emp.isActive);
        return genderMatch && statusMatch;
    });
};
