// Text/background pairs all meet a 4.5:1 contrast ratio.
interface StatusColors {
  /** Background for white text or icons, also used for borders. */
  solid: string;
  softBackground: string;
  softText: string;
}

const STATUS_COLORS: Record<string, StatusColors> = {
  CONFIRMED: { solid: "#15803d", softBackground: "#dcfce7", softText: "#166534" },
  PENDING: { solid: "#b45309", softBackground: "#fef3c7", softText: "#92400e" },
  CANCELLED: { solid: "#b91c1c", softBackground: "#fee2e2", softText: "#991b1b" },
};

const DEFAULT_COLORS: StatusColors = {
  solid: "#475569",
  softBackground: "#f1f5f9",
  softText: "#334155",
};

export const getStatusColors = (status: string): StatusColors =>
  STATUS_COLORS[status?.toUpperCase()] ?? DEFAULT_COLORS;

export const getStatusSolidColor = (status: string): string =>
  getStatusColors(status).solid;
