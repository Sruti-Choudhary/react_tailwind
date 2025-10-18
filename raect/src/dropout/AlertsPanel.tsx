
export default function AlertsPanel() {
  return (
    <div className="mt-8 bg-black/40 border border-red-500/30 text-red-400 p-4 rounded-md text-sm">
      <p className="font-bold">ACTIVE ALERTS</p>
      <p className="mt-2">
        <span className="text-red-500">CRITICAL</span>: Student STU112, 3 assignments & testing overdue.
      </p>
      <p>
        ACTION REQUIRED: 1D &nbsp;
        <span className="text-blue-400">Timeline hooks open (TRP)</span>
      </p>
      <button className="mt-3 bg-gray-700 text-white px-3 py-1 rounded hover:bg-gray-600">
        RESOLVE ALL
      </button>
    </div>
  );
}

