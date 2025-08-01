import { useEffect, useState } from 'react';

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/user/1')
      .then(res => res.json())
      .then(setData);
  }, []);

  if (!data) return <p>Loading…</p>;

  return (
    <div className="p-8">
      <h1 className="text-3xl mb-4">Welcome, {data.internName}!</h1>
      <p><strong>Your Referral Code:</strong> {data.referralCode}</p>
      <p><strong>Total Raised:</strong> ${data.totalRaised}</p>
      <div className="mt-6 p-4 border rounded bg-gray-100">
        <h2 className="text-xl">Rewards / Unlockables</h2>
        <ul className="list-disc ml-5">
          <li>Certificate at $500</li>
          <li>Letter of Recommendation at $1,000</li>
        </ul>
      </div>
    </div>
  );
}