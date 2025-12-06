import React from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { Star } from 'lucide-react';

// ... imports
import { useState } from 'react';
import ChangePasswordModal from '../components/ChangePasswordModal';

const OwnerDashboard = () => {
    const { logout } = useAuth();
    const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);
    const { data: stats, isLoading } = useQuery({
        queryKey: ['my-stats'],
        queryFn: async () => (await api.get('/stores/my-stats')).data,
        retry: false
    });

    if (isLoading) return <div className="p-8">Loading dashboard...</div>;

    // If error (e.g. 404 store not found), UI handles it gracefully or shows error
    if (!stats && !isLoading) return (
        <div className="p-8">
            <p>No store found linked to your account. Please contact Admin.</p>
            <button onClick={logout} className="text-red-500 mt-4">Logout</button>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <header className="bg-white shadow">
                <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-gray-900">Dashboard: {stats.storeName}</h1>
                    <div className="flex items-center space-x-4">
                        <button onClick={() => setIsChangePasswordOpen(true)} className="text-indigo-600 hover:text-indigo-800 font-medium">Change Password</button>
                        <button onClick={logout} className="text-red-600 hover:text-red-800 font-medium">Logout</button>
                    </div>
                </div>
            </header>

            <main className="flex-1 max-w-7xl w-full mx-auto py-6 sm:px-6 lg:px-8 space-y-6">

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded shadow">
                        <h3 className="text-gray-500 text-sm font-medium uppercase">Average Rating</h3>
                        <div className="mt-2 flex items-center">
                            <span className="text-4xl font-bold text-gray-900">{stats.averageRating.toFixed(1)}</span>
                            <Star size={32} className="ml-2 text-yellow-400 fill-yellow-400" />
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded shadow">
                        <h3 className="text-gray-500 text-sm font-medium uppercase">Total Ratings</h3>
                        <p className="mt-2 text-4xl font-bold text-gray-900">{stats.ratings.length}</p>
                    </div>
                </div>

                {/* User Ratings Table */}
                <div className="bg-white rounded shadow overflow-hidden">
                    <div className="px-6 py-4 border-b">
                        <h3 className="text-lg font-bold text-gray-900">Recent Ratings</h3>
                    </div>
                    <table className="w-full text-left">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">User</th>
                                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Address</th>
                                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Rating</th>
                                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {stats.ratings.map((rating: any) => (
                                <tr key={rating.id}>
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-gray-900">{rating.user.name}</div>
                                        <div className="text-sm text-gray-500">{rating.user.email}</div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-500 max-w-xs truncate">{rating.user.address}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center">
                                            <span className="font-bold text-gray-900 mr-1">{rating.score}</span>
                                            <Star size={14} className="text-yellow-400 fill-yellow-400" />
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-500 text-sm">
                                        {new Date(rating.createdAt).toLocaleDateString()}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {stats.ratings.length === 0 && (
                        <div className="p-6 text-center text-gray-500">No ratings yet.</div>
                    )}
                </div>
            </main>

            {isChangePasswordOpen && (
                <ChangePasswordModal onClose={() => setIsChangePasswordOpen(false)} />
            )}
        </div>
    );
};

export default OwnerDashboard;
