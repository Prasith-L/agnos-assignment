import React from 'react';
import { UserData } from '@/types/user';

export function LiveIntakePreview({ users }: { users: UserData[] }) {
    const liveUsers = users.filter(u => u.isLive);
    if (liveUsers.length === 0) return null;

    return (
        <div className="mt-10 md:mt-12 space-y-6 md:space-y-8">
            <div className="flex items-center gap-3 md:gap-4">
                <h3 className="text-lg md:text-xl font-bold text-gray-800">Live Intake Preview</h3>
                <div className="h-px flex-1 bg-gray-200"></div>
                <span className="hidden sm:inline-block text-[10px] md:text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100 uppercase tracking-tighter">
                    Real-time Data
                </span>
            </div>

            <div className="max-w-7xl space-y-8 md:space-y-12">
                {liveUsers.map((user) => (
                    <div key={user.id} className="bg-white rounded-sm shadow-[0_10px_30px_rgba(0,0,0,0.05)] border-t-4 md:border-t-[6px] border-t-blue-600 border-x border-b border-gray-200 p-5 md:p-8 relative overflow-hidden animate-in zoom-in-95 duration-300">

                        {/* Form Header */}
                        <div className="flex justify-between items-start border-b-2 border-gray-900 pb-3 md:pb-4 mb-4 md:mb-6">
                            <div>
                                <h4 className="text-lg md:text-xl font-black text-gray-900 uppercase tracking-tighter">Patient Intake Form</h4>
                                <p className="text-[9px] md:text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-0.5">Real-time Digital Record</p>
                            </div>
                            <div className="text-right">
                                <p className="text-[8px] md:text-[10px] font-bold text-gray-400 uppercase">Document ID</p>
                                <p className="text-[10px] md:text-xs font-mono font-bold text-gray-900">{(user.sessionId || '').slice(0, 8).toUpperCase()}</p>
                            </div>
                        </div>

                        {/* Form Body - Personal Section */}
                        <div className="space-y-5 md:space-y-6">
                            <section>
                                <h5 className="text-[9px] md:text-[10px] font-black text-blue-600 uppercase tracking-widest mb-2 md:mb-3 flex items-center gap-2">
                                    <span className="h-1.5 w-1.5 rounded-full bg-blue-600"></span>
                                    Personal Info
                                </h5>
                                <div className="grid grid-cols-2 gap-x-4 md:gap-x-8 gap-y-3 md:gap-y-4">
                                    <div className="border-b border-gray-100 pb-1">
                                        <p className="text-[8px] md:text-[9px] font-bold text-gray-500 uppercase tracking-tighter">First Name</p>
                                        <p className="text-xs md:text-sm font-bold text-gray-900 min-h-[18px] md:min-h-[20px]">{user.firstName || '—'}</p>
                                    </div>
                                    <div className="border-b border-gray-100 pb-1">
                                        <p className="text-[8px] md:text-[9px] font-bold text-gray-500 uppercase tracking-tighter">Middle Name</p>
                                        <p className="text-xs md:text-sm font-bold text-gray-900 min-h-[18px] md:min-h-[20px]">{user.middleName || '—'}</p>
                                    </div>
                                    <div className="border-b border-gray-100 pb-1">
                                        <p className="text-[8px] md:text-[9px] font-bold text-gray-500 uppercase tracking-tighter">Last Name</p>
                                        <p className="text-xs md:text-sm font-bold text-gray-900 min-h-[18px] md:min-h-[20px]">{user.lastName || '—'}</p>
                                    </div>
                                    <div className="border-b border-gray-100 pb-1">
                                        <p className="text-[8px] md:text-[9px] font-bold text-gray-500 uppercase tracking-tighter">Gender</p>
                                        <p className="text-xs md:text-sm font-bold text-gray-900 capitalize min-h-[18px] md:min-h-[20px]">{user.gender !== 'other' ? user.gender : '—'}</p>
                                    </div>
                                    <div className="border-b border-gray-100 pb-1">
                                        <p className="text-[8px] md:text-[9px] font-bold text-gray-500 uppercase tracking-tighter">Date of Birth</p>
                                        <p className="text-xs md:text-sm font-bold text-gray-900 min-h-[18px] md:min-h-[20px]">{user.birthday || '—'}</p>
                                    </div>
                                </div>
                            </section>

                            {/* Contact Section */}
                            <section>
                                <h5 className="text-[9px] md:text-[10px] font-black text-blue-600 uppercase tracking-widest mb-2 md:mb-3 flex items-center gap-2">
                                    <span className="h-1.5 w-1.5 rounded-full bg-blue-600"></span>
                                    Contact & Details
                                </h5>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 md:gap-x-8 gap-y-3 md:gap-y-4">
                                    <div className="border-b border-gray-100 pb-1">
                                        <p className="text-[8px] md:text-[9px] font-bold text-gray-500 uppercase tracking-tighter">Phone Number</p>
                                        <p className="text-xs md:text-sm font-bold text-gray-900 min-h-[18px] md:min-h-[20px]">{user.phoneNumber || '—'}</p>
                                    </div>
                                    <div className="border-b border-gray-100 pb-1">
                                        <p className="text-[8px] md:text-[9px] font-bold text-gray-500 uppercase tracking-tighter">Email Address</p>
                                        <p className="text-xs md:text-sm font-bold text-blue-600 min-h-[18px] md:min-h-[20px] truncate max-w-[200px]">{user.email || '—'}</p>
                                    </div>
                                    <div className="border-b border-gray-100 pb-1">
                                        <p className="text-[8px] md:text-[9px] font-bold text-gray-500 uppercase tracking-tighter">Main Address</p>
                                        <p className="text-xs md:text-sm font-bold text-gray-900 min-h-[18px] md:min-h-[20px] truncate max-w-[200px]">{user.address || '—'}</p>
                                    </div>
                                    <div className="border-b border-gray-100 pb-1">
                                        <p className="text-[8px] md:text-[9px] font-bold text-gray-500 uppercase tracking-tighter">Nationality</p>
                                        <p className="text-xs md:text-sm font-bold text-gray-900 min-h-[18px] md:min-h-[20px]">{user.nationality || '—'}</p>
                                    </div>
                                    <div className="border-b border-gray-100 pb-1">
                                        <p className="text-[8px] md:text-[9px] font-bold text-gray-500 uppercase tracking-tighter">Language</p>
                                        <p className="text-xs md:text-sm font-bold text-gray-900 min-h-[18px] md:min-h-[20px]">{user.preferredLanguage || '—'}</p>
                                    </div>
                                    <div className="border-b border-gray-100 pb-1">
                                        <p className="text-[8px] md:text-[9px] font-bold text-gray-500 uppercase tracking-tighter">Religion</p>
                                        <p className="text-xs md:text-sm font-bold text-gray-900 min-h-[18px] md:min-h-[20px]">{user.religion || '—'}</p>
                                    </div>
                                </div>
                            </section>

                            {/* Emergency Section */}
                            <section>
                                <h5 className="text-[9px] md:text-[10px] font-black text-red-600 uppercase tracking-widest mb-2 md:mb-3 flex items-center gap-2">
                                    <span className="h-1.5 w-1.5 rounded-full bg-red-600"></span>
                                    Emergency Contact
                                </h5>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 md:gap-x-8 gap-y-3 md:gap-y-4">
                                    <div className="border-b border-gray-100 pb-1">
                                        <p className="text-[8px] md:text-[9px] font-bold text-red-400 uppercase tracking-tighter">Contact Name</p>
                                        <p className="text-xs md:text-sm font-bold text-gray-900 min-h-[18px] md:min-h-[20px]">{user.emergencyContactName || '—'}</p>
                                    </div>
                                    <div className="border-b border-gray-100 pb-1">
                                        <p className="text-[8px] md:text-[9px] font-bold text-red-400 uppercase tracking-tighter">Relationship</p>
                                        <p className="text-xs md:text-sm font-bold text-gray-900 min-h-[18px] md:min-h-[20px]">{user.emergencyContactRelationship || '—'}</p>
                                    </div>
                                </div>
                            </section>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
