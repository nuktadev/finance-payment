import { LANDING_TEXT, ONBOARDING_TEXT } from "./en/content";

/**
 * Central text configuration for the application.
 * Import this in components instead of raw content.
 */
export const textConfig = {
  landing: LANDING_TEXT,
  onboarding: ONBOARDING_TEXT,
} as const;

export type TextConfig = typeof textConfig;
