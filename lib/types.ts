import type { College, CollegeFees, Course, Placement, Review, SavedCollege } from "@prisma/client";

export type CollegeSummary = College & {
  fees: CollegeFees | null;
  courses: Pick<Course, "id" | "name" | "duration">[];
  placements: Pick<Placement, "id" | "year" | "avgPackage" | "highestPackage" | "placementRate">[];
  savedBy?: Pick<SavedCollege, "id" | "userId">[];
};

export type CollegeDetail = College & {
  fees: CollegeFees | null;
  courses: Course[];
  placements: Placement[];
  reviews: Review[];
};

export type PaginatedResponse<T> = {
  data: T[];
  total: number;
  page: number;
  limit: number;
};

export type CollegeListResponse = PaginatedResponse<CollegeSummary>;

export type CompareCollege = College & {
  fees: CollegeFees | null;
  courses: Course[];
  placements: Placement[];
};

export type SavedCollegeResponse = SavedCollege & {
  college: CollegeSummary;
};
