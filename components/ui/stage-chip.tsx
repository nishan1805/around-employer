import type { ApplicantStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const tone: Record<ApplicantStatus, string> = {
  Applied: "bg-grey-grey-100 text-text-primary",
  Viewed: "bg-info-info-50 text-info-info-700",
  Shortlisted: "bg-primary-primary-50 text-brand-primary",
  Interviewing: "bg-features-features-50 text-features-features-500",
  Hired: "bg-success-success-50 text-success-success-700",
  Rejected: "bg-error-error-50 text-error-default",
  Withdrawn: "bg-grey-grey-100 text-text-tertiary",
};

/** Figma: stage chip on applicants and the candidate header. Code Connect target. */
export function StageChip({ status }: { status: ApplicantStatus }) {
  return (
    <span className={cn("inline-flex h-[24px] items-center rounded-full px-[12px] text-label-medium", tone[status])}>
      {status}
    </span>
  );
}
