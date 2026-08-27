## Testing
- Every test setup file must call `cleanup()` in `afterEach` (via
  `@testing-library/react`) — without it, DOM from previous tests leaks
  into later ones and causes false "multiple elements found" failures.

## Forms
- Submit buttons must have a `disabled` state tied to both validation
  and an `isSubmitting` flag — never allow double-submit.
- Every input must have `aria-invalid` and `aria-describedby` wired to
  its error message when invalid — not just a visible error text.