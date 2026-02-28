import React from 'react';
import { UserData } from '@/types/user';

export function SubmissionsTable({ users }: { users: UserData[] }) {
    return (
        <div className="max-w-7xl mx-auto mt-10 md:mt-12">
            <div className="bg-white rounded-2xl md:rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
                <div className="px-5 md:px-8 py-4 md:py-6 border-b border-gray-50 flex flex-col sm:flex-row sm:items-center justify-between bg-white gap-2">
                    <h3 className="text-lg md:text-xl font-bold text-gray-800">Recent Activity</h3>
                    <div className="flex items-center gap-2 text-[10px] md:text-sm text-gray-500">
                        <span className="h-2 w-2 rounded-full bg-gray-300"></span>
                        Auto-refresh enabled
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[600px]">
                        <thead>
                            <tr className="bg-gray-50/50">
                                <th className="px-4 md:px-8 py-3 md:py-4 text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-widest">Status / Time</th>
                                <th className="px-4 md:px-8 py-3 md:py-4 text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-widest">Full Name</th>
                                <th className="px-4 md:px-8 py-3 md:py-4 text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-widest">Contact</th>
                                <th className="px-4 md:px-8 py-3 md:py-4 text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-widest text-right">Details</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {users.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="px-8 py-16 md:py-20 text-center">
                                        <div className="flex flex-col items-center gap-3">
                                            <div className="h-10 w-10 md:h-12 md:w-12 rounded-full bg-gray-50 flex items-center justify-center">
                                                <span className="animate-spin h-4 w-4 md:h-5 md:w-5 border-2 border-gray-200 border-t-blue-500 rounded-full"></span>
                                            </div>
                                            <p className="text-xs md:text-sm text-gray-400 font-medium italic">Waiting for incoming traffic...</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                users.map((user) => (
                                    <tr key={user.id} className="group hover:bg-blue-50/30 transition-all duration-200 animate-in fade-in slide-in-from-bottom-2">
                                        <td className="px-4 md:px-8 py-4 md:py-6">
                                            {user.isLive ? (
                                                <div className="flex flex-col gap-1">
                                                    <span className="inline-flex items-center gap-1.2 md:gap-1.5 px-2 md:px-3 py-0.5 md:py-1 rounded-full bg-blue-100 text-blue-700 text-[9px] md:text-[10px] font-black uppercase tracking-tighter w-fit text-nowrap">
                                                        <span className="relative flex h-1.5 w-1.5">
                                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                                            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-blue-600"></span>
                                                        </span>
                                                        Typing
                                                    </span>
                                                    <span className="text-[9px] md:text-[10px] text-gray-500 font-medium px-1">Live</span>
                                                </div>
                                            ) : (
                                                <div className="flex flex-col gap-1">
                                                    <span className="inline-flex items-center gap-1.5 px-2 md:px-3 py-0.5 md:py-1 rounded-full bg-green-100 text-green-700 text-[9px] md:text-[10px] font-black uppercase tracking-tighter w-fit text-nowrap">
                                                        Submitted
                                                    </span>
                                                    <span className="text-[9px] md:text-[10px] text-gray-500 font-bold px-1 uppercase tracking-tighter">
                                                        {new Date(user.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                    </span>
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-4 md:px-8 py-4 md:py-6">
                                            <div className="flex flex-col">
                                                <span className="text-sm md:text-base font-bold text-gray-900 group-hover:text-blue-700 transition-colors tracking-tight">
                                                    {user.firstName || '—'} {user.middleName ? `${user.middleName} ` : ''}{user.lastName || ''}
                                                </span>
                                                <span className="text-[10px] md:text-xs text-gray-500 font-semibold capitalize truncate max-w-[100px] md:max-w-none">{(user.gender !== 'other' ? user.gender : null) || 'N/A'}</span>
                                            </div>
                                        </td>
                                        <td className="px-4 md:px-8 py-4 md:py-6">
                                            <div className="flex flex-col">
                                                <span className="text-xs md:text-sm font-semibold text-gray-700">{user.phoneNumber || '—'}</span>
                                                <span className="text-[10px] md:text-xs text-blue-600 font-medium truncate max-w-[100px] md:max-w-[150px]">{user.email || ''}</span>
                                                <span className="text-[10px] md:text-xs text-gray-600 font-medium truncate max-w-[100px] md:max-w-[150px]">{user.address || '—'}</span>
                                            </div>
                                        </td>
                                        <td className="px-4 md:px-8 py-4 md:py-6 text-right">
                                            <div className="flex flex-col items-end text-nowrap">
                                                <span className="text-[10px] md:text-xs font-bold text-gray-900">{user.nationality || '—'}</span>
                                                <span className="text-[9px] md:text-[10px] font-bold text-gray-500 uppercase tracking-widest">{user.preferredLanguage || '—'}</span>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
