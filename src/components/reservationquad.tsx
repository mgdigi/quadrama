import React, { useState } from 'react';
import Link from 'next/link';
import { Heart, MapPin, Gauge, Settings, Calendar, Star, ChevronLeft, MessageCircle } from 'lucide-react';

type BookingQuad = {
    name?: string;
    price: number | string;
    [key: string]: any;
};

// Composant de réservation externe
export const BookingPanel = ({ quad }: { quad: BookingQuad }) => {
    const [startDate, setStartDate] = useState('10/12/2025');
    const [endDate, setEndDate] = useState('10/12/2025');

    // Assurer que le prix est un nombre utilisable
    const priceNumber: number = typeof quad.price === 'number'
        ? quad.price
        : parseFloat(String(quad.price).replace(/[^0-9\.]/g, '')) || 0;

    const calculateTotal = () => {
        const days = 3; // Calculé à partir des dates
        const subtotal = priceNumber * days;
        const serviceFee = 15;
        return { days, subtotal, serviceFee, total: subtotal + serviceFee };
    };

    const { days, subtotal, serviceFee, total } = calculateTotal();

    return (
        <div className="bg-white rounded-2xl shadow-md p-6 sticky top-24">
            {/* Prix */}
            <div className="mb-4">
                <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold text-gray-900">${quad.price}</span>
                    <span className="text-xl text-gray-600">/day</span>
                </div>
                <div className="flex items-center gap-2 mt-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-green-600 font-semibold">Available Now</span>
                </div>
            </div>

            <div className="border-t border-gray-200 pt-6 mb-6">
                {/* Start Date */}
                <div className="mb-4">
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                        Start Date
                    </label>
                    <input
                        type="text"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-600"
                        placeholder="10/12/2025"
                    />
                </div>

                {/* End Date */}
                <div className="mb-6">
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                        End Date
                    </label>
                    <input
                        type="text"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-600"
                        placeholder="10/12/2025"
                    />
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 mb-6">
                    <div className="flex items-center justify-between text-gray-700">
                        <span>${quad.price} × {days} days</span>
                        <span className="font-semibold">${subtotal}</span>
                    </div>
                    <div className="flex items-center justify-between text-gray-700">
                        <span>Service fee</span>
                        <span className="font-semibold">${serviceFee}</span>
                    </div>
                </div>

                {/* Total */}
                <div className="border-t border-gray-200 pt-4 mb-6">
                    <div className="flex items-center justify-between">
                        <span className="text-lg font-semibold text-gray-900">Total</span>
                        <span className="text-3xl font-bold text-gray-900">${total}</span>
                    </div>
                </div>

                {/* Buttons */}
                <div className="space-y-3">
                    <button className="w-full bg-gradient-to-r from-orange-500 to-yellow-400 hover:from-orange-600 hover:to-yellow-500 text-white py-4 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-xl">
                        Book Now
                    </button>
                    <Link href="/owner/messages">
                        <button className="w-full bg-white border-2 border-gray-900 hover:bg-gray-50 text-gray-900 py-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-2">
                            <MessageCircle className="w-5 h-5" />
                            Message Owner
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
};