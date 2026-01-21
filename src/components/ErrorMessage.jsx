'use client';
import { AlertCircle } from 'lucide-react';

export default function ErrorMessage({ message }) {
    return (
        <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-xl mt-6 max-w-md mx-auto">
            <AlertCircle size={20} />
            <p className="text-sm font-medium">{message}</p>
        </div>
    );
}
