import Link from "next/link";

import type { CollegeSummary } from "@/lib/types";
import { formatCurrency, formatLakhs } from "@/lib/utils";

export function CollegeTable({ colleges }: { colleges: CollegeSummary[] }) {
  if (colleges.length === 0) return null;

  return (
    <div className="overflow-hidden rounded-lg border border-line bg-white">
      <table className="w-full min-w-[760px] border-collapse text-left text-sm">
        <thead className="bg-field text-xs uppercase tracking-wide text-muted">
          <tr>
            <th className="px-4 py-3">College</th>
            <th className="px-4 py-3">Type</th>
            <th className="px-4 py-3">Fees</th>
            <th className="px-4 py-3">Avg package</th>
            <th className="px-4 py-3">Rating</th>
          </tr>
        </thead>
        <tbody>
          {colleges.map((college) => (
            <tr key={college.id} className="border-t border-line">
              <td className="px-4 py-4">
                <Link href={`/colleges/${college.slug}`} className="font-semibold text-ink hover:text-accent">
                  {college.name}
                </Link>
                <div className="text-muted">
                  {college.city}, {college.state}
                </div>
              </td>
              <td className="px-4 py-4">{college.type}</td>
              <td className="px-4 py-4">{college.fees ? `${formatCurrency(college.fees.minFee)} - ${formatCurrency(college.fees.maxFee)}` : "Not listed"}</td>
              <td className="px-4 py-4">{formatLakhs(college.placements[0]?.avgPackage)}</td>
              <td className="px-4 py-4">{college.rating.toFixed(1)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
