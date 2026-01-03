import { EmployeeLayout } from "@/components/layouts/EmployeeLayout";
import { PageHeader } from "@/components/shared/PageHeader";
import { KPICard } from "@/components/shared/KPICard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { FileText, CheckSquare, Bell, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import axios from "axios";



const myActions = [
  { id: "ACT-052", title: "Complete safety training module", dueDate: "Dec 30", status: "pending"  },
  { id: "ACT-048", title: "Inspect fire extinguisher", dueDate: "Jan 2", status: "in-progress" },
];

export default function EmployeeDashboard() {
  const[reports,setReports]=useState([]);

  useEffect(()=>{
    fetchReports();
  },[])

  const fetchReports=async()=>{
    try{ 
      const res=await axios.get('http://localhost:5000/report/all');
      setReports(res.data.data);
    }catch(err){
      console.error("Failed to load reports", err);
    }
  }
  return (
    <EmployeeLayout>
      <PageHeader
        title="My Dashboard"
        subtitle="Your safety overview and assigned tasks"
        action={
          <Button asChild>
            <Link to="/employee/submit-report">
              <Plus className="w-4 h-4 mr-2" />
              New Report
            </Link>
          </Button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <KPICard
          title="My Reports"
          value={reports.length}
          subtitle={`${reports.filter(r => r.status === "Pending").length} pending`}
          icon={FileText}
        />

        <KPICard title="My Actions" value={3} subtitle="1 due soon" icon={CheckSquare} variant="warning" />
        <KPICard title="Notifications" value={2} subtitle="Unread" icon={Bell} variant="accent" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="text-lg font-semibold mb-4">My Recent Reports</h3>
          <div className="space-y-3">
            {reports.slice(0, 5).map((r) => (
              <div key={r.id} className="p-3 rounded-lg bg-muted/30 flex items-center justify-between">
                <p className="text-sm font-medium">{r.reportTitle}</p>
                  <p className="text-xs text-muted-foreground">
                    #{r._id.slice(-5)} • {new Date(r.createdAt).toLocaleDateString()}
                  </p>
                  <StatusBadge status={r.status.toLowerCase()} />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="text-lg font-semibold mb-4">My Assigned Actions</h3>
          <div className="space-y-3">
            {myActions.map((a) => (
              <div key={a.id} className="p-3 rounded-lg bg-muted/30 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{a.title}</p>
                  <p className="text-xs text-muted-foreground">Due: {a.dueDate}</p>
                </div>
                <StatusBadge status={a.status} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </EmployeeLayout>
  );
}
