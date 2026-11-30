/* Clerk's prebuilt UI (sign-in, sign-up, user menu) themed with the site's
 * CSS variables (app/globals.css), so it follows the light / dark theme and
 * reads as part of the site rather than a vendor widget. */

export const clerkAppearance = {
  variables: {
    colorPrimary: "var(--color-crimson)",
    colorBackground: "var(--color-steel)",
    colorInputBackground: "var(--color-void)",
    colorInputText: "var(--color-bone)",
    colorText: "var(--color-bone)",
    colorTextSecondary: "var(--color-bone-dim)",
    colorNeutral: "var(--color-bone)",
    colorDanger: "var(--color-crimson-hot)",
    borderRadius: "2px",
    fontFamily: "var(--font-inter), var(--font-arabic), var(--font-sc), system-ui, sans-serif",
  },
  elements: {
    card: { border: "1px solid var(--color-steel-line)", boxShadow: "0 0 40px rgb(139 92 246 / 0.12)" },
    formButtonPrimary: { color: "#ffffff", textTransform: "uppercase", letterSpacing: "0.14em" },
    formFieldInput: { borderColor: "var(--color-field-line)" },
  },
} as const;
