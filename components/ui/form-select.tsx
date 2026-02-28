import React from 'react';

interface FormSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label: string;
    error?: string;
    options: { label: string; value: string }[];
}

export function FormSelect({ label, error, options, className, ...props }: FormSelectProps) {
    return (
        <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 ml-1">{label}</label>
            <select
                {...props}
                className={`w-full px-4 py-3 rounded-xl border ${error ? 'border-red-500 bg-red-50/10' : 'border-gray-200'} focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all bg-gray-50/50 hover:bg-white ${className || ''}`}
            >
                <option value="" disabled hidden>Select {label}</option>
                {options.map(opt => (
                    <option key={opt.value} value={opt.value} className="text-gray-900">{opt.label}</option>
                ))}
            </select>
            {error && <p className="text-xs text-red-500 ml-1 mt-1">{error}</p>}
        </div>
    );
}
