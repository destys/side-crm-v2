import { ChartAreaInteractive } from "@/components/chart-area-interactive";
import { DataTable } from "@/components/dashboard/data-table";
import { SectionCards } from "@/components/section-cards";

import data from "./data.json";

export default function DashboardPage() {
  return (
    <div className="space-y-4">
      <SectionCards />
      <div>
        <ChartAreaInteractive />
      </div>
      <DataTable data={data} />
    </div>
  );
}
