import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import api from '../lib/api';
import { Plus, ChevronUp, ChevronDown, Edit } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const StatsCard = ({ title, value }: { title: string, value: number }) => (
    <div className="p-6 bg-white rounded-lg shadow-md">
        <h3 className="text-gray-500 text-sm font-medium uppercase">{title}</h3>
        <p className="mt-2 text-3xl font-bold text-gray-900">{value}</p>
    </div>
);

const sortData = (data: any[], key: string, direction: 'asc' | 'desc') => {
    return [...data].sort((a, b) => {
        let valA = a[key];
        let valB = b[key];

        if (typeof valA === 'string') valA = valA.toLowerCase();
        if (typeof valB === 'string') valB = valB.toLowerCase();

        if (valA < valB) return direction === 'asc' ? -1 : 1;
        if (valA > valB) return direction === 'asc' ? 1 : -1;
        return 0;
    });
};

const UserTable = ({ onEdit }: { onEdit: (user: any) => void }) => {
    const { data: users, isLoading } = useQuery({ queryKey: ['users'], queryFn: async () => (await api.get('/users')).data });
    const [filter, setFilter] = useState('');
    const [sortConfig, setSortConfig] = useState<{ key: string, direction: 'asc' | 'desc' } | null>(null);

    if (isLoading) return <div>Loading users...</div>;

    let filteredUsers = users?.filter((user: any) =>
        user.name.toLowerCase().includes(filter.toLowerCase()) ||
        user.email.toLowerCase().includes(filter.toLowerCase()) ||
        user.role.toLowerCase().includes(filter.toLowerCase())
    ) || [];

    if (sortConfig) {
        filteredUsers = sortData(filteredUsers, sortConfig.key, sortConfig.direction);
    }

    const handleSort = (key: string) => {
        let direction: 'asc' | 'desc' = 'asc';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    return (
        <div className="bg-white rounded shadow">
            <div className="p-4 border-b">
                <input
                    type="text"
                    placeholder="Filter by Name, Email, Role..."
                    className="w-full p-2 border rounded"
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                />
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-100 border-b">
                            {['name', 'email', 'role', 'storeRating', 'address'].map((key) => (
                                <th key={key} className="p-4 font-semibold text-gray-700 cursor-pointer hover:bg-gray-200" onClick={() => handleSort(key)}>
                                    <div className="flex items-center capitalize">
                                        {key === 'storeRating' ? 'Store Rating' : key}
                                        {sortConfig?.key === key && (sortConfig.direction === 'asc' ? <ChevronUp size={14} className="ml-1" /> : <ChevronDown size={14} className="ml-1" />)}
                                    </div>
                                </th>
                            ))}
                            <th className="p-4 font-semibold text-gray-700">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredUsers.map((user: any) => (
                            <tr key={user.id} className="border-b hover:bg-gray-50">
                                <td className="p-4">{user.name}</td>
                                <td className="p-4">{user.email}</td>
                                <td className="p-4"><span className="px-2 py-1 text-xs rounded-full bg-gray-200">{user.role}</span></td>
                                <td className="p-4">
                                    {user.role === 'STORE_OWNER' && user.storeRating !== null ? (
                                        <span className="font-bold text-yellow-600">{Number(user.storeRating).toFixed(1)}</span>
                                    ) : (
                                        <span className="text-gray-400">-</span>
                                    )}
                                </td>
                                <td className="p-4 truncate max-w-xs">{user.address}</td>
                                <td className="p-4">
                                    <button onClick={() => onEdit(user)} className="text-blue-600 hover:text-blue-800 flex items-center">
                                        <Edit size={16} className="mr-1" /> Edit
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const StoreTable = ({ onEdit }: { onEdit: (store: any) => void }) => {
    const { data: stores, isLoading } = useQuery({ queryKey: ['stores'], queryFn: async () => (await api.get('/stores')).data });
    const [filter, setFilter] = useState('');
    const [sortConfig, setSortConfig] = useState<{ key: string, direction: 'asc' | 'desc' } | null>(null);

    if (isLoading) return <div>Loading stores...</div>;

    let filteredStores = stores?.filter((store: any) =>
        store.name.toLowerCase().includes(filter.toLowerCase()) ||
        store.address.toLowerCase().includes(filter.toLowerCase())
    ) || [];

    if (sortConfig) {
        filteredStores = sortData(filteredStores, sortConfig.key, sortConfig.direction);
    }

    const handleSort = (key: string) => {
        let direction: 'asc' | 'desc' = 'asc';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    return (
        <div className="bg-white rounded shadow">
            <div className="p-4 border-b">
                <input
                    type="text"
                    placeholder="Filter by Name, Address..."
                    className="w-full p-2 border rounded"
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                />
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-100 border-b">
                            {['name', 'address', 'averageRating'].map((key) => (
                                <th key={key} className="p-4 font-semibold text-gray-700 cursor-pointer hover:bg-gray-200" onClick={() => handleSort(key)}>
                                    <div className="flex items-center capitalize">
                                        {key === 'averageRating' ? 'Rating' : key}
                                        {sortConfig?.key === key && (sortConfig.direction === 'asc' ? <ChevronUp size={14} className="ml-1" /> : <ChevronDown size={14} className="ml-1" />)}
                                    </div>
                                </th>
                            ))}
                            <th className="p-4 font-semibold text-gray-700">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredStores.map((store: any) => (
                            <tr key={store.id} className="border-b hover:bg-gray-50">
                                <td className="p-4">{store.name}</td>
                                <td className="p-4 truncate max-w-xs">{store.address}</td>
                                <td className="p-4 font-bold text-yellow-600">{store.averageRating.toFixed(1)}</td>
                                <td className="p-4">
                                    <button onClick={() => onEdit(store)} className="text-blue-600 hover:text-blue-800 flex items-center">
                                        <Edit size={16} className="mr-1" /> Edit
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const CreateUserForm = ({ onClose }: { onClose: () => void }) => {
    const queryClient = useQueryClient();
    const { register, handleSubmit, formState: { errors } } = useForm();
    const passwordPattern = /^(?=.*[A-Z])(?=.*[!@#$&*])(?=.*[0-9a-z]).{8,16}$/;

    const mutation = useMutation({
        mutationFn: async (data: any) => api.post('/users', data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['users'] });
            onClose();
        },
        onError: (err: any) => alert(err.response?.data?.message || 'Failed')
    });

    return (
        <form onSubmit={handleSubmit((data) => mutation.mutate(data))} className="space-y-4">
            <h3 className="text-lg font-bold">Add New User</h3>
            <div>
                <input {...register('name', { required: true, minLength: 5, maxLength: 60 })} placeholder="Name" className="w-full p-2 border rounded" />
                {errors.name && <span className="text-red-500 text-xs">Name is required (5-60 chars)</span>}
            </div>
            <div>
                <input {...register('email', { required: true })} placeholder="Email" type="email" className="w-full p-2 border rounded" />
                {errors.email && <span className="text-red-500 text-xs">Email is required</span>}
            </div>
            <div>
                <input {...register('password', { required: true, pattern: passwordPattern })} placeholder="Password" type="password" className="w-full p-2 border rounded" />
                {errors.password && <span className="text-red-500 text-xs">8-16 chars, 1 uppercase, 1 special char</span>}
            </div>
            <div>
                <textarea {...register('address', { required: true, maxLength: 400 })} placeholder="Address" className="w-full p-2 border rounded" />
                {errors.address && <span className="text-red-500 text-xs">Address is required (max 400 chars)</span>}
            </div>
            <select {...register('role', { required: true })} className="w-full p-2 border rounded">
                <option value="USER">Normal User</option>
                <option value="STORE_OWNER">Store Owner</option>
                <option value="ADMIN">System Admin</option>
            </select>
            <div className="flex justify-end space-x-2">
                <button type="button" onClick={onClose} className="px-4 py-2 text-gray-600 bg-gray-200 rounded">Cancel</button>
                <button type="submit" className="px-4 py-2 text-white bg-blue-600 rounded">Create</button>
            </div>
        </form>
    );
};

const CreateStoreForm = ({ onClose }: { onClose: () => void }) => {
    const queryClient = useQueryClient();
    const { register, handleSubmit, formState: { errors } } = useForm();
    const mutation = useMutation({
        mutationFn: async (data: any) => api.post('/stores', data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['stores'] });
            onClose();
        },
        onError: (err: any) => alert(err.response?.data?.message || 'Failed')
    });

    return (
        <form onSubmit={handleSubmit((data) => mutation.mutate(data))} className="space-y-4">
            <h3 className="text-lg font-bold">Add New Store</h3>
            <div>
                <input {...register('name', { required: true })} placeholder="Store Name" className="w-full p-2 border rounded" />
                {errors.name && <span className="text-red-500 text-xs">Store Name is required</span>}
            </div>
            <div>
                <input {...register('email', { required: true })} placeholder="Store Email" type="email" className="w-full p-2 border rounded" />
                {errors.email && <span className="text-red-500 text-xs">Store Email is required</span>}
            </div>
            <div>
                <textarea {...register('address', { required: true, maxLength: 400 })} placeholder="Address" className="w-full p-2 border rounded" />
                {errors.address && <span className="text-red-500 text-xs">Address is required (max 400 chars)</span>}
            </div>
            <div className="flex justify-end space-x-2">
                <button type="button" onClick={onClose} className="px-4 py-2 text-gray-600 bg-gray-200 rounded">Cancel</button>
                <button type="submit" className="px-4 py-2 text-white bg-blue-600 rounded">Create</button>
            </div>
        </form>
    );
};

const EditUserForm = ({ user, onClose }: { user: any, onClose: () => void }) => {
    const queryClient = useQueryClient();
    const { register, handleSubmit, formState: { errors } } = useForm({
        defaultValues: {
            name: user.name,
            email: user.email,
            address: user.address,
            role: user.role,
            password: ''
        }
    });

    const mutation = useMutation({
        mutationFn: async (data: any) => {
            const payload = { ...data };
            if (!payload.password) delete payload.password;
            return api.put(`/users/${user.id}`, payload);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['users'] });
            onClose();
        },
        onError: (err: any) => alert(err.response?.data?.message || 'Failed')
    });

    return (
        <form onSubmit={handleSubmit((data) => mutation.mutate(data))} className="space-y-4">
            <h3 className="text-lg font-bold">Edit User</h3>
            <div>
                <input {...register('name', { required: true, minLength: 5, maxLength: 60 })} placeholder="Name" className="w-full p-2 border rounded" />
                {errors.name && <span className="text-red-500 text-xs">Name is required (5-60 chars)</span>}
            </div>
            <div>
                <input {...register('email', { required: true })} placeholder="Email" type="email" className="w-full p-2 border rounded" />
                {errors.email && <span className="text-red-500 text-xs">Email is required</span>}
            </div>
            <div>
                <input {...register('password', { minLength: 8 })} placeholder="New Password (leave blank to keep current)" type="password" className="w-full p-2 border rounded" />
                {errors.password && <span className="text-red-500 text-xs">Min 8 chars if changing</span>}
            </div>
            <div>
                <textarea {...register('address', { required: true, maxLength: 400 })} placeholder="Address" className="w-full p-2 border rounded" />
                {errors.address && <span className="text-red-500 text-xs">Address is required</span>}
            </div>
            <select {...register('role', { required: true })} className="w-full p-2 border rounded">
                <option value="USER">Normal User</option>
                <option value="STORE_OWNER">Store Owner</option>
                <option value="ADMIN">System Admin</option>
            </select>
            <div className="flex justify-end space-x-2">
                <button type="button" onClick={onClose} className="px-4 py-2 text-gray-600 bg-gray-200 rounded">Cancel</button>
                <button type="submit" className="px-4 py-2 text-white bg-blue-600 rounded">Save Changes</button>
            </div>
        </form>
    );
};

const EditStoreForm = ({ store, onClose }: { store: any, onClose: () => void }) => {
    const queryClient = useQueryClient();
    const { register, handleSubmit, formState: { errors } } = useForm({
        defaultValues: {
            name: store.name,
            email: store.email,
            address: store.address
        }
    });

    const mutation = useMutation({
        mutationFn: async (data: any) => api.put(`/stores/${store.id}`, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['stores'] });
            onClose();
        },
        onError: (err: any) => alert(err.response?.data?.message || 'Failed')
    });

    return (
        <form onSubmit={handleSubmit((data) => mutation.mutate(data))} className="space-y-4">
            <h3 className="text-lg font-bold">Edit Store</h3>
            <div>
                <input {...register('name', { required: true })} placeholder="Store Name" className="w-full p-2 border rounded" />
                {errors.name && <span className="text-red-500 text-xs">Store Name is required</span>}
            </div>
            <div>
                <input {...register('email', { required: true })} placeholder="Store Email" type="email" className="w-full p-2 border rounded" />
                {errors.email && <span className="text-red-500 text-xs">Store Email is required</span>}
            </div>
            <div>
                <textarea {...register('address', { required: true, maxLength: 400 })} placeholder="Address" className="w-full p-2 border rounded" />
                {errors.address && <span className="text-red-500 text-xs">Address is required</span>}
            </div>
            <div className="flex justify-end space-x-2">
                <button type="button" onClick={onClose} className="px-4 py-2 text-gray-600 bg-gray-200 rounded">Cancel</button>
                <button type="submit" className="px-4 py-2 text-white bg-blue-600 rounded">Save Changes</button>
            </div>
        </form>
    );
};

const AdminDashboard = () => {
    const { data: stats } = useQuery({
        queryKey: ['admin-stats'],
        queryFn: async () => (await api.get('/ratings/dashboard')).data
    });
    const { logout } = useAuth();

    const [activeTab, setActiveTab] = useState<'users' | 'stores'>('users');
    const [isUserModalOpen, setIsUserModalOpen] = useState(false);
    const [isStoreModalOpen, setIsStoreModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<any>(null);
    const [editingStore, setEditingStore] = useState<any>(null);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <header className="bg-white shadow">
                <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
                    <button onClick={logout} className="text-red-600 hover:text-red-800 font-medium">Logout</button>
                </div>
            </header>

            <main className="flex-1 max-w-7xl w-full mx-auto py-6 sm:px-6 lg:px-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <StatsCard title="Total Users" value={stats?.totalUsers || 0} />
                    <StatsCard title="Total Stores" value={stats?.totalStores || 0} />
                    <StatsCard title="Total Ratings" value={stats?.totalRatings || 0} />
                </div>

                <div className="flex justify-between items-center border-b border-gray-200">
                    <div className="flex space-x-4">
                        <button onClick={() => setActiveTab('users')} className={`py-2 px-4 font-medium border-b-2 ${activeTab === 'users' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500'}`}>Users</button>
                        <button onClick={() => setActiveTab('stores')} className={`py-2 px-4 font-medium border-b-2 ${activeTab === 'stores' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500'}`}>Stores</button>
                    </div>
                    <div>
                        {activeTab === 'users' ? (
                            <button onClick={() => setIsUserModalOpen(true)} className="flex items-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded hover:bg-indigo-700"><Plus size={16} className="mr-2" /> Add User</button>
                        ) : (
                            <button onClick={() => setIsStoreModalOpen(true)} className="flex items-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded hover:bg-indigo-700"><Plus size={16} className="mr-2" /> Add Store</button>
                        )}
                    </div>
                </div>

                <div>
                    {activeTab === 'users' ? (
                        <UserTable onEdit={(user) => setEditingUser(user)} />
                    ) : (
                        <StoreTable onEdit={(store) => setEditingStore(store)} />
                    )}
                </div>

                {(isUserModalOpen || isStoreModalOpen || editingUser || editingStore) && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
                        <div className="bg-white rounded-lg p-6 max-w-md w-full">
                            {isUserModalOpen && <CreateUserForm onClose={() => setIsUserModalOpen(false)} />}
                            {isStoreModalOpen && <CreateStoreForm onClose={() => setIsStoreModalOpen(false)} />}
                            {editingUser && <EditUserForm user={editingUser} onClose={() => setEditingUser(null)} />}
                            {editingStore && <EditStoreForm store={editingStore} onClose={() => setEditingStore(null)} />}
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default AdminDashboard;
