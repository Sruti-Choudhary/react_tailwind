// src/dropout/RiskChart.tsx
export default function RiskChart() {
  return (
    <div className="flex flex-col items-center text-white">
      <div className="w-64 h-64 rounded-full border-8 border-cyan-400 relative flex items-center justify-center">
        <div className="w-40 h-40 rounded-full border-8 border-red-400 flex items-center justify-center">
          <div className="text-center">
            <p className="text-sm text-gray-300">TOTAL STUDENT BODY</p>
            <p className="font-bold text-xl text-red-400">ELEVATED RISK</p>
            <p className="text-gray-400">(230)</p>
          </div>
        </div>
      </div>
    </div>
  );
}

