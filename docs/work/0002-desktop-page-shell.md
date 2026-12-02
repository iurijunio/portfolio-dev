# 0002 Live page: system bar, hero, profile window and dock
## Goal
Mode: autonomous
The visitor opens the site and sees the desktop: a system bar with a clock, the hero, the profile window open at a fixed position, and a fixed dock at the bottom. These parts form F1 in `docs/product.md`.

## Decisions
- D1 `src/App.tsx` stops using the placeholder `Window` and mounts the desktop: system bar, hero, profile window and dock. The profile is its own window (user decision).
- D2 The profile window opens when the page loads. It is at a fixed position on the desktop, to the left of the hero. It does not drag and does not stack; dragging and stacking are F2 (user decision). It uses the window header from `src/components/ui/Window.tsx`.
- D3 The profile window close button closes the window. The profile icon in the dock reopens it (user decision).
- D4 On screens up to 720 px, the profile window keeps the same fixed position as on the desktop (user decision).
- D5 The dock is fixed at the bottom, with no scroll, on all widths (user decision).
- D6 The dock shows a profile icon, plus three disabled icons: Terminal, Chat and Trash. There is no "em breve" text; those apps arrive in F3 to F5 (user decision). Accessible names are in pt-BR (C11).
- D7 Profile content stays as `TODO(profile)` placeholders in `src/data/profile.ts` (C12, user decision).
- D8 New and changed components use styled-components and theme tokens. No Tailwind classes and no raw hex colors (C2, C9). `SystemBar`, `Window`, `WindowBar` and `Hero` are migrated in T2.
- D9 Each component has a behavior test with Vitest and React Testing Library, querying by role or text (C5).
- D10 No new dependency; the stack stays as it is (C1, C6). The approved dependency list from work file 0001 does not exist in `docs/work/` or `docs/history.md`, so there is no list to check against.
- D11 Out of scope: drag, stacking, terminal, chat, trash, CTAs, CV and Vercel.
- D12 Fix the 14 failing tests in tests only; no source file changes (C5). The matchMedia mock is global in `src/test/setup.ts`, not per test, and `useMediaQuery.ts` is not guarded (user decision).
- D13 Hero test: the text `TODO(profile)` appears 3 times in `Hero.tsx`; the test uses `getAllByText` or queries by element. `Hero.tsx` is not changed (user decision).
- D14 Button test: the transient prop `$variant` is not rendered to the DOM (`Button.tsx:3`). The test checks the class or the computed style. The assertion is not removed (user decision).
- D15 SystemBar test: the render is wrapped in `ThemeProvider`. `useTheme` is not mocked (user decision).
- D16 useClock test: calls `vi.useFakeTimers()` and formats the expected time with `hour12: false`, so the check is locale-proof. `useClock.ts` is not changed (user decision).
- D17 Sheet test: `WindowBar` has no `data-layout`. The test queries the element with `data-layout` (`Sheet.tsx:20`) and makes the media query match. `Sheet.tsx` is not changed (user decision).
- D18 T2 scope adds `src/components/ui/WindowBar.test.tsx`. Its render is wrapped in `ThemeProvider` (user decision).
- D19 T4 scope adds `src/apps/profile/Profile.tsx` and `src/apps/profile/Profile.test.tsx`. The open state moves from `Profile.tsx:20` to `App.tsx`. `Profile` takes optional `isOpen` and `onClose` props. The T3 test still passes (user decision).
- D20 T7 Button test checks the class presence only. No variant styles are added to `Button.tsx`. The Gherkin "differ" check is replaced with a class-presence check (user decision).
- D21 T5: add a narrow-screen test in src/apps/profile/Profile.test.tsx for the window position and the dock at 360 px and 720 px widths. The manual browser check at 720, 360 and 1280 px is accepted as not run (user decision).
- D22 T5: user chose option 1. Dock.test.tsx is in T5 scope. Add a dock narrow-screen test at 720 px and 360 px (it.each) that checks the Bar max-width is 100vw.
- D23: user chose option 3. No browser test and no new dependency. The narrow-screen tests at 720 px and 360 px check the max-width CSS rule (jsdom does not apply media queries). Real behavior at 720, 360 and 1280 px is a manual check, not run.

