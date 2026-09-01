# Debugging Guide

## Purpose

Provide practical debugging techniques, tools, and troubleshooting steps for common issues encountered during development and runtime.

## Verify the Environment First

- **Vite Dev Server:** Check the terminal output when running `pnpm dev`. Ensure no compile-time errors or missing modules are reported.
- **Environment Variables:** Verify that `VITE_API_BASE_URL` in `.env.local` is pointing to the correct API host. Remember Vite requires variables to be prefixed with `VITE_` to be exposed to the client bundle.
- **Backend Availability & CORS:** If API calls fail immediately, verify the backend service is running and that its CORS configuration allows origin `http://localhost:5173` (or your active Vite dev port).

## Diagnostic Tools

1. **React Developer Tools:**
   - Inspect the component tree and verify props passed to feature components.
   - Trace hook states in container components.
2. **TanStack Query Devtools:**
   - Inspect active query keys (e.g. `["app-status"]`).
   - Monitor cache state (`fresh`, `fetching`, `stale`, `inactive`).
   - Trigger manual refetches to test cache invalidation behavior.
3. **Browser Network Tab:**
   - Verify request URL, HTTP method, and query parameters.
   - Inspect payload headers (`Content-Type: application/json`).
   - Check response status code and JSON envelope body.
4. **Vite Terminal & Browser Console:**
   - Check the terminal for Vite HMR (Hot Module Replacement) updates.
   - Check the browser console for unhandled promise rejections or React ErrorBoundary logs.

## Common Failure Modes & Solutions

| Symptom | Probable Cause | Solution |
|---|---|---|
| API requests fail with CORS error in console | Backend does not allow the frontend origin | Configure backend CORS to allow `http://localhost:5173` (with credentials if cookies/auth used). |
| 404 Not Found on refreshing deep routes in production | Web server not configured for SPA client routing | Configure Nginx/Vercel/Cloudflare rewrite rule to serve `/index.html` for all unknown routes (`try_files $uri /index.html;`). |
| Import alias `@/...` fails to resolve | Path alias missing in Vite or TypeScript config | Verify `@` mapping in both `vite.config.ts` (`resolve.alias`) and `tsconfig.json` (`compilerOptions.paths`). |
| Tailored styling or colors missing in UI | Token missing or incorrect class name | Ensure semantic tokens are defined in `src/index.css` `@theme inline` and verify Tailwind v4 is imported correctly. |
| React state resets unexpectedly on edit | Fast Refresh boundary broken | Ensure component files only export React components as default or named exports without non-component side effects. |
| API call returns `ApiError` with unexpected status | Backend route changed or contract mismatch | Compare `src/lib/api/endpoints.ts` with backend route definitions and inspect network response payload. |
| Loading spinner stuck indefinitely | Query promise never resolves or rejected silently | Check network tab to ensure backend returned a response; verify TanStack Query hook is not configured with an infinite delay. |
