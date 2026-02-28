import PusherServer from 'pusher';
import PusherClient from 'pusher-js';

const appId = process.env.PUSHER_APP_ID;
const key = process.env.NEXT_PUBLIC_PUSHER_KEY;
const secret = process.env.PUSHER_SECRET;
const cluster = process.env.NEXT_PUBLIC_PUSHER_CLUSTER;

if (!key || !cluster) {
    throw new Error('Missing Pusher environment variables');
}

// Server-side Pusher (for triggering events)
export const pusherServer =
    typeof window === 'undefined' && appId && secret
        ? new PusherServer({
            appId: appId,
            key: key,
            secret: secret,
            cluster: cluster,
            useTLS: true,
        })
        : null;

// Client-side Pusher (for listening to events)
export const pusherClient = new PusherClient(key,
    {
        cluster: cluster,
        authEndpoint: '/api/pusher/auth',
        forceTLS: true,
    });

export const PUSHER_EVENT = 'new-user-submission';
export const PUSHER_CHANNEL = 'presence-channel';
export const PUSHER_LIVE_EVENT = 'live-tracking';

