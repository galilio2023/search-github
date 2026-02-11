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

---

## 11. Layout Corruption from Long Content
**Issue:**
Extremely large numbers (e.g., 10,000,000 followers) or long text strings (e.g., long bios or names) were breaking the layout of `StatsCard` and `UserCard`, causing overflow or misalignment.

**AI Prompt:**
> "the data inside the stats card if the data is bigger the it not fit in the card also the sidebar have this issue... it still corupted try another approch to fix"

**Solution:**
*   **Action:** Implemented robust truncation and number formatting.
*   **Implementation:**
    1.  Created `formatLargeNumber` utility (e.g., converts `2500000` to `2.5M`).
    2.  Applied CSS `truncate`, `min-w-0`, and `flex-1` to text containers to force ellipsis (`...`) instead of overflow.
    3.  Added `title` attributes to truncated elements so users can see the full content on hover.

---

## 12. Code Duplication in Error States
**Issue:**
The "User Not Found" and "API Error" states in `UserProfile.tsx` had nearly identical JSX code, leading to duplication and harder maintenance.

**AI Prompt:**
> "The UI for the error state and the 'User Not Found' state are very similar. To improve maintainability... consider creating a reusable EmptyState or Alert component..."

**Solution:**
*   **Action:** Component Refactoring.
*   **Implementation:** Created a reusable `EmptyState` component within `UserProfile.tsx` that accepts `icon`, `title`, and `description` props, reducing code duplication.

---

## 13. Truncated Text UX Improvement (Floating Tooltips)
**Issue:**
While truncation fixed the layout, it hid information. A simple "expand on hover" approach caused layout shifts (jitter) when the text expanded, pushing other elements around.

**AI Prompt:**
> "but let describe something when we hover the state change and the three dots gone and the word appear but in some time the leters hit the end of component boundry... we can make it like the z-index float or fixed on the top of the component"

**Solution:**
*   **Action:** Floating Overlay / Tooltips.
*   **Implementation:**
    *   **StatsCard:** Implemented an absolute positioned overlay (`z-50`) that appears on hover, showing the full text *on top* of the card without affecting the layout flow.
    *   **UserCard:** Added custom tooltip-style popups (`absolute -top-8`) for truncated list items (Location, Company, etc.) to show full details cleanly.

---

## 14. Sidebar Height & Scrolling Behavior
**Issue:**
The User Profile sidebar (`UserCard`) was stretching to match the full height of the main content area (default CSS Grid behavior), leaving a lot of empty whitespace at the bottom. Additionally, when scrolling down to view charts, the user info would disappear.

**AI Prompt:**
> "i ask for the usercard why it have the full hight of the total page or for consistency if any nice approch we can update"

**Solution:**
*   **Action:** Sticky Sidebar.
*   **Implementation:**
    1.  Added `items-start` to the grid container to prevent vertical stretching.
    2.  Applied `lg:sticky lg:top-24` to the sidebar column. This keeps the profile card fixed in view while the user scrolls through the repository data, improving UX.
