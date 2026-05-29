import React, { useState, useEffect, useRef } from 'react';
import { Input } from './input';

export interface AutocompleteOption {
  label: string;
  value: string;
  subLabel?: string;
  data?: any; // To hold the full object
}

interface AutocompleteProps {
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  onSelect: (option: AutocompleteOption) => void;
  fetchOptions: (query: string) => Promise<AutocompleteOption[]>;
}

export function Autocomplete({ placeholder, value, onChange, onSelect, fetchOptions }: AutocompleteProps) {
  const [options, setOptions] = useState<AutocompleteOption[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const loadOptions = async () => {
      if (value.trim().length >= 1) {
        try {
          const results = await fetchOptions(value);
          setOptions(results);
          setIsOpen(true);
        } catch (error) {
          console.error("Failed to fetch options", error);
        }
      } else {
        setOptions([]);
        setIsOpen(false);
      }
    };
    const timeout = setTimeout(loadOptions, 300);
    return () => clearTimeout(timeout);
  }, [value, fetchOptions]);

  return (
    <div ref={wrapperRef} className="relative w-full">
      <Input 
        placeholder={placeholder}
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
        }}
        onFocus={() => {
          if (options.length > 0) setIsOpen(true);
        }}
      />
      {isOpen && options.length > 0 && (
        <ul className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-auto">
          {options.map((option, index) => (
            <li 
              key={index} 
              className="px-4 py-2 hover:bg-gray-100 cursor-pointer border-b last:border-b-0 border-gray-100"
              onClick={() => {
                onSelect(option);
                setIsOpen(false);
                onChange(option.label); // keep the name in the input
              }}
            >
              <div className="text-sm font-medium text-gray-900">{option.label}</div>
              {option.subLabel && <div className="text-xs text-gray-500 mt-1 font-mono bg-gray-50 p-1 rounded break-all">{option.subLabel}</div>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
