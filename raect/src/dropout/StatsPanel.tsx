// src/dropout/StatsPanel.tsx
export default function StatsPanel() {
  return (
    <div className="flex flex-col gap-6 text-white">
      <div>
        <p className="text-sm text-gray-400">TOTAL ENROLLMENT:</p>
        <p className="text-2xl font-bold">885 <span className="text-green-400 text-sm">+5.2%</span></p>
      </div>
      <div>
        <p className="text-sm text-gray-400">ATTENDANCE RATE:</p>
        <p className="text-2xl font-bold">87.5% <span className="text-red-400 text-sm">+1.1%</span></p>
      </div>
      <div>
        <p className="text-sm text-gray-400">COURSE COMPLETION:</p>
        <p className="text-2xl font-bold">76.8</p>
      </div>
    </div>
  );
}

