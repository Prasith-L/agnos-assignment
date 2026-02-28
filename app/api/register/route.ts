import { NextResponse } from 'next/server';
import { pusherServer, PUSHER_CHANNEL, PUSHER_EVENT } from '@/lib/pusher';
import { UserData } from '@/types/user';
import { v4 as uuidv4 } from 'uuid';

export async function POST(req: Request) {
    try {
        const body = await req.json();

        const newUser: UserData = {
            ...body,
            id: uuidv4(),
            timestamp: Date.now(),
            status: 'pending'
        };

        if (!pusherServer) {
            return NextResponse.json({ error: 'Pusher is not initialized' }, { status: 500 });
        }

        // Trigger Pusher event
        await pusherServer.trigger(PUSHER_CHANNEL, PUSHER_EVENT, newUser);

        return NextResponse.json({ success: true, user: newUser });
    } catch (error) {
        console.error('Pusher error:', error);
        return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
    }
}
