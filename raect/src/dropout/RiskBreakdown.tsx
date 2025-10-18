export default function RiskBreakdown() {
  return (
    <div className="text-white bg-white/5 p-4 rounded-md border border-white/10">
      <h3 className="text-sm font-bold mb-2">RISK FACTOR BREAKDOWN</h3>
      <ul className="text-xs text-gray-300 space-y-1">
        <li>📉 Low GPA: 24%</li>
        <li>📚 Behavioral: 31%</li>
        <li>🧠 Mental Health: 15%</li>
        <li>📊 Engagement: 18%</li>
        <li>📅 Attendance: 12%</li>
      </ul>
      <div className="mt-4 flex gap-2 text-sm">
        <button className="bg-cyan-600 hover:bg-cyan-700 px-3 py-1 rounded">View Profile</button>
        <button className="border border-white/30 px-3 py-1 rounded hover:bg-white/10">Dismiss</button>
      </div>
    </div>
  );
}
