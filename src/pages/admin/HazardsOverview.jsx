import { AdminLayout } from "@/components/layouts/AdminLayout";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { KPICard } from "@/components/shared/KPICard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AlertTriangle, Search, MapPin, Calendar, ArrowUpRight } from "lucide-react";

const hazards = [
  { id: "HZD-001", title: "Chemical Storage Area - Improper Ventilation", location: "Building A, Floor 2", riskLevel: "high-risk", category: "Chemical", reportedBy: "Mike Johnson", reportedDate: "Dec 26, 2024", dueDate: "Dec 30, 2024" },
  { id: "HZD-002", title: "Electrical Panel Exposure Risk", location: "Warehouse B", riskLevel: "medium-risk", category: "Electrical", reportedBy: "Sarah Miller", reportedDate: "Dec 25, 2024", dueDate: "Jan 2, 2025" },
  { id: "HZD-003", title: "Uneven Flooring in Corridor", location: "Main Office, Hall C", riskLevel: "low-risk", category: "Structural", reportedBy: "Emily Watson", reportedDate: "Dec 24, 2024", dueDate: "Jan 5, 2025" },
  { id: "HZD-004", title: "Missing Machine Guard", location: "Production Line 3", riskLevel: "high-risk", category: "Machinery", reportedBy: "Robert Chen", reportedDate: "Dec 23, 2024", dueDate: "Dec 28, 2024" },
  { id: "HZD-005", title: "Blocked Emergency Exit", location: "Storage Room D", riskLevel: "critical", category: "Fire Safety", reportedBy: "Lisa Brown", reportedDate: "Dec 22, 2024", dueDate: "Dec 27, 2024" },
];

export default function HazardsOverview() {
  return (
    <AdminLayout>
      <PageHeader title="Hazards Overview" subtitle="Monitor and manage identified hazards across all locations" />

      {/* KPI Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <KPICard title="Total Hazards" value={23} icon={AlertTriangle} />
        <KPICard title="Critical" value={3} variant="destructive" icon={AlertTriangle} />
        <KPICard title="High Risk" value={8} variant="warning" icon={AlertTriangle} />
        <KPICard title="Medium/Low" value={12} variant="accent" icon={AlertTriangle} />
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search hazards..." className="pl-10" />
        </div>
      </div>

      {/* Hazards List */}
      <div className="space-y-4">
        {hazards.map((hazard) => (
          <div key={hazard.id} className="bg-card rounded-xl border border-border p-5 hover:shadow-soft transition-shadow">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs font-mono text-muted-foreground bg-muted px-2 py-0.5 rounded">{hazard.id}</span>
                  <StatusBadge status={hazard.riskLevel} />
                  <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded">{hazard.category}</span>
                </div>
                <h3 className="font-semibold text-foreground mb-2">{hazard.title}</h3>
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" /> {hazard.location}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" /> Due: {hazard.dueDate}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                  <p className="text-sm text-muted-foreground">Reported by</p>
                  <p className="text-sm font-medium text-foreground">{hazard.reportedBy}</p>
                </div>
                <Button variant="outline" size="sm">
                  View <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">Showing 1-5 of 23 hazards</p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" disabled>
            Previous
          </Button>
          <Button variant="outline" size="sm">
            Next
          </Button>
        </div>
      </div>
    </AdminLayout>
  );
}
