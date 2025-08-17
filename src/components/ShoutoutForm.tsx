'use client'
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { initializeSdk } from '../lib/frameSdk';
import { ethers } from 'ethers';
import { composeCast } from '../farcaster/miniapps-sdk';
// Add type for window.ethereum
declare global {
  interface Window {
    ethereum?: number | string; // Adjust type as needed
  }
}

interface ShoutoutFormProps {
  onNext: () => void;
}

export default function ShoutoutForm({ onNext }: ShoutoutFormProps) {
  const [frame, setFrame] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const sdk = await initializeSdk();
      setFrame(sdk);
    })();
  }, []);
  const [message, setMessage] = useState('');
  const [amount, setAmount] = useState(1);
  const [theme, setTheme] = useState('Light');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    try {
      setLoading(true);

    // 1/ on-chain Base payment (example; replace with your code)
    if (!window.ethereum) {
        alert("Please connect a wallet first.");
        setLoading(false);
        return;
    }
    // 1/ on-chain Base payment (example; replace with your code)
    if (!window.ethereum) {
        alert("Please connect a wallet first.");
        setLoading(false);
        return;
    }

    // Example transaction (replace with your contract and method)
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    // Example: send ETH to a recipient (replace with your logic)
    const recipient = "0x000000000000000000000000000000000000dead"; // Replace with actual recipient
    const tx = await signer.sendTransaction({
      to: recipient,
      value: ethers.parseEther(amount.toString()),
    });
    await tx.wait();

    // 2/ Compose a Farcaster post
    if (!frame) {
      alert("SDK not initialized.");
      setLoading(false);
      return;
    }
    await frame.actions.composeCast({
      text: `🎉 Shoutout in ${category} (${theme} theme): ${message}`,
      media: [],
    });

      onNext();
    } catch (error) {
      console.error('Error sending shoutout:', error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-lg">
      <h2 className="text-xl text-blue-600 font-bold mb-4">Send a Shoutout</h2>
      
      <input type="text" placeholder="Search username"
        className="w-full p-2 border text-black border-gray-300 rounded mb-3"
      />
      
      <select value={category} onChange={e => setCategory(e.target.value)}
        className="w-full p-2 border border-gray-300 rounded mb-3"
      >
        <option value="" className="text-gray-500">Select Category</option>
        <option value="thanks" className="text-gray-700">Thanks</option>
        <option value="congrats" className="text-gray-700">Congrats</option>
        <option value="great-win" className="text-gray-700">Great Win</option>
      </select>

      <textarea value={message} onChange={e => setMessage(e.target.value)}
        placeholder="Write your message"
        className="w-full p-2 border border-gray-300 text-black rounded mb-3"
      />

      <div className="flex space-x-2 mb-3">
        {['Light', 'Dark', 'Colorful'].map(t => (
          <button key={t} onClick={() => setTheme(t)}
            className={`px-3 py-1 rounded border ${theme === t ? 'bg-blue-500 text-white' : ''}`}>
            {t}
          </button>
        ))}
      </div>

      <div className="flex space-x-2 mb-3">
        {[0.1, 1, 5].map(a => (
          <button key={a} onClick={() => setAmount(a)}
            className={`px-3 py-1 rounded border ${amount === a ? 'bg-green-500 text-white' : ''}`}>
            ${a}
          </button>
        ))}
      </div>

      <button
        onClick={handleSend}
        disabled={loading}
        className="w-full bg-blue-600 text-white py-2 rounded"
      >
        {loading ? "Processing..." : "Send Shoutout"}
      </button>
    </div>
  )
}
