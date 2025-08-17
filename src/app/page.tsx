'use client';
import { useState, useEffect } from 'react';
import { initializeSdk } from '../lib/frameSdk';
import ShoutoutForm from '../components/ShoutoutForm';
import PaymentSuccess from '../components/PaymentSuccess';
import WeeklyShoutouts from '../components/WeeklyShoutouts';
import { CastPayload } from '../farcaster/miniapp-sdk';

// ✅ Farcaster Miniapp Metadata (put this in src/app/head.tsx)

export default function Home() {
  const [screen, setScreen] = useState<'form' | 'success' | 'weekly' | 'confirmation'>('form');
  const [hasAddedFrame, setHasAddedFrame] = useState(false);

  type FrameSdk ={
    actions: {
      addFrame: () => Promise<{ added: boolean; notificationDetails: string }>;
      postCast: (payload: CastPayload) => Promise<{ success: boolean; castHash: string }>;
    };
  }

  const [frame, setFrame] = useState<FrameSdk | null>(null);


  // ✅ Load state from localStorage so the "Add to Farcaster" button doesn't keep showing
  useEffect(() => {
    const saved = localStorage.getItem('hasAddedFrame');
    if (saved === 'true') {
      setHasAddedFrame(true);
    }

    // Initialize SDK and set frame
    const init = async () => {
      const sdk = await initializeSdk();
      // If initializeSdk returns a Promise, await it
      setFrame(sdk);
    };
    init();
  }, []);

  const handleAddFrame = async () => {
    if (!frame) return;
    const res = await frame.actions.addFrame();
    if (res.added) {
      console.log('Miniapp added!', res.notificationDetails);
      setHasAddedFrame(true);
      localStorage.setItem('hasAddedFrame', 'true');
    }
  };

  const handleShoutoutSubmit = async (message: string) => {
    // ✅ Post to Farcaster
    try {
      if (!frame) return;
      const castRes = await frame.actions.postCast({
        text: message,
        embeds: [],
      });
      console.log('Shoutout posted to Farcaster:', castRes);
      setScreen('success');
    } catch (err) {
      console.error('Error posting to Farcaster:', err);
    }
  };
  
  return (
    <div className="min-h-screen bg-white p-4">
      {screen === 'form' && <ShoutoutForm onNext={() => setScreen('success')} />}
      {screen === 'success' && <PaymentSuccess onNext={() => setScreen('weekly')} />}
      {screen === 'weekly' && <WeeklyShoutouts shoutouts={[]} />}

      {/* ✅ Only show this on the form screen and if not already added */}
      {screen === 'form' && !hasAddedFrame && (
        <button
          onClick={handleAddFrame}
          className="mt-4 p-2 bg-purple-600 text-white rounded-lg"
        >
          Add to Farcaster
        </button>
      )}
    </div>
  );
}