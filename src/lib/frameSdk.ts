import { CastPayload } from '../farcaster/miniapp-sdk';

export type FrameSdk = {
  actions: {
    addFrame: () => Promise<{ added: boolean; notificationDetails: string }>;
    postCast: (payload: CastPayload) => Promise<{ success: boolean; castHash: string }>;
  };
};

export async function initializeSdk(): Promise<FrameSdk> {
  return {
    actions: {
      addFrame: async () => {
        // mock for now
        return { added: true, notificationDetails: 'Frame successfully added!' };
      },
      postCast: async (payload: CastPayload) => {
        // mock for now
        console.log('Posting cast to Farcaster:', payload);
        return { success: true, castHash: '0x123456' };
      },
    },
  };
}

