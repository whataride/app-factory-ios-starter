# app-seed — Tally Habits (example, filled in)

A worked example of `app-seed.template.md` with every placeholder filled. Copy this
rather than the blank one if you'd rather edit a real seed than write one from scratch —
it is a genuine product spec, not a lorem-ipsum stub, and `/ios-factory M1` will build it
as written.

The shape worth copying: **M1 is a running app**, not a foundation. It ships a habit you
can check off and a streak you can watch, stored on the device only. Accounts, sync, and
the paywall are added later to an app that already launches — which is the whole point of
building a milestone at a time.

```yaml
product:
  working_name: "Tally Habits"
  one_liner: "A dead-simple daily habit tracker with streaks, for one person building one habit at a time who doesn't want a life-tracking suite."
  platform: ios
  category: "utility / health & fitness"
  target_users:
    - "someone trying to build a single new daily habit who wants a streak counter and nothing else"
    - "a returning user who wants their streak history to survive a new phone, hence an account"
  explicit_non_goals:
    - "no social features, feeds, or friend leaderboards"
    - "no habit templates or coaching content"
    - "no Android build in these milestones"
    - "no widgets, no Apple Watch app"

monetization:
  model: freemium+iap
  price_points: "$2.99/mo or $19.99/yr, 7-day free trial"
  paywall_placement: "free: 1 habit, 30 days of history. paid: unlimited habits, full history, CSV export"

constraints:
  timeline: "one milestone per run"
  quality_bar: "no red-box errors on launch, no crash in the first 8 seconds, every acceptance criterion covered by a test that can fail"
  languages: "en only"
  legal: "none — no accounts before M3, no health data, no minors targeted"

tech_stack:
  mobile_framework: "React Native + Expo (already instantiated — do not re-scaffold)"
  db_auth_storage: "Supabase"
  payments: "RevenueCat"
  error_tracking: "none"

accounts_required:
  - EXPO_PUBLIC_SUPABASE_URL
  - EXPO_PUBLIC_SUPABASE_ANON_KEY
  - EXPO_PUBLIC_REVENUECAT_API_KEY_IOS

release:
  bundle_id: "com.whataride.tallyhabits"
  apple_team_id: null
  signing: "EAS managed"
  store_locales: ["en-US"]

product_owner:
  taste_keywords: ["instant", "minimal", "obvious", "one-thumb"]
  hard_vetoes:
    - "interstitial ads"
    - "fake urgency or streak-loss guilt"
    - "a paywall before the user has checked off anything"
    - "more than one primary action on the home screen"

milestones:
  - id: M1
    name: "one habit, one streak, on device"
    goal: "The app launches on the simulator, shows one habit, and checking it off increments a streak that survives a relaunch."
    features:
      - "Single habit with a name the user sets"
      - "Tap to check off today; streak counter"
      - "Local persistence via MMKV"
    needs_design: true
    min_issues: 2
    max_issues: 4

  - id: M2
    name: "many habits and history"
    goal: "A person can track several habits and scroll back through what they did."
    features:
      - "Add, rename, delete habits"
      - "30-day history view per habit"
    min_issues: 2
    max_issues: 6

  - id: M3
    name: "accounts and sync"
    goal: "Signing in preserves habits and streaks across a reinstall."
    features:
      - "Supabase email auth via the existing useAuthStore bridge"
      - "Sync local habits up on first sign-in without losing them"
    needs_design: true
    min_issues: 2
    max_issues: 6

  - id: M4
    name: "paywall"
    goal: "The free tier allows one habit and 30 days; subscribing unlocks unlimited habits, full history, and export."
    features:
      - "RevenueCat entitlement gating"
      - "Paywall screen shown at the limit, never before"
      - "CSV export for paid users"
    needs_design: true
    min_issues: 2
    max_issues: 8
```
