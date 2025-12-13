import React from 'react';
import MenuButton from './MenuButton';

interface MenuItem {
    label: string;
    view?: string;
    navigateTo?: string;
}

interface SidebarMenuProps {
    activeView: string;
    onViewChange: (view: string) => void;
    menuItems?: MenuItem[];
    title?: string;
    subtitle?: string;
}

export default function SidebarMenu({
    activeView,
    onViewChange,
    menuItems = [
        { label: 'Liste des quads', view: 'quads' },
        { label: 'Enregistrer location', view: 'create-location' },
        { label: 'Lister commande', view: 'commands' },
    ],
    title = "Menu Admin",
    subtitle = "Gestion des quads"
}: SidebarMenuProps) {

    const handleNavigation = (path: string) => {
        if (path.startsWith('#')) {
            // For anchor links, navigate to home page first then scroll
            window.location.href = `/${path}`;
        } else {
            // For regular routes
            window.location.href = path;
        }
    };

    const handleLogout = () => {
        // TODO: Implement logout
        console.log('Logout clicked');
    };

    return (
        <div className="w-64 bg-gradient-to-b from-orange-600 to-red-600 h-full flex flex-col text-white shadow-lg">
            {/* Header */}
            <div className="p-6 border-b border-orange-500">
                <h2 className="text-xl font-bold">
                    {title}
                </h2>
                <p className="text-orange-100 text-sm mt-1">
                    {subtitle}
                </p>
            </div>

            {/* Navigation Menu */}
            <div className="flex-1 p-4">
                <div className="space-y-2">
                    {menuItems.map((item, index) => (
                        <MenuButton
                            key={item.view || index}
                            label={item.label}
                            onClick={item.view ? () => onViewChange(item.view!) : undefined}
                            navigateTo={item.navigateTo}
                            isActive={activeView === item.view}
                        />
                    ))}
                </div>
            </div>

            {/* Logout Button at Bottom */}
            <div className="p-4 border-t border-orange-500">
                <MenuButton
                    label="Déconnexion"
                    onClick={handleLogout}
                />
            </div>
        </div>
    );
}