## Acceptance
Scenario: Page shows the system bar, hero, profile window and dock on a wide screen
  Given the page loaded on a 1280 px wide screen
  When the user opens the address printed by `npm run dev`
  Then the system bar with a clock, the hero title, the profile window and the dock appear on the same page

Scenario: System bar clock shows the current time
  Given the page loaded
  When one minute passes
  Then the system bar clock shows the current time as HH:MM, updated

Scenario: Hero shows the profile texts
  Given `src/data/profile.ts` with the fields `title`, `headline` and `about`
  When the page loads
  Then the hero shows those three texts, with no fixed values in the component

Scenario: Profile window opens on load at a fixed position
  Given the page loaded
  When the user tries to drag the profile window title bar
  Then the window does not move and stays visible

Scenario: Profile window closes with its close button
  Given the profile window open
  When the user activates the window close button
  Then the profile window disappears from the page

Scenario: Dock profile icon reopens the profile window
  Given the profile window closed
  When the user activates the profile icon in the dock
  Then the profile window opens again at the same position

Scenario: Dock shows three disabled icons
  Given the page loaded
  When the user moves through the dock with Tab
  Then the Terminal, Chat and Trash buttons are disabled, Tab skips them, and no "em breve" text appears

Scenario: Dock stays at the bottom without scroll on a narrow screen
  Given the page loaded on a 360 px wide screen
  When the user scrolls the page
  Then the dock stays at the bottom of the screen and the page does not scroll horizontally

Scenario: Profile window keeps its position on a 720 px screen
  Given the page loaded on a 720 px wide screen
  When the page finishes loading
  Then the profile window is at the same fixed position as on the desktop

Scenario: Test run has a matchMedia mock
  Given the test setup file `src/test/setup.ts`
  When `npm run test:run` runs
  Then no test fails with "matchMedia is not a function"

Scenario: Sheet test shows the stacked layout
  Given a Sheet rendered with the media query matching
  When the test looks for the element with `data-layout`
  Then the element with `data-layout="stack"` is found

Scenario: Button variant is checked on the rendered class
  Given a Button with `$variant` set to primary or secondary
  When the test reads the rendered class or computed style
  Then the rendered primary and secondary buttons each render a non-empty styled class, and the test checks that the class is present

Scenario: SystemBar renders inside the theme provider
  Given a SystemBar rendered inside ThemeProvider
  When the test renders it
  Then the brand, menu items, time and theme toggle are found

Scenario: useClock shows a locale-proof time
  Given fake timers are on
  When one second passes
  Then the hook returns a HH:MM:SS string that changes

Scenario: Hero test finds the repeated placeholder
  Given Hero renders the `TODO(profile)` text three times
  When the test queries the text
  Then all matches are found and the test passes

## Tasks
- [x] T1 Mount the desktop in `App.tsx` with the system bar clock and the hero — files: src/App.tsx, src/App.test.tsx — done when: `npm run dev` shows the clock and the hero title at http://localhost:5173, and `npm run test:run` passes
- [x] T2 Migrate `SystemBar`, `Window`, `WindowBar` and `Hero` to styled-components and theme tokens — files: src/components/ui/SystemBar.tsx, src/components/ui/Window.tsx, src/components/ui/WindowBar.tsx, src/components/ui/Window.test.tsx, src/components/ui/WindowBar.test.tsx, src/apps/hero/Hero.tsx, src/apps/hero/Hero.test.tsx — done when: `grep -n "className=" src/components/ui/SystemBar.tsx src/components/ui/Window.tsx src/components/ui/WindowBar.tsx src/apps/hero/Hero.tsx` and `grep -n "#[0-9a-fA-F]\{3,8\}"` on the same files return nothing, and `npm run test:run` passes
- [x] T3 Open the profile window on load at a fixed position, with a close button that closes it — files: src/apps/profile/Profile.tsx, src/apps/profile/Profile.test.tsx, src/App.tsx — done when: the test finds the window by its title and controls, the close button hides it, and in `npm run dev` the window opens without dragging and sits to the left of the hero
- [x] T4 Add the fixed bottom dock with a profile icon that reopens the window and three disabled icons — files: src/components/ui/Dock.tsx, src/components/ui/Dock.test.tsx, src/apps/profile/Profile.tsx, src/apps/profile/Profile.test.tsx, src/App.tsx — done when: the test confirms the profile button reopens the window, the Terminal, Chat and Trash buttons are disabled and skipped by Tab, and in `npm run dev` the dock sits at the bottom
- [x] T5 Keep the profile window position and the dock layout on narrow screens — files: src/components/ui/Dock.tsx, src/components/ui/Dock.test.tsx, src/apps/profile/Profile.tsx, src/apps/profile/Profile.test.tsx — done when: in `npm run dev` the profile window keeps its position at 720 px and the dock stays at the bottom without scroll at 360 px and 1280 px, and `npm run test:run` passes
- [x] T6 Add a global matchMedia mock and fix the Sheet test query — files: src/test/setup.ts, src/components/ui/Sheet.test.tsx — done when: `npx vitest run src/components/ui/Sheet.test.tsx` passes, and the setup file defines `window.matchMedia`
- [x] T7 Fix the SystemBar, useClock and Button tests (ThemeProvider wrap, fake timers with hour12 false, class or computed style for `$variant`) — files: src/components/ui/SystemBar.test.tsx, src/components/ui/useClock.test.ts, src/components/ui/Button.test.tsx — done when: `npx vitest run src/components/ui/SystemBar.test.tsx src/components/ui/useClock.test.ts src/components/ui/Button.test.tsx` passes
- [x] T8 Fix the Hero test for the three `TODO(profile)` matches (runs after T2, which edits Hero.test.tsx) — files: src/apps/hero/Hero.test.tsx — done when: `npx vitest run src/apps/hero/Hero.test.tsx` passes and T2 is marked done first

