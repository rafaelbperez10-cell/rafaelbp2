import React, { useState } from 'react';
import { cn } from '@/lib/utils';

interface PhoneInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  required?: boolean;
  id?: string;
  name?: string;
}

const PhoneInput: React.FC<PhoneInputProps> = ({
  value,
  onChange,
  placeholder = "(11) 99999-9999",
  className,
  required = false,
  id,
  name
}) => {
  const [displayValue, setDisplayValue] = useState(value);

  const formatPhone = (input: string) => {
    // Remove all non-numeric characters
    const numbers = input.replace(/\D/g, '');
    
    // Limit to 11 digits (Brazilian mobile format)
    const limited = numbers.slice(0, 11);
    
    // Apply mask based on length
    if (limited.length <= 2) {
      return `(${limited}`;
    } else if (limited.length <= 7) {
      return `(${limited.slice(0, 2)}) ${limited.slice(2)}`;
    } else {
      return `(${limited.slice(0, 2)}) ${limited.slice(2, 7)}-${limited.slice(7)}`;
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    const formatted = formatPhone(inputValue);
    
    setDisplayValue(formatted);
    
    // Return only numbers to parent component
    const numbersOnly = inputValue.replace(/\D/g, '');
    onChange(numbersOnly);
  };

  return (
    <input
      type="tel"
      id={id}
      name={name}
      required={required}
      value={displayValue}
      onChange={handleChange}
      placeholder={placeholder}
      className={cn(
        "w-full px-4 py-3 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all",
        className
      )}
    />
  );
};

export default PhoneInput;