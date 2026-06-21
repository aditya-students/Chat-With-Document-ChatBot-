import { forwardRef } from 'react';
import './GlassInput.css';

const GlassInput = forwardRef(function GlassInput({
  placeholder,
  value,
  onChange,
  onKeyDown,
  leftIcon,
  rightIcon,
  className = '',
  ...props
}, ref) {
  const inputClasses = [
    'glassInputField',
    leftIcon && 'hasLeftIcon',
    rightIcon && 'hasRightIcon',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className="glassInputWrapper">
      {leftIcon && <span className="inputIconLeft">{leftIcon}</span>}
      <input
        ref={ref}
        type="text"
        className={inputClasses}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onKeyDown={onKeyDown}
        {...props}
      />
      {rightIcon && <span className="inputIconRight">{rightIcon}</span>}
    </div>
  );
});

export default GlassInput;
