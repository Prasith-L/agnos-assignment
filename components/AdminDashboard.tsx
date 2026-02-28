'use client';

import React, { useEffect, useState } from 'react';
import { UserData } from '@/types/user';
import { pusherClient, PUSHER_CHANNEL, PUSHER_EVENT, PUSHER_LIVE_EVENT } from '@/lib/pusher';
import { PresenceChannel } from 'pusher-js';
import { LiveIntakePreview } from './admin/LiveIntakePreview';
import { SubmissionsTable } from './admin/SubmissionsTable';

export default function AdminDashboard() {
    const [users, setUsers] = useState<UserData[]>([]);
    const [activeUserCount, setActiveUserCount] = useState(0);

    useEffect(() => {
        const channel = pusherClient.subscribe(PUSHER_CHANNEL) as PresenceChannel;

        const updateMemberCount = () => {
            let count = 0;
            channel.members.each((member: any) => {
                if (member.info?.role === 'user') {
                    count++;
                }
            });
            setActiveUserCount(count);
        };

        channel.bind('pusher:subscription_succeeded', updateMemberCount);
        channel.bind('pusher:member_added', updateMemberCount);

        // Listen for Final Submissions
        channel.bind(PUSHER_EVENT, (data: UserData) => {
            console.log('Received final user:', data);
            setUsers(prev => {
                const filtered = prev.filter(u => u.sessionId !== data.sessionId && u.id !== data.id);
                return [{ ...data, isLive: false }, ...filtered];
            });
        });

        // Listen for Live Tracking
        channel.bind(PUSHER_LIVE_EVENT, (data: UserData) => {
            console.log('Received live tracking:', data);
            setUsers(prev => {
                const index = prev.findIndex(u => u.sessionId === data.sessionId);
                if (index !== -1) {
                    const newUsers = [...prev];
                    newUsers[index] = { ...data, isLive: true };
                    return newUsers;
                }
                return [{ ...data, isLive: true }, ...prev];
            });
        });

        // Listen for User Disconnecting (Closing Tab)
        channel.bind('pusher:member_removed', (member: any) => {
            updateMemberCount();
            console.log('User left, clearing live session:', member.id);
            setUsers(prev => prev.filter(u => !(u.isLive && u.sessionId === member.id)));
        });

        return () => {
            pusherClient.unsubscribe(PUSHER_CHANNEL);
        };
    }, []);

    return (
        <div className="min-h-screen bg-gray-50/50 p-3 md:p-8 space-y-6 md:space-y-8 text-gray-900">
            {/* Dashboard Header */}
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div className="space-y-1">
                    <div className="flex items-center gap-2 text-blue-600 font-bold tracking-wider uppercase text-[10px] md:text-xs">
                        <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse"></span>
                        Management Console
                    </div>
                    <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">
                        Real-time <span className="text-blue-600">Reviewer</span>
                    </h2>
                </div>

                <div className="grid grid-cols-2 lg:flex gap-3 md:gap-4">
                    {/* Stats Card 1 */}
                    <div className="bg-white px-4 md:px-6 py-3 md:py-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:min-w-[140px]">
                        <span className="text-[10px] md:text-xs font-semibold text-gray-400 uppercase">Active Now</span>
                        <div className="flex items-baseline gap-1 md:gap-2">
                            <span className="text-2xl md:text-3xl font-black text-gray-900">{activeUserCount}</span>
                            <span className="text-xs md:text-sm font-medium text-green-500">Users</span>
                        </div>
                    </div>
                    {/* Stats Card 2 */}
                    <div className="bg-white px-4 md:px-6 py-3 md:py-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:min-w-[140px]">
                        <span className="text-[10px] md:text-xs font-semibold text-gray-400 uppercase">Submissions</span>
                        <div className="flex items-baseline gap-1 md:gap-2">
                            <span className="text-2xl md:text-3xl font-black text-gray-900">{users.filter(u => !u.isLive).length}</span>
                            <span className="text-xs md:text-sm font-medium text-blue-500">Records</span>
                        </div>
                    </div>
                </div>
            </div>

            <LiveIntakePreview users={users} />
            <SubmissionsTable users={users} />
        </div>
    );
}
