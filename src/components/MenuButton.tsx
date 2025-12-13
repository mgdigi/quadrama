import React from 'react';

interface MenuButtonProps {
    label: string;
    onClick?: () => void;
    navigateTo?: string;
    isActive?: boolean;
}

export default function MenuButton({ label, onClick, navigateTo, isActive = false }: MenuButtonProps) {
    const handleClick = () => {
        if (navigateTo) {
            if (navigateTo.startsWith('#')) {
                window.location.href = `/${navigateTo}`;
            } else {
                window.location.href = navigateTo;
            }
        } else if (onClick) {
            onClick();
        }
    };

    return (
        <button
            onClick={handleClick}
            className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${isActive
                ? 'bg-white text-orange-600 font-semibold'
                : 'text-white hover:bg-orange-500 hover:bg-opacity-20'
                }`}
        >
            {label}
        </button>
    );
}
