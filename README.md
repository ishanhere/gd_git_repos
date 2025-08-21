# GoDaddy Repositories Explorer

A Next.js app for browsing GoDaddy's public GitHub repositories.

## 🚀 Basic Installation & Run Instructions

1. **Clone the repository:**

   ```
   git clone https://github.com/ishanhere/gd_git_repos
   cd gd_git_repos
   ```

2. **Install dependencies:**

   ```
   npm install
   ```

   _(or use `yarn install` if preferred)_

3. **Run the development server:**

   ```
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Build for production:**
   ```
   npm run build
   npm start
   ```

---

## 🧰 Notes on Library Choices

- **Next.js:** Provides server-side rendering and API integration out-of-the-box, making it easy to build scalable React apps.
- **React:** The core UI framework for building components.
- **Tailwind CSS:** Chosen for rapid and consistent styling using utility classes; offers flexibility without writing custom CSS for most layout and design needs.
- **Lucide-react:** Offers modern, consistent iconography.
- **prop-types:** Simple, runtime prop validation in React components. It’s helpful for catching bugs early, especially in JS (non-TS) projects.
- **Jest + React Testing Library:** For clear, maintainable component and API testing, focusing on user-centered interactions and behavior.

---

## ⏳ Simplifications / Time Constraints

- **Pagination:** Not implemented; all repositories are loaded and filtered client-side.
- **Advanced Error Handling:** Basic error states and retry messages are included, but not full-feature error boundary solutions.
- **API Authentication:** Uses GitHub's public API without authentication, meaning you're subject to low rate limits as a guest.
- **Accessibility (a11y):** Basic ARIA and keyboard navigation are provided by default Tailwind/React, but not manually enhanced.
- **UI/UX Flourishes:** Minimal custom animation and branding for simplicity.
- **No Caching:** Each page load fetches repositories fresh from GitHub.
- **Mobile Responsiveness:** Layout is responsive with Tailwind, but not exhaustively tested for all devices.

---

If you need more installation or extension steps, or want to swap out any libraries, check the comments in the files for quick modifications.
