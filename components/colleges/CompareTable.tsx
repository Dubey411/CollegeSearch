import type { ReactNode } from "react";

import { Badge } from "@/components/ui/Badge";
import type { CompareCollege } from "@/lib/types";
import { formatCurrency, formatLakhs } from "@/lib/utils";

export function CompareTable({ colleges }: { colleges: CompareCollege[] }) {
  const columns = `minmax(150px,0.7fr) repeat(${colleges.length}, minmax(190px,1fr))`;

  return (
    <div className="overflow-x-auto rounded-lg border border-line bg-white">
      <div className="min-w-[720px]" style={{ display: "grid", gridTemplateColumns: columns }}>
        <div className="border-b border-line bg-field p-4 text-xs font-semibold uppercase tracking-wide text-muted">Metric</div>
        {colleges.map((college) => (
          <div key={college.id} className="border-b border-l border-line bg-field p-4">
            <div className="font-bold text-ink">{college.name}</div>
            <div className="mt-1 text-sm text-muted">
              {college.city}, {college.state}
            </div>
          </div>
        ))}

        <Row label="Type" values={colleges.map((college) => <Badge key={college.id}>{college.type}</Badge>)} />
        <Row label="Established" values={colleges.map((college) => college.established ?? "Not listed")} />
        <Row label="Fee range" values={colleges.map((college) => (college.fees ? `${formatCurrency(college.fees.minFee)} - ${formatCurrency(college.fees.maxFee)}` : "Not listed"))} />
        <Row label="Hostel fee" values={colleges.map((college) => formatCurrency(college.fees?.hostelFee))} />
        <Row label="Rating" values={colleges.map((college) => `${college.rating.toFixed(1)} (${college.reviewCount})`)} />
        <Row label="Latest avg package" values={colleges.map((college) => formatLakhs(college.placements[0]?.avgPackage))} />
        <Row label="Highest package" values={colleges.map((college) => formatLakhs(college.placements[0]?.highestPackage))} />
        <Row label="Placement rate" values={colleges.map((college) => (college.placements[0] ? `${college.placements[0].placementRate}%` : "Not listed"))} />
        <Row label="Courses" values={colleges.map((college) => college.courses.map((course) => course.name).join(", "))} />
        <Row label="Website" values={colleges.map((college) => (college.website ? <a key={college.id} className="font-semibold text-accent" href={college.website} target="_blank" rel="noreferrer">Visit site</a> : "Not listed"))} />
      </div>
    </div>
  );
}

function Row({ label, values }: { label: string; values: ReactNode[] }) {
  return (
    <>
      <div className="border-b border-line p-4 text-sm font-semibold text-muted">{label}</div>
      {values.map((value, index) => (
        <div key={`${label}-${index}`} className="border-b border-l border-line p-4 text-sm text-ink">
          {value}
        </div>
      ))}
    </>
  );
}
