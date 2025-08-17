type Shoutout = {
  category: string;
  message: string;
  tx_hash: string;
};

export default function WeeklyShoutouts({ shoutouts }: { shoutouts: Shoutout[] }) {
  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-lg">
      <h2 className="text-xl font-bold mb-4">Weekly Shoutouts</h2>
      <div className="space-y-4">
        {shoutouts.map((s, idx) => (
          <div key={idx} className="p-4 border rounded">
            <p className="font-semibold">{s.category}</p>
            <p>{s.message}</p>
            <a href={`https://basescan.org/tx/${s.tx_hash}`} target="_blank" className="text-blue-500 underline">View Tx</a>
          </div>
        ))}
      </div>
    </div>
  )
}
