import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // The webinar system, copied from Bouncing Forward: never edited here (S6.3)
    "src/app/conversation",
    "src/app/api/conversation",
    "src/app/report",
    "src/lib/webinar-campaign",
    "src/components/webinar",
    "docs/content/webinar-emails",
    "docs/WEBINAR-SYSTEM-COPY-GUIDE.md",
    "scripts/generate-email-templates.mjs",
    "supabase/sql/003_webinar_report.up.sql",
    "supabase/sql/003_webinar_report.down.sql",
    "supabase/sql/004_webinar_manager.up.sql",
    "supabase/sql/004_webinar_manager.down.sql",
  ]),
]);

export default eslintConfig;
