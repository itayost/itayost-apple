export type A11yWidgetPosition =
  | "bottom-left" | "bottom-right"
  | "middle-left" | "middle-right"
  | "top-left" | "top-right";

export interface A11yWidgetConfig {
  lang?: "he" | "en" | "ar" | "ru";
  position?: A11yWidgetPosition;
  /** Distance from the side, in px. Default 20. */
  offsetX?: number;
  /** Distance from the top or bottom, in px. Default 20. Ignored for middle-*. */
  offsetY?: number;
  /** Button size in px, 44 to 96. Default 56. */
  size?: number;
  /** Used at 768px wide and below. Fall back to the general values. */
  mobileOffsetX?: number;
  mobileOffsetY?: number;
  mobileSize?: number;
  /** Hex color, such as "#0f766e". */
  color?: string;
  shape?: "circle" | "rounded" | "square";
  /** Let visitors drag the button. Default true. */
  draggable?: boolean;
  /** Contact details shown in the built-in statement. */
  statementData?: { phone?: string; email?: string };
  /** URL of the site's own statement. Replaces the built-in one. */
  statementUrl?: string;
  /** Show the "compliance badge" item. Default false. */
  showBadge?: boolean;
}

export function init(config?: A11yWidgetConfig): { destroy(): void };
