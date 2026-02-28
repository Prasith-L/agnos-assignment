import React from 'react';

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
}

export function FormInput({ label, error, className, ...props }: FormInputProps) {
    return (
        <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 ml-1">{label}</label>
            <input
                {...props}
                className={`w-full px-4 py-3 rounded-xl border ${error ? 'border-red-500 bg-red-50/10' : 'border-gray-200'} focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all bg-gray-50/50 hover:bg-white ${className || ''}`}
            />
            {error && <p className="text-xs text-red-500 ml-1 mt-1">{error}</p>}
        </div>
    );
}
