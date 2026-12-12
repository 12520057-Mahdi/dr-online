# Dr. Online

**Dr. Online** is a responsive React web application where **doctors and patients** register as users, **doctors share recent studies** about diseases, and **doctors and patients discuss health topics together** in a forum.

> CSCI426 – Advanced Web Programming · Project Phase 1 (Frontend) · Lebanese International University
> Developed by **Mahdi Bassam Haidar**

---

## Features

| Feature | Description |
|---|---|
| Register / Login | Users register as a **Patient** or a **Doctor** (doctors choose a specialty). |
| Recent studies | Doctors publish studies about a disease; everyone can read them. |
| Search, filter, sort | Search studies and topics by keyword, filter by specialty, sort by date. |
| Dynamic pages | `/studies/:id` and `/forum/:id` load content based on the URL. |
| Discussion forum | Logged-in users start topics and reply; doctor replies get a verified badge. |
| Role-based UI | Only doctors see "Publish a study"; visitors are asked to log in before posting. |
| Dark / light mode | Saved in `localStorage` and restored on the next visit. |
| Responsive design | Works on desktop, tablet and mobile (hamburger menu under 900px). |

## Pages

| Page | Route |
|---|---|
| Home | `/` |
| Studies | `/studies` |
| Study details (dynamic) | `/studies/:id` |
| Forum | `/forum` |
| Topic details (dynamic) | `/forum/:id` |
| Services | `/services` |
| About | `/about` |
| Contact | `/contact` |
| Login / Register | `/login` |
| Not found | any other URL |

## Technologies

- **React 18** (Create React App)
- **React Router v6** – `BrowserRouter`, `Routes`, `Route`, `Link`, `NavLink`, `useParams`, `useNavigate`, `useLocation`
- **React Hooks** – `useState`, `useEffect`, `useContext`
- **Context API** – `AuthContext` (current user) and `DataContext` (studies and topics)
- **JSON** – starting data in `src/data`
- **localStorage** – saves users, studies, topics, messages and theme (no backend in Phase 1)
- **MUI Icons** (`@mui/icons-material`)
- **Plain CSS** – one file per page/component, CSS variables for theming, media queries for responsiveness
- **Git & GitHub**, deployed on **Vercel**

## Project structure

```
src/
  App.js              routes + providers + theme
  index.js            entry point
  components/         NavBar, Footer, StudyCard, TopicCard, Avatar, RoleBadge, PageHeader, ScrollToTop
  pages/              Home, About, Services, Studies, StudyDetails, Forum, TopicDetails, Contact, Login, NotFound
  context/            AuthContext.js, DataContext.js
  data/               doctors.json, studies.json, topics.json, specialties.js
  styles/             CSS file for each page / component
  utils/storage.js    localStorage + date helpers
  assets/             logo
```

## Setup instructions

Requirements: [Node.js](https://nodejs.org/) (LTS) and npm.

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/dr-online.git
cd dr-online

# 2. Install the dependencies
npm install

# 3. Run in development mode (opens http://localhost:3000)
npm start

# 4. Build for production
npm run build
```

### Demo accounts

| Role | Email | Password |
|---|---|---|
| Doctor | karim@dronline.com | doctor123 |
| Patient | patient@dronline.com | patient123 |

You can also click the **Doctor** / **Patient** buttons on the login page to fill them in. To reset all data, clear the site's localStorage in the browser DevTools (Application → Local Storage).

## Deployment

The project is deployed on **Vercel**: https://dr-online-tan.vercel.app

`vercel.json` redirects every route to `index.html`, so refreshing a page like `/studies/3` works. (`public/_redirects` does the same on Netlify.)

## Screenshots

### Home
![Home](screenshots/home.png)

### Studies
![Studies](screenshots/studies.png)

### Study details (dynamic page)
![Study details](screenshots/study-details.png)

### Forum
![Forum](screenshots/forum.png)

### Topic details (dynamic page)
![Topic details](screenshots/topic-details.png)

### Login / Register
![Login](screenshots/login.png)

### Contact
![Contact](screenshots/contact.png)

### Dark mode
![Dark mode](screenshots/dark-mode.png)

### Mobile
<p>
  <img src="screenshots/mobile-studies.png" width="260" alt="Mobile studies" />
  <img src="screenshots/mobile-menu.png" width="260" alt="Mobile menu" />
</p>

## Limitations (Phase 1)

- There is no backend: accounts and posts are stored in the browser's `localStorage`, so they are only visible on the same browser, and passwords are not encrypted. This is for demonstration only.
- The medical content is sample data written for the project and is not medical advice.

Phase 2 will replace `localStorage` with a real backend API and database.
