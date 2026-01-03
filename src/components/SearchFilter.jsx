import { useState, useEffect, useCallback } from 'react';
import './SearchFilter.css';

export default function SearchFilter({ onSearch, onFilter, filters }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [localFilters, setLocalFilters] = useState({
        gender: '',
        status: '',
    });

    // Debounce search
    useEffect(() => {
        const timer = setTimeout(() => {
            onSearch(searchTerm);
        }, 300);
        return () => clearTimeout(timer);
    }, [searchTerm, onSearch]);

    // Apply filters
    useEffect(() => {
        onFilter(localFilters);
    }, [localFilters, onFilter]);

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setLocalFilters(prev => ({ ...prev, [name]: value }));
    };

    const clearFilters = () => {
        setSearchTerm('');
        setLocalFilters({ gender: '', status: '' });
    };

    const hasActiveFilters = searchTerm || localFilters.gender || localFilters.status;

    return (
        <div className="search-filter">
            <div className="search-box">
                <span className="search-icon">🔍</span>
                <input
                    type="text"
                    className="search-input"
                    placeholder="Search by name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                {searchTerm && (
                    <button
                        className="clear-search"
                        onClick={() => setSearchTerm('')}
                    >
                        ✕
                    </button>
                )}
            </div>

            <div className="filter-group">
                <select
                    name="gender"
                    className="filter-select"
                    value={localFilters.gender}
                    onChange={handleFilterChange}
                >
                    <option value="">All Genders</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                </select>

                <select
                    name="status"
                    className="filter-select"
                    value={localFilters.status}
                    onChange={handleFilterChange}
                >
                    <option value="">All Status</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                </select>

                {hasActiveFilters && (
                    <button
                        className="btn btn-ghost clear-filters"
                        onClick={clearFilters}
                    >
                        Clear All
                    </button>
                )}
            </div>
        </div>
    );
}
