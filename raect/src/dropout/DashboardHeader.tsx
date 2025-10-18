import DashboardHeader from './DashboardHeader';
import StatsPanel from './StatsPanel';
import RiskChart from './RiskChart';
import RiskBreakdown from './RiskBreakdown';
import AlertsPanel from './AlertsPanel';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-blue-600 p-8 text-white">
      <DashboardHeader />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
        <StatsPanel />
        <RiskChart />
        <RiskBreakdown />
      </div>

      <AlertsPanel />
    </div>
  );
}
