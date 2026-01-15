import React from 'react';

const Input = ({ label, type = 'text', name, value, onChange, placeholder, required = false, error }) => {
    return (
        <div className="form-group">
            {label && <label className="form-label" htmlFor={name}>{label}</label>}
            <input
                className="form-input"
                type={type}
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required={required}
            />
            {error && <p style={{ color: 'var(--danger-color)', fontSize: '0.875rem', marginTop: '0.25rem' }}>{error}</p>}
        </div>
    );
};

export default Input;
