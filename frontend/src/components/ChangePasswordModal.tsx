import React from 'react';
import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import api from '../lib/api';
import { X } from 'lucide-react';

interface ChangePasswordModalProps {
    onClose: () => void;
}

const ChangePasswordModal = ({ onClose }: ChangePasswordModalProps) => {
    const { register, handleSubmit, formState: { errors }, watch } = useForm();
    const passwordPattern = /^(?=.*[A-Z])(?=.*[!@#$&*])(?=.*[0-9a-z]).{8,16}$/;

    const mutation = useMutation({
        mutationFn: async (data: any) => api.put('/users/password', { password: data.password }),
        onSuccess: () => {
            alert('Password updated successfully');
            onClose();
        },
        onError: (err: any) => alert(err.response?.data?.message || 'Failed to update password')
    });

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg p-6 max-w-sm w-full">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold">Change Password</h3>
                    <button onClick={onClose}><X size={20} /></button>
                </div>

                <form onSubmit={handleSubmit((data) => mutation.mutate(data))} className="space-y-4">
                    <div>
                        <input
                            {...register('password', { required: true, pattern: passwordPattern })}
                            placeholder="New Password"
                            type="password"
                            className="w-full p-2 border rounded"
                        />
                        {errors.password && <span className="text-red-500 text-xs block mt-1">8-16 chars, 1 uppercase, 1 special char</span>}
                    </div>

                    <div>
                        <input
                            {...register('confirmPassword', {
                                required: true,
                                validate: (val: string) => {
                                    if (watch('password') != val) {
                                        return "Your passwords do no match";
                                    }
                                },
                            })}
                            placeholder="Confirm New Password"
                            type="password"
                            className="w-full p-2 border rounded"
                        />
                        {errors.confirmPassword && <span className="text-red-500 text-xs block mt-1">Passwords do not match</span>}
                    </div>

                    <button
                        type="submit"
                        disabled={mutation.isPending}
                        className="w-full py-2 bg-indigo-600 text-white rounded font-bold disabled:bg-gray-300"
                    >
                        {mutation.isPending ? 'Updating...' : 'Update Password'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ChangePasswordModal;
