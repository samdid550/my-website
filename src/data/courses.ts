/**
 * Approved BFE instructor-led courses.
 *
 * Add a record only after the owner confirms the actual course outline,
 * instructor, and commercial details. This catalog intentionally starts empty.
 * No recordings, accounts or online checkout are part of the MVP.
 */
export type LocalizedText = { es: string; en: string };
export type CourseCategory = "oil-gas" | "engineering" | "technology" | "other";
export type CourseStatus = "open" | "upcoming" | "inquiry-only" | "closed";

export interface BfeCourse {
  slug: string;
  category: CourseCategory;
  title: LocalizedText;
  summary: LocalizedText;
  status: CourseStatus;
  delivery: "live-online";
  syllabus: Array<{ title: LocalizedText; topics: LocalizedText[] }>;
  learningOutcomes?: LocalizedText[];
  audience?: LocalizedText;
  prerequisites?: LocalizedText;
  instructor?: LocalizedText;
  durationHours?: number;
  schedule?: LocalizedText;
  price?: { amount: number; currency: "CAD" | "USD" | "MXN" };
}

export const publishedCourses: BfeCourse[] = [];

export function validateCourseCatalog(courses: BfeCourse[]): string[] {
  const errors: string[] = [];
  const slugs = new Set<string>();
  courses.forEach((course, index) => {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(course.slug)) errors.push(`Course ${index + 1}: invalid slug`);
    if (slugs.has(course.slug)) errors.push(`Course ${index + 1}: duplicate slug`);
    slugs.add(course.slug);
    if (!course.title.es.trim() || !course.title.en.trim()) errors.push(`Course ${index + 1}: missing title translation`);
    if (!course.summary.es.trim() || !course.summary.en.trim()) errors.push(`Course ${index + 1}: missing summary translation`);
    if (course.syllabus.length === 0) errors.push(`Course ${index + 1}: missing syllabus`);
  });
  return errors;
}
