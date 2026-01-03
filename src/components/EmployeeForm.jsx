import { useState, useEffect, useRef } from 'react';
import { indianStates } from '../data/mockData';
import { isRequired, validateDOB, fileToBase64 } from '../utils/helpers';
import './EmployeeForm.css';

export default function EmployeeForm({
    isOpen,
    onClose,
    onSubmit,
    employee = null,
    mode = 'add' // 'add' | 'edit'
}) {
    const fileInputRef = useRef(null);

    const initialFormState = {
        fullName: '',
        gender: '',
        dob: '',
        state: '',
        profileImage: null,
        isActive: true,
    };

    const [formData, setFormData] = useState(initialFormState);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [imagePreview, setImagePreview] = useState(null);

    // Populate form when editing
    useEffect(() => {
        if (isOpen && employee && mode === 'edit') {
            setFormData({
                fullName: employee.fullName || '',
                gender: employee.gender || '',
                dob: employee.dob || '',
                state: employee.state || '',
                profileImage: employee.profileImage || null,
                isActive: employee.isActive ?? true,
            });
            setImagePreview(employee.profileImage || null);
        } else if (isOpen && mode === 'add') {
            setFormData(initialFormState);
            setImagePreview(null);
        }
        setErrors({});
    }, [isOpen, employee, mode]);

    if (!isOpen) return null;

    const validateForm = () => {
        const newErrors = {};

        if (!isRequired(formData.fullName)) {
            newErrors.fullName = 'Full name is required';
        } else if (formData.fullName.trim().length < 2) {
            newErrors.fullName = 'Name must be at least 2 characters';
        }

        if (!isRequired(formData.gender)) {
            newErrors.gender = 'Please select a gender';
        }

        const dobValidation = validateDOB(formData.dob);
        if (!dobValidation.isValid) {
            newErrors.dob = dobValidation.message;
        }

        if (!isRequired(formData.state)) {
            newErrors.state = 'Please select a state';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        const newValue = type === 'checkbox' ? checked : value;

        setFormData(prev => ({ ...prev, [name]: newValue }));

        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleImageChange = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Validate file type
        if (!file.type.startsWith('image/')) {
            setErrors(prev => ({ ...prev, profileImage: 'Please select an image file' }));
            return;
        }

        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            setErrors(prev => ({ ...prev, profileImage: 'Image must be less than 5MB' }));
            return;
        }

        try {
            const base64 = await fileToBase64(file);
            setFormData(prev => ({ ...prev, profileImage: base64 }));
            setImagePreview(base64);
            setErrors(prev => ({ ...prev, profileImage: '' }));
        } catch (error) {
            setErrors(prev => ({ ...prev, profileImage: 'Failed to process image' }));
        }
    };

    const handleRemoveImage = () => {
        setFormData(prev => ({ ...prev, profileImage: null }));
        setImagePreview(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        setLoading(true);
        try {
            await onSubmit(formData);
            handleClose();
        } catch (error) {
            console.error('Submit error:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleClose = () => {
        setFormData(initialFormState);
        setImagePreview(null);
        setErrors({});
        onClose();
    };

    return (
        <div className="modal-overlay" onClick={handleClose}>
            <div className="modal employee-form-modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h3 className="modal-title">
                        {mode === 'add' ? 'Add New Employee' : 'Edit Employee'}
                    </h3>
                    <button className="btn btn-ghost btn-icon" onClick={handleClose}>
                        ✕
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="modal-body">
                        {/* Image Upload */}
                        <div className="form-group image-upload-group">
                            <label className="form-label">Profile Image</label>
                            <div className="image-upload-container">
                                <div className="image-preview">
                                    {imagePreview ? (
                                        <>
                                            <img src={imagePreview} alt="Preview" />
                                            <button
                                                type="button"
                                                className="remove-image-btn"
                                                onClick={handleRemoveImage}
                                            >
                                                ✕
                                            </button>
                                        </>
                                    ) : (
                                        <div className="upload-placeholder">
                                            <span className="upload-icon">📷</span>
                                            <span>No image</span>
                                        </div>
                                    )}
                                </div>
                                <div className="image-upload-actions">
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        className="file-input"
                                        id="profileImage"
                                    />
                                    <label htmlFor="profileImage" className="btn btn-secondary">
                                        <span>📁</span>
                                        <span>Choose Image</span>
                                    </label>
                                    <p className="upload-hint">JPG, PNG or GIF. Max 5MB.</p>
                                </div>
                            </div>
                            {errors.profileImage && (
                                <span className="form-error">{errors.profileImage}</span>
                            )}
                        </div>

                        {/* Full Name */}
                        <div className="form-group">
                            <label htmlFor="fullName" className="form-label">
                                Full Name <span className="required">*</span>
                            </label>
                            <input
                                type="text"
                                id="fullName"
                                name="fullName"
                                className={`form-control ${errors.fullName ? 'error' : ''}`}
                                placeholder="Enter full name"
                                value={formData.fullName}
                                onChange={handleChange}
                            />
                            {errors.fullName && (
                                <span className="form-error">{errors.fullName}</span>
                            )}
                        </div>

                        {/* Gender */}
                        <div className="form-group">
                            <label className="form-label">
                                Gender <span className="required">*</span>
                            </label>
                            <div className="radio-group">
                                {['Male', 'Female', 'Other'].map((option) => (
                                    <label key={option} className="radio-option">
                                        <input
                                            type="radio"
                                            name="gender"
                                            value={option}
                                            checked={formData.gender === option}
                                            onChange={handleChange}
                                        />
                                        <span className="radio-label">{option}</span>
                                    </label>
                                ))}
                            </div>
                            {errors.gender && (
                                <span className="form-error">{errors.gender}</span>
                            )}
                        </div>

                        {/* Date of Birth */}
                        <div className="form-group">
                            <label htmlFor="dob" className="form-label">
                                Date of Birth <span className="required">*</span>
                            </label>
                            <input
                                type="date"
                                id="dob"
                                name="dob"
                                className={`form-control ${errors.dob ? 'error' : ''}`}
                                value={formData.dob}
                                onChange={handleChange}
                                max={new Date().toISOString().split('T')[0]}
                            />
                            {errors.dob && (
                                <span className="form-error">{errors.dob}</span>
                            )}
                        </div>

                        {/* State */}
                        <div className="form-group">
                            <label htmlFor="state" className="form-label">
                                State <span className="required">*</span>
                            </label>
                            <select
                                id="state"
                                name="state"
                                className={`form-control ${errors.state ? 'error' : ''}`}
                                value={formData.state}
                                onChange={handleChange}
                            >
                                <option value="">Select a state</option>
                                {indianStates.map((state) => (
                                    <option key={state} value={state}>
                                        {state}
                                    </option>
                                ))}
                            </select>
                            {errors.state && (
                                <span className="form-error">{errors.state}</span>
                            )}
                        </div>

                        {/* Active Status */}
                        <div className="form-group status-group">
                            <label className="form-label">Status</label>
                            <div className="status-toggle">
                                <label className="toggle">
                                    <input
                                        type="checkbox"
                                        name="isActive"
                                        checked={formData.isActive}
                                        onChange={handleChange}
                                    />
                                    <span className="toggle-slider"></span>
                                </label>
                                <span className={`status-label ${formData.isActive ? 'active' : 'inactive'}`}>
                                    {formData.isActive ? 'Active' : 'Inactive'}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="modal-footer">
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={handleClose}
                            disabled={loading}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <span className="spinner spinner-sm"></span>
                                    <span>Saving...</span>
                                </>
                            ) : (
                                <>
                                    <span>{mode === 'add' ? '➕' : '💾'}</span>
                                    <span>{mode === 'add' ? 'Add Employee' : 'Save Changes'}</span>
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
