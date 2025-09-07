// app/DashboardPage.jsx
import DashboardCard from "./components/DashboardCard";
import TemplatesList from "@/features/template/TemplatesList";
import { LayoutGrid, FileText, CheckCircle, XCircle, Clock } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="p-6 space-y-8">
      {/* Dashboard Section */}
      <div>
        <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
        <div className="flex gap-4">
          <DashboardCard title="All" count={0} icon={LayoutGrid} />
          <DashboardCard title="Request" count={0} icon={FileText} />
          <DashboardCard title="Success" count={0} icon={CheckCircle} />
          <DashboardCard title="Denied" count={0} icon={XCircle} />
          <DashboardCard title="Pending" count={0} icon={Clock} />
        </div>
      </div>

      {/* Templates Section */}
      <div>
        <h1 className="text-xl font-semibold mb-4">Templates</h1>
        <TemplatesList />
      </div>

      {/* Recent Templates Section */}
      <div>
        <h1 className="text-xl font-semibold mb-4">Recent Templates</h1>
        <TemplatesList />
      </div>
    </div>
  );
}
