import { NextResponse } from 'next/server';
import { pusherServer, PUSHER_CHANNEL, PUSHER_LIVE_EVENT } from '@/lib/pusher';

export async function POST(req: Request) {
    try {
        const body = await req.json();

        if (!pusherServer) {
            return NextResponse.json({ error: 'Pusher is not initialized' }, { status: 500 });
        }

        await pusherServer.trigger(PUSHER_CHANNEL, PUSHER_LIVE_EVENT, {
            ...body,
            id: body.id || body.sessionId, // Ensure there is an ID for React keys
            timestamp: Date.now(),
            isLive: true
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Tracking error:', error);
        return NextResponse.json({ success: false }, { status: 500 });
    }
}
