import { ManagerLayout } from "@/components/layouts/ManagerLayout";
import { PageHeader } from "@/components/shared/PageHeader";
import { KPICard } from "@/components/shared/KPICard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import {
  FileText,
  AlertTriangle,
  Clock,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const pendingReports = [
  { id: "RPT-480", title: "PPE Non-Compliance - Production Area", priority: "High", submitted: "2 hours ago" },
  { id: "RPT-479", title: "Wet Floor Hazard Near Entrance", priority: "Medium", submitted: "4 hours ago" },
  { id: "RPT-478", title: "Broken Safety Railing - Staircase B", priority: "High", submitted: "6 hours ago" },
];

const openHazards = [
  { id: "HZD-012", title: "Exposed Wiring in Storage Room", risk: "high-risk", daysOpen: 3 },
  { id: "HZD-011", title: "Insufficient Lighting - Parking Lot", risk: "medium-risk", daysOpen: 5 },
  { id: "HZD-010", title: "Missing Fire Extinguisher Sign", risk: "low-risk", daysOpen: 7 },
];

const overdueActions = [
  { id: "ACT-045", title: "Install new emergency lights", assignee: "Mike Johnson", daysOverdue: 2 },
  { id: "ACT-042", title: "Replace damaged floor tiles", assignee: "Robert Chen", daysOverdue: 4 },
];

export default function ManagerDashboard() {
  return (
    <ManagerLayout>
      <PageHeader
        title="Manager Dashboard"
        subtitle="Overview of your safety management responsibilities"
      />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <KPICard
          title="New Reports"
          value={12}
          subtitle="Pending review"
          icon={FileText}
          variant="accent"
        />
        <KPICard
          title="Open Hazards"
          value={8}
          subtitle="3 high priority"
          icon={AlertTriangle}
          variant="warning"
        />
        <KPICard
          title="Overdue Actions"
          value={4}
          subtitle="Needs attention"
          icon={Clock}
          variant="destructive"
        />
        <KPICard
          title="Resolved This Week"
          value={15}
          subtitle="Great progress!"
          icon={CheckCircle}
        />
      </div>

      {/* Three Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pending Reports */}
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Pending Reports</h3>
            <Link
              to="/manager/reports"
              className="text-sm text-accent hover:text-accent/80 font-medium"
            >
              View all
            </Link>
          </div>
          <div className="space-y-3">
            {pendingReports.map((report) => (
              <div
                key={report.id}
                className="p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-mono text-muted-foreground">
                    {report.id}
                  </span>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded ${
                    report.priority === "High" 
                      ? "bg-destructive/10 text-destructive" 
                      : "bg-warning/10 text-warning"
                  }`}>
                    {report.priority}
                  </span>
                </div>
                <p className="text-sm font-medium text-foreground line-clamp-1">
                  {report.title}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {report.submitted}
                </p>
              </div>
            ))}
          </div>
          <Button variant="outline" className="w-full mt-4" asChild>
            <Link to="/manager/reports">
              Review Reports
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>

        {/* Open Hazards */}
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Open Hazards</h3>
            <Link
              to="/manager/hazards"
              className="text-sm text-accent hover:text-accent/80 font-medium"
            >
              View all
            </Link>
          </div>
          <div className="space-y-3">
            {openHazards.map((hazard) => (
              <div
                key={hazard.id}
                className="p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-mono text-muted-foreground">
                    {hazard.id}
                  </span>
                  <StatusBadge status={hazard.risk} />
                </div>
                <p className="text-sm font-medium text-foreground line-clamp-1">
                  {hazard.title}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Open for {hazard.daysOpen} days
                </p>
              </div>
            ))}
          </div>
          <Button variant="outline" className="w-full mt-4" asChild>
            <Link to="/manager/hazards">
              Manage Hazards
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>

        {/* Overdue Actions */}
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <Clock className="w-5 h-5 text-destructive" />
              Overdue Actions
            </h3>
            <Link
              to="/manager/actions"
              className="text-sm text-accent hover:text-accent/80 font-medium"
            >
              View all
            </Link>
          </div>
          {overdueActions.length > 0 ? (
            <div className="space-y-3">
              {overdueActions.map((action) => (
                <div
                  key={action.id}
                  className="p-3 rounded-lg bg-destructive/5 border border-destructive/20"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-mono text-muted-foreground">
                      {action.id}
                    </span>
                    <StatusBadge status="overdue" />
                  </div>
                  <p className="text-sm font-medium text-foreground line-clamp-1">
                    {action.title}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-xs text-muted-foreground">
                      {action.assignee}
                    </p>
                    <span className="text-xs text-destructive font-medium">
                      {action.daysOverdue} days overdue
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-8 text-center text-muted-foreground">
              <CheckCircle className="w-8 h-8 mx-auto mb-2 text-success" />
              <p className="text-sm">All actions on track!</p>
            </div>
          )}
          <Button variant="outline" className="w-full mt-4" asChild>
            <Link to="/manager/actions">
              View All Actions
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </ManagerLayout>
  );
}
