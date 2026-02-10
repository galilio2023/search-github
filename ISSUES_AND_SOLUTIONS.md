# Issues & Solutions Log

This document tracks the technical challenges encountered during the development of **GitStats**, the solutions implemented, and the specific AI prompts used to identify/fix them.

---

## 1. Brittle Username Extraction
**Issue:**
The application originally derived the user's handle (e.g., `@quincylarson`) by splitting the GitHub profile URL string. This is fragile; if GitHub changes their URL structure, the app breaks.

**AI Prompt:**
> "Deriving the username by splitting the url is brittle and might break if GitHub's URL structure changes. A more robust approach would be to fetch the login field (which corresponds to the username) directly from the GraphQL API."

**Solution:**
*   **Action:** Updated GraphQL query to fetch `login` directly.
*   **Implementation:** Added `login` to `GET_USER` query and `User` type; passed it to `UserCard`.

---

## 2. Unsafe LocalStorage Parsing
**Issue:**
The "Smart Search" feature loaded recent searches using `JSON.parse()` without error handling. Corrupted local storage data would crash the app.

**AI Prompt:**
> "The JSON.parse(saved) call is not wrapped in a try...catch block. If the data in localStorage for the key github_recent_searches becomes corrupted... this will cause a runtime error."

**Solution:**
*   **Action:** Wrapped parsing in `try...catch`.
*   **Implementation:** Added error logging and a fallback to reset data if parsing fails.

---

## 3. Misleading "GitHub API" Link
**Issue:**
The header link labeled "GitHub API" pointed to the generic `github.com` homepage instead of technical documentation.

**AI Prompt:**
> "The 'GitHub API' link currently points to the GitHub homepage, which could be misleading... Consider pointing this link to the GitHub GraphQL API documentation."

**Solution:**
*   **Action:** Updated URL.
*   **Implementation:** Changed href to `https://docs.github.com/en/graphql`.

---

## 4. Chart Label Truncation
**Issue:**
Repository names in charts were truncated at 10 characters, making them hard to read.

**AI Prompt:**
> "The current tick formatter for the Y-axis truncates repository names to 10 characters... A slightly longer truncation length, like 15 characters, could improve readability."

**Solution:**
*   **Action:** Increased truncation limit.
*   **Implementation:** Updated `tickFormatter` in `PopularRepos.tsx` to 15 chars.

---

## 5. Unused Imports & Variables (Build Failure)
**Issue:**
The build failed due to TypeScript linting errors (`TS6133`) regarding unused variables and imports.

**AI Prompt:**
> "this fromvercel src/components/charts/ForkedRepos.tsx(37,35): error TS6133: 'entry' is declared but its value is never read... Error: Command 'npm run build' exited with 2"

**Solution:**
*   **Action:** Code cleanup.
*   **Implementation:** Replaced unused map parameters with `_` and removed unused imports like `Eye`.

---

## 6. Scrollbar Consistency
**Issue:**
The app used native browser scrollbars, leading to inconsistent UI across OSs.

**AI Prompt:**
> "This ScrollArea implementation is a simple wrapper... it would be more consistent and visually appealing to use the full-featured ScrollArea component [from shadcn/ui]."

**Solution:**
*   **Action:** Implemented Radix UI ScrollArea.
*   **Implementation:** Updated `scroll-area.tsx` to use `@radix-ui/react-scroll-area` primitives.

---

## 7. Large Bundle Size Warning
**Issue:**
Vite warned that the main chunk was >500kB, affecting load performance.

**AI Prompt:**
> "vite v5.4.11 building for production... (!) Some chunks are larger than 500 kB after minification. Consider using dynamic import() or manualChunks..."

**Solution:**
*   **Action:** Code Splitting.
*   **Implementation:** Configured `manualChunks` in `vite.config.ts` to separate vendor, recharts, and UI libraries.

---

## 8. Build Error: Missing Module
**Issue:**
Build failed because `react-router-dom` was referenced in `vite.config.ts` but not installed.

**AI Prompt:**
> "x Build failed... Could not resolve entry module 'react-router-dom'..."

**Solution:**
*   **Action:** Removed invalid reference.
*   **Implementation:** Removed `react-router-dom` from the `vendor` chunk configuration.

---

## 9. Layout Width Inconsistency
**Issue:**
The production deployment looked "stretched" and too big compared to the local development version, likely due to the container width being too wide (`max-w-7xl`) for the amount of content.

**AI Prompt:**
> "when we deploy the page make much bigger the layout bigger all thing is big in my local when i in local host it look more small and alined to the center"

**Solution:**
*   **Action:** Tightened the layout.
*   **Implementation:** Changed the main container class from `max-w-7xl` (1280px) to `max-w-5xl` (1024px) in `App.tsx` to keep content centered and compact.

---

## 10. Poor Error & Empty State Handling
**Issue:**
When a user was not found or an API error occurred, the app displayed a plain, unstyled text message (e.g., "User not found"), which broke the immersion and looked unprofessional.

**AI Prompt:**
> "i ask you some thing when the page is emprt if when we query the wrong username or any thng else the state the page have empty state"

**Solution:**
*   **Action:** Created dedicated UI states.
*   **Implementation:** Updated `UserProfile.tsx` to return styled components with icons (`AlertCircle`) and helpful messages for both "User Not Found" and "API Error" scenarios.
