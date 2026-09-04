# app-seed

The one file you fill in per product. `/ios-factory` reads it first and hard-fails at
preflight if any `<...>` placeholder is left. Everything the factory parses lives inside
the single fenced `yaml` block; prose outside it is human context and is never read.

Copy it into your product directory and fill it in:

    cp app-seed.template.md app-seed.md

```yaml
product:
  working_name: "<Product Name>"
  one_liner: "<one sentence: what it is, for whom, why it wins>"
  platform: ios  # ios | cross-platform — /ios-factory rejects anything else
  category: "<e.g. casual game, utility, health & fitness>"
  target_users:
    - "<concrete user description, not a demographic>"
  explicit_non_goals:
    - "<something the factory must NOT build>"

monetization:
  model: none  # subscription | one-time | freemium+iap | ads | none
  price_points: "<e.g. $2.99/mo, $19.99/yr>"
  paywall_placement: "<free vs paid tier boundary>"
  # Anything but `none` uses the RevenueCat wiring already in src/lib/revenuecat —
  # add entitlement IDs and paywall UI only, never a second purchase system.

constraints:
  timeline: "one milestone per run"
  quality_bar: "<perf/console-error/test bars, e.g. zero red-box errors, core flow has test coverage>"
  languages: "en only"
  legal: "<GDPR/COPPA/minor-data constraints, or 'none'>"

tech_stack:
  mobile_framework: "React Native + Expo (already instantiated — do not re-scaffold)"
  db_auth_storage: "Supabase"  # already wired in src/lib/supabase
  payments: "RevenueCat"       # already wired in src/lib/revenuecat
  error_tracking: "<Sentry, or 'none' — not wired by the starter kit>"

accounts_required:
  - EXPO_PUBLIC_SUPABASE_URL
  - EXPO_PUBLIC_SUPABASE_ANON_KEY
  # Drop these two if monetization.model is `none`:
  - EXPO_PUBLIC_REVENUECAT_API_KEY_IOS
  - EXPO_PUBLIC_REVENUECAT_API_KEY_ANDROID

release:  # simulator runs need none of this; fill it in when you go to TestFlight
  bundle_id: null
  apple_team_id: null
  signing: null  # "EAS managed" | "fastlane match repo <url>"
  store_locales: []

product_owner:
  taste_keywords: ["<3-6 words>"]
  hard_vetoes: ["<automatic-rejection triggers, e.g. interstitial ads, fake urgency>"]

# Built one at a time, in order, each its own `/ios-factory <id>` invocation. The app
# builds and launches in the simulator after M1 and stays that way — every later
# milestone is added to an app that already runs.
#
# M1 must be the smallest thing that IS a running app, not a foundation layer. Omit this
# block entirely and the factory plans 3-5 milestones itself.
milestones:
  - id: M1
    name: "<walking skeleton>"
    goal: "<the app launches on the simulator and does one real thing end to end>"
    features: []
    min_issues: 1
    max_issues: 4

  - id: M2
    name: "<...>"
    goal: "<one sentence a person could verify by using the app>"
    features: ["<...>"]
    needs_design: true
    min_issues: 2
    max_issues: 6
```
