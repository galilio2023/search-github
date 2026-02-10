# Issues & Solutions Log

This document tracks the technical challenges encountered during the development of **GitStats** and the solutions implemented to resolve them.

---

## 1. Brittle Username Extraction
**Issue:**
The application originally derived the user's handle (e.g., `@quincylarson`) by splitting the GitHub profile URL string (e.g., `url.split('/').pop()`).
*   *Risk:* This is fragile. If GitHub changes their URL structure (e.g., to `/users/quincylarson`), the app would break or display incorrect data.

**Solution:**
*   **Action:** Updated the GraphQL query to fetch the `login` field directly from the GitHub API.
*   **Implementation:**
    1.  Added `login` to `GET_USER` in `queries.ts`.
    2.  Updated the `User` type definition in `types.ts`.
    3.  Passed the `login` prop explicitly to the `UserCard` component.
*   *Result:* The username is now 100% accurate and independent of URL formatting.

---

## 2. Unsafe LocalStorage Parsing
**Issue:**
The "Smart Search" feature loaded recent searches using `JSON.parse(localStorage.getItem(...))` without any error handling.
*   *Risk:* If the data in `localStorage` became corrupted (e.g., a user manually edited it or a browser glitch occurred), the app would crash with a runtime error upon loading.

**Solution:**
*   **Action:** Wrapped the parsing logic in a `try...catch` block.
*   **Implementation:**
    *   If parsing fails, the app catches the error, logs it to the console, and safely resets the state to an empty array.
    *   Added a validation check (`Array.isArray()`) to ensure the parsed data is actually a list.
*   *Result:* The app is now crash-proof against corrupted local data.

---

## 3. Misleading "GitHub API" Link
**Issue:**
The header contained a link labeled "GitHub API" that pointed to `github.com` (the homepage).
*   *Risk:* Users expecting technical documentation were confused by landing on the sign-up page.

**Solution:**
*   **Action:** Updated the URL to the specific documentation page.
*   **Implementation:** Changed the `href` to `https://docs.github.com/en/graphql`.
*   *Result:* Improved developer experience (DX) and professional polish.

---

## 4. Chart Label Truncation
**Issue:**
The "Popular Repos" chart truncated repository names at 10 characters.
*   *Risk:* Many repository names are longer than 10 characters (e.g., `react-router`), making the chart labels unreadable or ambiguous.

**Solution:**
*   **Action:** Increased the truncation limit.
*   **Implementation:** Updated the `tickFormatter` in `PopularRepos.tsx` to truncate at **15 characters**.
*   *Result:* Better readability while maintaining a clean layout.

---

## 5. Unused Imports & Variables
**Issue:**
The build process (`npm run build`) failed due to TypeScript errors (`TS6133`) regarding unused variables (e.g., `entry` in map functions, unused icons).
*   *Risk:* Prevents deployment and indicates messy code.

**Solution:**
*   **Action:** Cleaned up the codebase.
*   **Implementation:**
    *   Replaced unused map parameters with `_`.
    *   Removed unused imports (e.g., `Eye` icon).
*   *Result:* Clean build and zero linting errors.

---

## 6. Scrollbar Consistency
**Issue:**
The repository list used a native browser scrollbar (`overflow: auto`), which looked inconsistent across different operating systems (Windows vs. Mac).

**Solution:**
*   **Action:** Implemented a custom `ScrollArea` component.
*   **Implementation:** Used `@radix-ui/react-scroll-area` to create a themed, cross-browser compatible scrollbar that matches the app's design language.
*   *Result:* A polished, native-app-like feel on all devices.

---

## 7. Large Bundle Size Warning
**Issue:**
During the build process (`npm run build`), Vite warned that the main chunk was larger than 500kB (approx. 830kB).
*   *Risk:* Large initial bundles slow down the "Time to Interactive" (TTI) for users, especially on slower networks.

**Solution:**
*   **Action:** Implemented Code Splitting (Manual Chunks).
*   **Implementation:** Updated `vite.config.ts` to split the bundle into logical chunks:
    *   `vendor`: React core libraries.
    *   `recharts`: The heavy charting library.
    *   `apollo`: GraphQL logic.
    *   `ui`: Shadcn/Radix UI components.
*   *Result:* The browser can now load these smaller files in parallel, improving load performance and caching efficiency.

---

## 8. Build Error: Missing Module
**Issue:**
The build failed with `Could not resolve entry module "react-router-dom"`.
*   *Cause:* The `vite.config.ts` manual chunks configuration included `react-router-dom` in the `vendor` chunk, but this library was not installed in the project.

**Solution:**
*   **Action:** Removed the invalid reference.
*   **Implementation:** Updated `vite.config.ts` to remove `react-router-dom` from the `vendor` chunk array.
*   *Result:* The build process completes successfully.
