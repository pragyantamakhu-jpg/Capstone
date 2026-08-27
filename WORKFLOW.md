# Workflow Drill: Vague vs. Precise Prompting

## Setup
Feature: Account settings form (name, email, password, theme, notification toggles)
Round 1 branch: `drill/round1vague`
Round 2 branch: `drill/round2-precise`
Tool: GitHub Copilot Agent mode (VS Code)

## Round 1 — Vague Prompt
Prompt: "Make a settings form with validation"
Result: Built entirely inline in `App.jsx`. Validation runs only on submit, no per-field
feedback until then. No accessibility attributes anywhere. Submit button has no `disabled`
state, so nothing stops double-submitting. Zero tests written.

## Round 2 — Precise Prompt
Prompt: gave explicit fields, validation rules, an accessibility requirement (labels,
aria-invalid, aria-describedby), an edge-case list (empty submit, whitespace-only input,
double-submit), and an example input/output pair. Asked it to plan first, then write the
component, then write and run tests.
Result: Extracted into a reusable `SettingsForm.jsx` + `SettingsForm.css`, plus a 4-test
`SettingsForm.test.jsx`. Took noticeably longer up front, including a messy detour where
the agent got stuck misdiagnosing a "duplicate React install" problem and tried several
unnecessary reinstalls before I intervened and skipped them.

## Correctness
Round 1's `validateForm` only runs inside `handleSubmit`; there is no `onBlur` handler
anywhere in the file. Round 2 calls `validateField` on every input's `onBlur`, so errors
appear as soon as a field is touched, matching what I asked for.

## Accessibility
Round 1 has zero `aria-*` attributes in the entire form; errors render as plain `<small>`
tags with no link back to their input. Round 2 gives every input
`aria-invalid={errors.x ? "true" : undefined}` and `aria-describedby` pointing at the
matching error `<p id="...">`. Confirmed by grepping the diff for `aria-`: 0 matches in
round 1's block, 6 in round 2's.

## Edge cases
Round 1's submit button has no `disabled` attribute at all — nothing stops rapid
double-submit. Round 2 adds `disabled={isInvalid || isSubmitting}` with a real
`isSubmitting` state and a try/finally around the async submit call.

## Review effort
Round 1 took under 2 minutes but shipped with no way to catch the double-submit gap short
of manual testing. Round 2 took much longer overall — the precise prompt itself, then a
long detour where Copilot's agent looped on a phantom duplicate-React-install theory and
tried reinstalling dependencies into a nonexistent nested folder path before I stepped in
and made it run the test directly. Net effort was higher for round 2, but it caught two
real bugs I would not have found by reading the code alone.

## AI mistakes I caught
1. Round 2's first test run failed with "multiple elements with role button" — not a
   component bug, but a missing `afterEach(cleanup)` in the test setup file, so previous
   tests' DOM wasn't cleared between runs. Adding cleanup fixed all 4 tests.
2. Round 2 left the entire original Vite starter template (hero image, docs/social links,
   ~90 lines) commented out inside `App.jsx` instead of deleting it — dead code that would
   get flagged in any real review.

## Takeaway
The vague prompt produced something that looked done but silently failed two requirements
(accessibility, double-submit) that only became visible once I specified and tested for
them. The precise prompt's extra time went mostly into steering the agent out of a bad
diagnostic loop and catching a test-hygiene bug — not into the actual component logic,
which the plan-first step got right on the first pass.