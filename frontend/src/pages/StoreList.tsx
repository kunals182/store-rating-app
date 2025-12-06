import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
// import { useForm } from 'react-hook-form';
import api from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { Star, X } from 'lucide-react';

const RateModal = ({ storeId, currentRating, onClose }: { storeId: string, currentRating: number | null, onClose: () => void }) => {
    const queryClient = useQueryClient();
    const [rating, setRating] = useState(currentRating || 0);

    const mutation = useMutation({
        mutationFn: async (score: number) => api.post('/ratings', { storeId, score }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['stores'] });
            onClose();
        },
        onError: (err: any) => alert(err.response?.data?.message || 'Failed')
    });

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg p-6 max-w-sm w-full">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold">Rate Store</h3>
                    <button onClick={onClose}><X size={20} /></button>
                </div>

                <div className="flex justify-center space-x-2 my-6">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button key={star} onClick={() => setRating(star)} className="focus:outline-none">
                            <Star
                                size={32}
                                className={`${star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                            />
                        </button>
                    ))}
                </div>

                <button
                    onClick={() => mutation.mutate(rating)}
                    disabled={rating === 0}
                    className="w-full py-2 bg-indigo-600 text-white rounded font-bold disabled:bg-gray-300"
                >
                    Submit Rating
                </button>
            </div>
        </div>
    );
};

// ... imports removed
import ChangePasswordModal from '../components/ChangePasswordModal';

const StoreList = () => {
    const { logout, user } = useAuth();
    const [searchTerm, setSearchTerm] = useState('');
    const [ratingStore, setRatingStore] = useState<{ id: string, userRating: number | null } | null>(null);
    const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);

    const { data: stores, isLoading } = useQuery({
        queryKey: ['stores'],
        queryFn: async () => (await api.get('/stores')).data
    });

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <header className="bg-white shadow">
                <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-gray-900">Stores</h1>
                    <div className="flex items-center space-x-4">
                        <span className="text-gray-600">Hello, {user?.name}</span>
                        <button onClick={() => setIsChangePasswordOpen(true)} className="text-indigo-600 hover:text-indigo-800 font-medium">Change Password</button>
                        <button onClick={logout} className="text-red-600 hover:text-red-800 font-medium">Logout</button>
                    </div>
                </div>
            </header>

            <main className="flex-1 max-w-7xl w-full mx-auto py-6 sm:px-6 lg:px-8 space-y-6">
                {/* Search */}
                <div className="bg-white p-4 rounded shadow">
                    <input
                        type="text"
                        placeholder="Search stores by Name or Address..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full p-2 border rounded"
                    />
                </div>

                {/* Grid */}
                {isLoading ? <div>Loading...</div> : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {stores?.map((store: any) => (
                            <div key={store.id} className="bg-white p-6 rounded shadow hover:shadow-lg transition">
                                <h3 className="text-xl font-bold mb-2">{store.name}</h3>
                                <p className="text-gray-600 mb-4 h-12 overflow-hidden">{store.address}</p>

                                <div className="flex justify-between items-center text-sm mb-4">
                                    <div className="flex items-center">
                                        <Star size={16} className="text-yellow-400 fill-yellow-400 mr-1" />
                                        <span className="font-bold">{store.averageRating.toFixed(1)}</span>
                                    </div>
                                    <div className="text-gray-500">
                                        Your Rating: {store.userRating ? store.userRating : 'N/A'}
                                    </div>
                                </div>

                                <button
                                    onClick={() => setRatingStore({ id: store.id, userRating: store.userRating })}
                                    className="w-full py-2 border border-indigo-600 text-indigo-600 rounded hover:bg-indigo-50 font-medium"
                                >
                                    {store.userRating ? 'Run Update Rating' : 'Rate Store'}
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </main>

            {ratingStore && (
                <RateModal
                    storeId={ratingStore.id}
                    currentRating={ratingStore.userRating}
                    onClose={() => setRatingStore(null)}
                />
            )}

            {isChangePasswordOpen && (
                <ChangePasswordModal onClose={() => setIsChangePasswordOpen(false)} />
            )}
        </div>
    );
};

export default StoreList;
