import { AdminLayout } from "@/components/layouts/AdminLayout";
import { PageHeader } from "@/components/shared/PageHeader";
import { KPICard } from "@/components/shared/KPICard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Users, FileText, AlertTriangle, CheckCircle, TrendingUp, Clock } from "lucide-react";
import { Link } from "react-router-dom";

const recentReports = [
  { id: "RPT-001", title: "Slippery Floor in Warehouse B", status: "open", date: "2 hours ago" },
  { id: "RPT-002", title: "Faulty Emergency Exit Light", status: "in-progress", date: "5 hours ago" },
  { id: "RPT-003", title: "Missing Safety Signage", status: "resolved", date: "1 day ago" },
  { id: "RPT-004", title: "Chemical Spill Near Loading Dock", status: "high-risk", date: "1 day ago" },
];

export default function AdminDashboard() {
  return (
    <AdminLayout>
      <PageHeader
        title="Admin Dashboard"
        subtitle="Overview of your safety management system"
      />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <KPICard title="Total Users" value={156} subtitle="12 new this month" icon={Users} trend={{ value: 8.2, isPositive: true }} />
        <KPICard title="Total Reports" value={482} subtitle="38 pending review" icon={FileText} trend={{ value: 12.5, isPositive: true }} />
        <KPICard title="Active Hazards" value={23} subtitle="5 high priority" icon={AlertTriangle} variant="warning" />
        <KPICard title="Resolved This Month" value={67} subtitle="94% resolution rate" icon={CheckCircle} variant="accent" />
      </div>

      {/* Charts and Tables Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Reports */}
        <div className="lg:col-span-2 bg-card rounded-xl border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground">Recent Reports</h3>
            <Link to="/admin/reports" className="text-sm text-accent hover:text-accent/80 font-medium">View all</Link>
          </div>
          <div className="space-y-4">
            {recentReports.map((report) => (
              <div key={report.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-xs font-mono text-muted-foreground">{report.id}</span>
                    <StatusBadge status={report.status} />
                  </div>
                  <p className="text-sm font-medium text-foreground truncate">{report.title}</p>
                </div>
                <span className="text-xs text-muted-foreground ml-4">{report.date}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="space-y-6">
          <div className="bg-card rounded-xl border border-border p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">System Health</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-success" />
                  <span className="text-sm text-muted-foreground">Reports Processed</span>
                </div>
                <span className="text-sm font-medium text-foreground">98%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-warning" />
                  <span className="text-sm text-muted-foreground">Avg Response Time</span>
                </div>
                <span className="text-sm font-medium text-foreground">4.2 hrs</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-info" />
                  <span className="text-sm text-muted-foreground">User Adoption</span>
                </div>
                <span className="text-sm font-medium text-foreground">87%</span>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-xl border border-border p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-accent" /> Trending Issues
            </h3>
            <div className="space-y-3">
              <div className="text-sm">
                <p className="font-medium text-foreground">PPE Compliance</p>
                <p className="text-muted-foreground text-xs">+15% reports this week</p>
              </div>
              <div className="text-sm">
                <p className="font-medium text-foreground">Equipment Maintenance</p>
                <p className="text-muted-foreground text-xs">+8% reports this week</p>
              </div>
              <div className="text-sm">
                <p className="font-medium text-foreground">Fire Safety</p>
                <p className="text-muted-foreground text-xs">+3% reports this week</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Activity Timeline */}
      <div className="mt-6 bg-card rounded-xl border border-border p-6">
        <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
          <Clock className="w-5 h-5 text-muted-foreground" /> Recent Activity
        </h3>
        <div className="space-y-4">
          {[
            { action: "New user registered", user: "Emily Watson", time: "10 minutes ago" },
            { action: "Report #482 closed", user: "System", time: "25 minutes ago" },
            { action: "Hazard escalated to high priority", user: "Safety Manager", time: "1 hour ago" },
            { action: "Corrective action completed", user: "John Smith", time: "2 hours ago" },
          ].map((activity, index) => (
            <div key={index} className="flex items-start gap-4">
              <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm text-foreground">{activity.action}</p>
                <p className="text-xs text-muted-foreground">by {activity.user} • {activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