## Ledger
- 2026-12-02 created
- 2026-12-02 rewritten in English; decisions from the user recorded, no open questions
- 2026-12-02 App mounts SystemBar and Hero; App.test.tsx checks h1 by role with profile.headline; Hero section role removed; verifier App.test 2/2 pass
- 2026-12-02 fix tasks T6 to T8 added for the 14 failing tests; decisions D12 to D17 from the user
- 2026-12-02 T2 implemented; verifier 34 pass 14 fail, new regression WindowBar.test.tsx; parked for user decision
- 2026-12-02 T3 built; Profile test 2 pass; lint 0 errors; reviewer approved. Notes for T4: lift isOpen out of Profile.tsx:20 so Dock can reopen
- 2026-12-02 T4 blocked by implementer: needs Profile.tsx outside scope; no files changed
- 2026-12-02 T5 skipped: depends on parked T4
- 2026-12-02 T6 built; Sheet test 2 pass; reviewer approved. Improvements not applied: mockRestore in afterEach (Sheet.test.tsx:18); weak assertion toBeDefined (Sheet.test.tsx:12-14). Out of scope noted: docs/work/0001 deleted, src/apps/profile untracked
- 2026-12-02 T7 test edits done (SystemBar, useClock, Button); parked on Button variant decision; not verified yet
- 2026-12-02 T8 skipped: depends on parked T2
- 2026-12-02 T2 built; reviewer approved. Suite after T2/T3/T6/T7: 47 pass, 3 fail, all in Hero spec (T8). Full-suite done-when waits on T8. Improvements noted: Hero.tsx:28 hardcoded text; SystemBar.tsx:43-56 hardcoded labels
- 2026-12-02 T4 built; tests 5 pass; reviewer approved. Improvements noted: Profile redundant local state when isOpen passed; Dock labels hardcoded pt-BR; Dock.test does not assert 'em breve' text
- 2026-12-02 T5 built; tests 6 pass; reviewer requires changes (narrow-screen test missing, manual checks not run); attempts used 2; parked for user decision
- 2026-12-02 T7 built; tests 11 pass; reviewer blocking (Button Gherkin vs D20) fixed by aligning Gherkin to non-empty class. Improvements noted: useClock cleanup test without assertion; Button test name says Enter but first step is pre-focus
- 2026-12-02 T8 built; Hero test 4 pass; full suite 54 pass 0 fail; reviewer approved. Improvements noted: test name 'Ênfase' not English; matches[2] index fragile
- 2026-12-02 T5 narrow window test added (Profile.test.tsx:44-63); not verified yet; dock narrow test question parked
- 2026-12-02 T5 narrow screens: Profile window test (720/360) and Dock bar test (720/360, style sheet read). verifier 10 pass; reviewer approved, 5 improvements non-blocking (review-T5.md)
