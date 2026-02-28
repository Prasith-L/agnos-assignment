import { NextResponse } from 'next/server';
import { pusherServer } from '@/lib/pusher';
import { cookies } from 'next/headers';

export async function POST(req: Request) {
    const body = await req.text();
    const params = new URLSearchParams(body);
    const socketId = params.get('socket_id')!;
    const channelName = params.get('channel_name')!;

    if (!pusherServer) {
        return NextResponse.json({ error: 'Pusher is not initialized' }, { status: 500 });
    }

    // Read the sessionId from cookies (set by RegistrationForm)
    const cookieStore = await cookies();
    const sessionId = cookieStore.get('sessionId')?.value;

    const referer = req.headers.get('referer') || '';
    const isAdmin = referer.includes('/admin');

    // Assign role based on page
    let role: 'user' | 'staff' = 'staff';
    let userId = '';

    if (isAdmin) {
        role = 'staff';
        // Unique ID for each staff tab to avoid collisions, but distinct from users
        userId = `staff-${socketId.split('.')[0]}`;
    } else {
        role = 'user';
        userId = sessionId || `anon-${Math.random().toString(36).substring(2, 9)}`;
    }

    console.log(`Pusher Auth: Channel=${channelName}, Role=${role}, UserID=${userId}`);

    const authResponse = pusherServer.authorizeChannel(socketId, channelName, {
        user_id: userId,
        user_info: {
            id: userId,
            role: role,
            name: role === 'user' ? 'Anonymous User' : 'Admin Staff',
            joinedAt: Date.now()
        },
    });

    return NextResponse.json(authResponse);
}