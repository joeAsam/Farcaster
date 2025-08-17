'use client';
export default function SuccessScreen() {
  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-lg text-center">
      <h2 className="text-2xl font-bold text-green-600 mb-4">🎉 Shoutout Sent!</h2>
      <p className="text-gray-700 mb-6">
        Your message has been posted to Farcaster and payment is confirmed.
      </p>
      <a
        href="https://warpcast.com/frames"
        target="_blank"
        className="px-4 py-2 bg-purple-500 text-white rounded"
      >
        View on Farcaster
      </a>
    </div>
  );
}
