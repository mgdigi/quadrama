"use client";
import React, { useState } from 'react';
import SidebarMenu from './SidebarMenu';
import ListQuadsPage from './ListQuadsPage';
import CreateLocationForm from './CreateLocationForm';
import ListCommandePage from './ListCommandePage';
import { Menu, X } from 'lucide-react';

export default function MainPanel() {
    const [activeView, setActiveView] = useState('quads');
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const renderContent = () => {
        switch (activeView) {
            case 'quads':
                return <ListQuadsPage />;
            case 'create-location':
                return <CreateLocationForm />;
            case 'commands':
                return <ListCommandePage />;
            default:
                return <ListQuadsPage />;
        }
    };

    const handleViewChange = (view: string) => {
        setActiveView(view);
        setSidebarOpen(false); // Close sidebar on mobile after selection
    };

    return (
        <div className="flex h-screen bg-gray-50">
            {/* Mobile menu button */}
            <div className="lg:hidden fixed top-4 left-4 z-50">
                <button
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="bg-orange-600 text-white p-2 rounded-md shadow-lg hover:bg-orange-700 transition-colors"
                >
                    {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Sidebar */}
            <div className={`
                fixed lg:static inset-y-0 left-0 z-40 transform transition-transform duration-300 ease-in-out
                ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
            `}>
                <SidebarMenu
                    activeView={activeView}
                    onViewChange={handleViewChange}
                />
            </div>

            {/* Overlay for mobile */}
            {sidebarOpen && (
                <div
                    className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Main content */}
            <div className="flex-1 overflow-auto lg:ml-0">
                <div className="pt-16 lg:pt-6 px-4 lg:px-6">
                    {renderContent()}
                </div>
            </div>
        </div>
    );
}
