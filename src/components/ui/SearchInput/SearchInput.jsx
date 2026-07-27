import { forwardRef } from 'react';
import { Search, X } from 'lucide-react';
import { cn } from '@/utils/cn';
import '@/components/ui/Input/Input.css';
import './SearchInput.css';

export const SearchInput = forwardRef(function SearchInput(
  { value, onChange, onClear, placeholder = 'Search...', size = 'md', className, ...props },
  ref,
) {
  return (
    <div className={cn('search-input', `search-input--${size}`, className)}>
      <Search size={16} className="search-input-icon" aria-hidden="true" />
      <input
        ref={ref}
        type="search"
        className="input search-input-field"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        {...props}
      />
      {value && (
        <button
          type="button"
          className="search-input-clear"
          onClick={onClear}
          aria-label="Clear search"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
});
