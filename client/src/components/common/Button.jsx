import React from 'react';

const Button = ({ children, type = 'button', onClick, variant = 'primary', className = '', disabled, block = false }) => {
    const variantClass = `btn-${variant}`;
    const blockClass = block ? 'btn-block' : '';

    return (
        <button
            type={type}
            className={`btn ${variantClass} ${blockClass} ${className}`}
            onClick={onClick}
            disabled={disabled}
            style={{ opacity: disabled ? 0.7 : 1, cursor: disabled ? 'not-allowed' : 'pointer' }}
        >
            {children}
        </button>
    );
};

export default Button;
