export default function Leaderboard() {
  const dummy = [
    { name: 'Alice', raised: 2000 },
    { name: 'Bob', raised: 1500 },
    { name: 'You', raised: 1250 },
  ];
  return (
    <div className="p-8">
      <h1 className="text-3xl mb-4">Leaderboard</h1>
      <ol className="list-decimal ml-5">
        {dummy.map((u, i) => (
          <li key={i}>{u.name}: ${u.raised}</li>
        ))}
      </ol>
    </div>
  );
}
