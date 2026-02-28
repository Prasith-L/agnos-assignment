'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { UserData, Gender } from '@/types/user';
import { v4 as uuidv4 } from 'uuid';
import { PUSHER_CHANNEL, pusherClient } from '@/lib/pusher';
import { UserInfo } from '@/types/user';
import { PresenceChannel } from 'pusher-js';
import { FormInput } from './ui/form-input';
import { FormSelect } from './ui/form-select';
import { FormTextarea } from './ui/form-textarea';

export default function RegistrationForm() {
    const router = useRouter();
    // Use sessionStorage to keep the same ID for the same tab/session, preventing zombies on refresh
    const [sessionId] = useState(() => {
        if (typeof window !== 'undefined') {
            const saved = sessionStorage.getItem('registration_session_id');
            if (saved) return saved;
            const newId = uuidv4();
            sessionStorage.setItem('registration_session_id', newId);
            return newId;
        }
        return uuidv4();
    });

    // Set sessionId cookie for Pusher presence auth
    useEffect(() => {
        document.cookie = `sessionId=${sessionId}; path=/; max-age=3600; SameSite=Lax`;
    }, [sessionId]);

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        middleName: '',
        birthday: '',
        phoneNumber: '',
        email: '',
        gender: '' as Gender,
        address: '',
        preferredLanguage: '',
        nationality: '',
        religion: '',
        emergencyContactName: '',
        emergencyContactRelationship: '',
    });

    const [errors, setErrors] = useState<Partial<Record<keyof typeof formData, string>>>({});

    const [isSuccess, setIsSuccess] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState('');
    const [isBusy, setIsBusy] = useState(false);

    // Live tracking Effect
    useEffect(() => {

        // Only track if there is some data
        const hasData = Object.values(formData).some(val => val !== '' && val !== 'other');
        if (!hasData) return;

        const timeoutId = setTimeout(async () => {
            try {
                await fetch('/api/track', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ ...formData, sessionId }),
                });
            } catch (err) {
                console.error('Failed to send live track', err);
            }
        }, 1000); // 1 second debounce

        return () => clearTimeout(timeoutId);
    }, [formData, sessionId]);

    useEffect(() => {
        const channel = pusherClient.subscribe(PUSHER_CHANNEL) as PresenceChannel;

        const checkMyQueuePosition = () => {
            const usersInQueue: { id: string, joinedAt: number }[] = [];

            // 1. Collect all "user" members currently in channel
            channel.members.each((member: { id: string, info: UserInfo }) => {
                if (member.info.role === 'user') {
                    usersInQueue.push({
                        id: member.id,
                        joinedAt: member.info.joinedAt || 0
                    });
                }
            });

            // 2. Sort by joinedAt timestamp (ascending)
            usersInQueue.sort((a, b) => a.joinedAt - b.joinedAt);

            // 3. Find our position (channel.members.me gives our own member object)
            const myMemberId = channel.members.me.id;
            const myPosition = usersInQueue.findIndex(u => u.id === myMemberId);

            if (myPosition === 0) {
                // We are the first in line!
                setIsBusy(false);
                setMessage('');
            } else if (myPosition > 0) {
                // We are waiting
                setIsBusy(true);
                const pos = myPosition + 1;
                setMessage(`Someone is filling the form. You are #${pos} in queue.`);
            }
        };

        channel.bind('pusher:subscription_succeeded', (members: any) => {
            checkMyQueuePosition();
        });

        channel.bind('pusher:member_added', () => {
            checkMyQueuePosition();
        });

        channel.bind('pusher:member_removed', () => {
            checkMyQueuePosition();
        });

        return () => {
            pusherClient.unsubscribe(PUSHER_CHANNEL);
        };
    }, [sessionId]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user types
        if (errors[name as keyof typeof formData]) {
            setErrors(prev => ({ ...prev, [name]: undefined }));
        }
    };

    const validateForm = () => {
        const newErrors: Partial<Record<keyof typeof formData, string>> = {};

        if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
        if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
        if (!formData.birthday) newErrors.birthday = 'Birthday is required';

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = 'Invalid email format';
        }

        // Phone validation (Thai format 08x-xxx-xxxx or simple 10 digits)
        const phoneRegex = /^0[0-9]{8,9}$/;
        const cleanPhone = formData.phoneNumber.replace(/-/g, '');
        if (!formData.phoneNumber) {
            newErrors.phoneNumber = 'Phone number is required';
        } else if (!phoneRegex.test(cleanPhone)) {
            newErrors.phoneNumber = 'Invalid phone number (e.g. 0812345678)';
        }

        if (!formData.gender) newErrors.gender = 'Please select a gender';
        if (!formData.address.trim()) newErrors.address = 'Address is required';
        if (formData.address.trim() && formData.address.trim().length < 10) {
            newErrors.address = 'Please provide a more detailed address';
        }

        if (!formData.preferredLanguage.trim()) newErrors.preferredLanguage = 'Preferred language is required';
        if (!formData.nationality.trim()) newErrors.nationality = 'Nationality is required';
        if (!formData.religion.trim()) newErrors.religion = 'Religion is required';

        if (formData.emergencyContactName && !formData.emergencyContactRelationship) {
            newErrors.emergencyContactRelationship = 'Relationship is required if contact name is provided';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) {
            setMessage('Please complete all the required fields before submitting.');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        setIsSubmitting(true);
        setMessage('');

        try {
            const res = await fetch('/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...formData, sessionId }),
            });

            if (res.ok) {
                setIsSuccess(true);
                // Clear persistent sessionId so the NEXT registration gets a fresh ID
                sessionStorage.removeItem('registration_session_id');

                // Explicitly unsubscribe from the channel to clear presence immediately
                pusherClient.unsubscribe(PUSHER_CHANNEL);

                // Redirect to success page after a short delay to show the overlay
                setTimeout(() => {
                    router.push('/register/success');
                }, 2000);
            } else {
                setMessage('Failed to send registration.');
            }
        } catch (err) {
            setMessage('Error submitting form.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto text-gray-900">
            <div className="relative overflow-hidden bg-white/95 backdrop-blur-sm rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white/20 p-6 md:p-10 transition-all duration-500">
                {/* Status Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start mb-6 md:mb-8 gap-4">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-extrabold bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                            Patient Registration
                        </h2>
                        <p className="text-sm md:text-base text-gray-500 mt-1">Fill in the information below carefully.</p>
                    </div>
                    {isBusy && (
                        <div className="flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 bg-amber-50 border border-amber-100 rounded-full animate-bounce">
                            <span className="relative flex h-2 md:h-3 w-2 md:w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 md:h-3 w-2 md:w-3 bg-amber-500"></span>
                            </span>
                            <span className="text-xs md:text-sm font-semibold text-amber-700">In Queue</span>
                        </div>
                    )}
                </div>

                {/* Busy Overlay */}
                {isBusy && (
                    <div className="absolute inset-0 z-50 flex items-center justify-center p-6 md:p-8 bg-white/60 backdrop-blur-[2px] rounded-3xl transition-opacity animate-in fade-in duration-300">
                        <div className="max-w-sm w-full bg-white p-5 md:p-8 rounded-2xl shadow-xl border border-amber-100 text-center">
                            <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">Form in use</h3>
                            <p className="text-sm md:text-base text-gray-600 mb-4">{message || 'Someone is filling this form.'}</p>
                            <div className="flex items-center justify-center gap-2 text-amber-600 font-medium bg-amber-50 py-2 rounded-lg">
                                <span className="animate-spin h-3.5 md:h-4 w-3.5 md:w-4 border-2 border-amber-600 border-t-transparent rounded-full"></span>
                                <span className="text-sm md:text-base">Waiting for your turn...</span>
                            </div>
                        </div>
                    </div>
                )}

                <form onSubmit={handleSubmit} className={`space-y-4 md:space-y-6 ${isBusy ? 'blur-[1px] pointer-events-none opacity-70' : 'opacity-100'} transition-all duration-300`}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                        <FormInput label="First Name" disabled={isBusy} type="text" name="firstName" placeholder="e.g. John" value={formData.firstName} onChange={handleChange} error={errors.firstName} />
                        <FormInput label="Middle Name" disabled={isBusy} type="text" name="middleName" placeholder="Optional" value={formData.middleName} onChange={handleChange} error={errors.middleName} />
                        <FormInput label="Last Name" disabled={isBusy} type="text" name="lastName" placeholder="e.g. Smith" value={formData.lastName} onChange={handleChange} error={errors.lastName} />
                        <FormInput label="Date of Birth" disabled={isBusy} type="date" name="birthday" value={formData.birthday} onChange={handleChange} error={errors.birthday} className={!formData.birthday ? 'text-gray-400!' : 'text-gray-900'} />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                        <FormSelect label="Gender" disabled={isBusy} name="gender" value={formData.gender} onChange={handleChange} error={errors.gender} className={!formData.gender ? 'text-gray-400!' : 'text-gray-900'} options={[{ label: 'Male', value: 'male' }, { label: 'Female', value: 'female' }, { label: 'Other', value: 'other' }]} />
                        <FormInput label="Preferred Language" disabled={isBusy} type="text" name="preferredLanguage" placeholder="e.g. Thai, English" value={formData.preferredLanguage} onChange={handleChange} error={errors.preferredLanguage} />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                        <FormInput label="Phone Number" disabled={isBusy} type="tel" name="phoneNumber" placeholder="08x-xxx-xxxx" value={formData.phoneNumber} onChange={handleChange} error={errors.phoneNumber} />
                        <FormInput label="Email" disabled={isBusy} type="email" name="email" placeholder="e.g. john.smith@example.com" value={formData.email} onChange={handleChange} error={errors.email} />
                    </div>

                    <FormTextarea label="Full Address" disabled={isBusy} name="address" rows={3} placeholder="Enter your current living address..." value={formData.address} onChange={handleChange} error={errors.address} />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                        <FormInput label="Nationality" disabled={isBusy} type="text" name="nationality" placeholder="e.g. Thai" value={formData.nationality} onChange={handleChange} error={errors.nationality} />
                        <FormInput label="Religion" disabled={isBusy} type="text" name="religion" placeholder="e.g. Buddhism" value={formData.religion} onChange={handleChange} error={errors.religion} />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                        <FormInput label="Emergency Contact" disabled={isBusy} type="text" name="emergencyContactName" placeholder="e.g. John Doe (Optional)" value={formData.emergencyContactName} onChange={handleChange} error={errors.emergencyContactName} />
                        <FormInput label="Relationship" disabled={isBusy || formData.emergencyContactName === ''} required={formData.emergencyContactName !== ''} type="text" name="emergencyContactRelationship" placeholder={formData.emergencyContactName === '' ? "Optional" : "e.g. Father"} value={formData.emergencyContactRelationship} onChange={handleChange} error={errors.emergencyContactRelationship} />
                    </div>

                    {/* Submit Button */}
                    <button
                        onMouseUp={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        disabled={isSubmitting}
                        type="submit"
                        className="w-full py-4 px-6 mt-4 rounded-2xl shadow-lg shadow-blue-500/30 bg-linear-to-r from-blue-600 to-indigo-600 text-white font-bold text-lg hover:from-blue-700 hover:to-indigo-700 active:scale-[0.98] transition-all disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-2"
                    >
                        {isSubmitting ? (
                            <>
                                <span className="animate-spin h-5 w-5 border-3 border-white border-t-transparent rounded-full"></span>
                                Processing...
                            </>
                        ) : (
                            'Submit Registration'
                        )}
                    </button>

                    {/* Success/Error Message */}
                    {message && !isBusy && (
                        <div className={`mt-4 p-4 rounded-2xl text-center font-medium animate-in zoom-in-95 duration-200 ${message.includes('success') ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'}`}>
                            {message}
                        </div>
                    )}
                </form>
            </div>
            {/* Real-time Indicator (Bottom) */}
            <div className="mt-6 flex justify-center">
                <div className="flex items-center gap-2 text-xs text-gray-400 font-medium">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse"></span>
                    Encrypted Real-time Sync Active
                </div>
            </div>
            {/* Success Message Overlay */}
            {isSuccess && (
                <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm rounded-2xl sm:rounded-3xl animate-in fade-in duration-300">
                    <div className="bg-[#1a1a2e] border border-green-500/30 p-6 sm:p-8 rounded-2xl shadow-2xl text-center transform scale-110 animate-in zoom-in-95 duration-300 max-w-sm mx-4">
                        <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">Registration Successful!</h3>
                        <p className="text-sm sm:text-base text-gray-300 mb-6">
                            Registration sent successfully! This window will refresh in a few seconds.
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}
