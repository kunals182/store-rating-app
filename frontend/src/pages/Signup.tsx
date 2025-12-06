import React from 'react';
import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { useNavigate, Link } from 'react-router-dom';
import api from '../lib/api';

const Signup = () => {
    const { register, handleSubmit, formState: { errors }, watch } = useForm();
    const navigate = useNavigate();

    const mutation = useMutation({
        mutationFn: async (data: any) => {
            const res = await api.post('/auth/signup', data);
            return res.data;
        },
        onSuccess: () => {
            alert('Signup successful! Please login.');
            navigate('/login');
        },
        onError: (error: any) => {
            alert(error.response?.data?.message || 'Signup failed');
        }
    });

    const onSubmit = (data: any) => {
        mutation.mutate(data);
    };

    // Password validation regex
    // "Password: 8-16 characters, must include at least one uppercase letter and one special character."
    const passwordPattern = /^(?=.*[A-Z])(?=.*[!@#$&*])(?=.*[0-9a-z]).{8,16}$/;

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="w-full max-w-md p-8 space-y-6 bg-white rounded shadow-md">
                <h2 className="text-2xl font-bold text-center text-gray-900">Sign Up</h2>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Name</label>
                        <input
                            {...register('name', {
                                required: 'Name is required',
                                minLength: { value: 5, message: 'Min 5 characters' },
                                maxLength: { value: 60, message: 'Max 60 characters' }
                            })}
                            className="w-full px-3 py-2 mt-1 border rounded-md"
                        />
                        {errors.name && <p className="text-xs text-red-500">{String(errors.name.message)}</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <input
                            type="email"
                            {...register('email', { required: 'Email is required' })}
                            className="w-full px-3 py-2 mt-1 border rounded-md"
                        />
                        {errors.email && <p className="text-xs text-red-500">{String(errors.email.message)}</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Address</label>
                        <textarea
                            {...register('address', {
                                required: 'Address is required',
                                maxLength: { value: 400, message: 'Max 400 characters' }
                            })}
                            className="w-full px-3 py-2 mt-1 border rounded-md"
                        />
                        {errors.address && <p className="text-xs text-red-500">{String(errors.address.message)}</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Password</label>
                        <input
                            type="password"
                            {...register('password', {
                                required: 'Password is required',
                                pattern: {
                                    value: passwordPattern,
                                    message: "8-16 chars, 1 Uppercase, 1 Special Char"
                                }
                            })}
                            className="w-full px-3 py-2 mt-1 border rounded-md"
                        />
                        {errors.password && <p className="text-xs text-red-500">{String(errors.password.message)}</p>}
                    </div>
                    <button
                        type="submit"
                        disabled={mutation.isPending}
                        className="w-full px-4 py-2 font-bold text-white bg-green-600 rounded hover:bg-green-700 disabled:opacity-50"
                    >
                        {mutation.isPending ? 'Signing up...' : 'Sign Up'}
                    </button>
                </form>
                <div className="text-sm text-center">
                    Already have an account? <Link to="/login" className="text-indigo-600 hover:underline">Login</Link>
                </div>
            </div>
        </div>
    );
};

export default Signup;
