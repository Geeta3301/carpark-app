# ParkEase – Car Park Booking App

**Module:** C304 Cloud App Development  
**Assessment:** CA1 – Frontend Solution Proposal and Prototype  
**Team:** [Student 1 Name (ID)], [Student 2 Name (ID)], [Student 3 Name (ID)]  
**GitHub repository:** [paste link here] (lecturer added as collaborator)

---

## Table of Contents

1. [Setup and Run Instructions](#1-setup-and-run-instructions)
2. [Problem Statement, Target Users and User Needs](#2-problem-statement-target-users-and-user-needs)
3. [Feature List and Page/Navigation Description](#3-feature-list-and-pagenavigation-description)
4. [Component Tree](#4-component-tree)
5. [Mock Data and Planned Backend Data Entities](#5-mock-data-and-planned-backend-data-entities)
6. [Planned API Endpoints for CA2](#6-planned-api-endpoints-for-ca2)
7. [Teamwork Distribution and Individual Contribution Evidence](#7-teamwork-distribution-and-individual-contribution-evidence)
8. [GitHub Insights](#8-github-insights)
9. [Screenshots](#9-screenshots)
10. [Known Limitations and Planned Improvements](#10-known-limitations-and-planned-improvements)
11. [AI Use Acknowledgement](#11-ai-use-acknowledgement)

---

## 1. Setup and Run Instructions

**Prerequisites:** Node.js 18 or later, and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm start
```

The app opens at **http://localhost:3000**.

To create a production build: `npm run build`

**Tech stack:** React 19, React Router (`react-router-dom` v7), `lucide-react` (icons), Create React App (`react-scripts`), plain CSS (one stylesheet per page/component).

**Trying out both roles:** there is no login in CA1. Click the **profile icon** in the header and choose **User View** or **Admin View** to switch roles. The app starts in the driver view.

---

## 2. Problem Statement, Target Users and User Needs

### Problem statement
During peak hours, car parks suffer from congestion and illegal parking because there is no optimised, enforced tracking of slots. Drivers circle car parks looking for a free lot, which adds to traffic and wastes time. An app that tracks car park capacity and lets drivers secure a slot in advance can reduce this.

**Domain:** Service booking, queue, or appointment management / Resource and facility tracking.

### Target users
| User | Description |
|---|---|
| **Drivers (end users)** | People who need to find and reserve a parking slot before they travel. |
| **Administrators (service providers)** | Car park operators who manage listings, capacity and pricing. |

### User needs
**Drivers need to:**
- See which car parks have free slots, and compare price and location.
- Search and filter car parks (by name, area, availability, price).
- Book a specific slot for a date and time in advance, and avoid clashes.
- View, filter and cancel their bookings.
- Receive notifications (booking confirmations, reminders, availability).

**Administrators need to:**
- Create, update and remove car park listings.
- See how many sites and how much total capacity they manage.
- (Planned) See occupancy and congestion insights to adjust pricing in peak hours.

### Why a web app?
- Drivers can check availability and book from any phone or laptop without installing anything.
- Availability and bookings must be **shared and up to date** between many drivers and the operator, which needs a central server and database (CA2 backend).
- Admins need a dashboard they can open from any device.

---

## 3. Feature List and Page/Navigation Description

### Implemented in CA1 (working in the prototype)

**Driver features**
- Home page with hero search bar (name + area) and a preview of car parks.
- Explore page with text search, area dropdown, "available slots only" checkbox, sorting (name / lowest price / most available), result count and an empty state with a **Clear Filters** button.
- Car park cards with a favourite (♡/♥) toggle and a **View Details** modal showing address, area, lots and fee, plus a live availability indicator.
- **Book Parking** from the modal (disabled with "Fully Occupied" when no lots are left).
- My Bookings page with a booking form, status filter (All / Confirmed / Cancelled), booking cards, and **Cancel Booking** for confirmed bookings.
- Booking form validation: required fields, no past dates, end time after start time, opening-hours check, and double-booking (slot clash) check, with inline error messages and a success message.
- Notifications page with unread "New" badges and an empty state.
- Contact page.

**Admin features**
- Admin Control Panel with metric cards (total sites, total parking capacity).
- Add, edit and delete car parks through a validated form (required fields, valid rate, whole-number lots, available ≤ total) and a delete confirmation.
- Empty state when there are no car parks.

### Planned for later (not yet implemented)
- QR code / booking pass for entry.
- Live traffic and navigation to the booked slot (Google Maps).
- Live occupancy dashboard and congestion insights for admins.
- Admin tools to assign temporary slots and send maintenance alerts to users.
- Peak-hour dynamic pricing.
- Login/authentication and real-time data (CA2).

### Page / navigation structure

Routing is implemented with React Router (`BrowserRouter`, `Routes`, `Route`, `NavLink`).

| Route | Page component | Who sees it | Purpose |
|---|---|---|---|
| `/` | `Home` | Driver (Admin view shows `AdminHome` at the same route) | Landing page, quick search, car park preview |
| `/explore` | `Explore` | Driver | Browse, search, filter and sort all car parks |
| `/bookings` | `Bookings` | Driver | Create, filter and cancel bookings |
| `/notifications` | `Notifications` | Driver | View notifications |
| `/contact` | `Contact` | All | Contact details |

### User flow

```mermaid
flowchart TD
    A[Open app] --> B{Role?}
    B -- Driver --> C[Home]
    B -- Admin --> Z[Admin Control Panel]

    C -->|Search| C
    C -->|View All Car Parks| D[Explore]
    C -->|View Details| M[Car Park Details Modal]
    D -->|Search / filter / sort| D
    D -->|View Details| M
    M -->|Book Parking| E[Booking created]
    E --> F[My Bookings]
    C -->|Header / footer nav| F
    F -->|Fill booking form + validation| F
    F -->|Filter by status / Cancel| F
    C -->|Bell icon| N[Notifications]
    C -->|Footer nav| K[Contact]

    Z -->|Add / Edit| ZF[Car park form + validation]
    ZF --> Z
    Z -->|Delete + confirm| Z
```

---

## 4. Component Tree

```
index.jsx
└── App.jsx                         (state: bookings, role, carParks)
    └── BrowserRouter / Routes
        │
        ├── "/"  Home                (state: searchFilters)
        │   ├── role === "admin" → AdminHome
        │   │     ├── Header
        │   │     ├── (metric cards, add/edit form, car park table)
        │   │     └── Footer
        │   └── role === "user"
        │         ├── Header
        │         ├── SearchBar
        │         ├── CarParkCard  ×N  (includes details modal)
        │         └── Footer
        │
        ├── "/explore"  Explore      (state: searchTerm, selectedArea, availableOnly, sortBy)
        │   ├── Header
        │   ├── CarParkCard  ×N
        │   └── Footer
        │
        ├── "/bookings"  Bookings    (state: bookingList, selectedStatus)
        │   ├── Header
        │   ├── BookingForm          (state: form fields, errors, successMessage)
        │   ├── CategoryFilter
        │   ├── BookingCard  ×N
        │   └── Footer
        │
        ├── "/notifications"  Notifications
        │   ├── Header
        │   └── (notification list)
        │   └── Footer
        │
        └── "/contact"  Contact
            ├── Header
            ├── (contact cards)
            └── Footer
```

### Component responsibilities

| Component | Type | Responsibility | Key props |
|---|---|---|---|
| `App` | Root | Holds shared state (`bookings`, `role`, `carParks`) and defines routes | – |
| `Header` | Shared | Logo, navigation links, notification bell, role-switch dropdown | `role`, `setRole` |
| `Footer` | Shared | Icon navigation to main pages | – |
| `SearchBar` | Reusable | Search form (name, area, date, time) that returns filters to the parent | `onSearch` |
| `CarParkCard` | Reusable | Displays one car park, favourite toggle, details modal, book button | `carPark`, `onBook` |
| `CategoryFilter` | Reusable | Row of filter buttons with an active state | `options`, `activeFilter`, `setActiveFilter` |
| `BookingForm` | Feature | Controlled booking form with validation and feedback | `onAddBooking`, `existingBookings`, `currentUserId`, `carParks`, `parkingSlots` |
| `BookingCard` | Reusable | Displays one booking with a status badge and cancel button | `booking`, `carParkName`, `slotNumber`, `onCancel` |

### How the CA1 technical requirements are met

| Requirement | Where |
|---|---|
| Components with clear responsibilities | `src/components/*`, `src/pages/*` |
| Props passing data/functions | `CarParkCard`, `BookingCard`, `CategoryFilter`, `SearchBar`, `Header`, `AdminHome` |
| State for changing data | Filters in `Explore`; `bookingList` / `selectedStatus` in `Bookings`; form fields in `BookingForm` and `AdminHome`; `role` and `carParks` in `App` |
| Form with validation / feedback | `BookingForm` (inline errors + success message), `AdminHome` car park form (error banner) |
| List rendered from an array of objects | `carParks.map` (cards), `bookings.map` (booking cards), `notifications.map`, admin table rows |
| Conditional rendering | Admin vs driver view, empty states (no car parks / bookings / notifications), "Fully Occupied", "Cancel" only on confirmed bookings, modal open/close, "New" badge |

---

## 5. Mock Data and Planned Backend Data Entities

Mock data is stored in `src/data/` and mirrors the tables planned for the CA2 database. Records are linked by ID, as they will be in the backend.

| File | Entity | Description |
|---|---|---|
| `users.js` | User | A driver (John Tan) and an admin (May Lee) |
| `carParks.js` | CarPark | 8 Singapore car parks (Woodlands, Sembawang, Bukit Merah, Queenstown, Commonwealth), including one that is full |
| `parkingSlots.js` | ParkingSlot | Slots per car park with floor, type (`regular` / `handicapped`) and occupancy |
| `bookings.js` | Booking | Bookings linking a user, car park and slot, with `confirmed` / `cancelled` status |
| `notifications.js` | Notification | Notifications per user with read/unread state |

### Planned data entities

**User**
| Field | Type | Notes |
|---|---|---|
| userId | number (PK) | |
| name | string | |
| email | string | unique |
| phone | string | |
| vehicleNumber | string | |
| role | `"user"` \| `"admin"` | |
| passwordHash | string | added in CA2 for authentication |

**CarPark**
| Field | Type | Notes |
|---|---|---|
| id | number (PK) | |
| name | string | |
| location | string | full address |
| area | string | used for filtering |
| availableLots | number | derived from slots in CA2 |
| totalLots | number | |
| price | number | rate per hour (SGD) |
| image | string | image URL |
| openingTime / closingTime | string (HH:mm) | used for booking validation |

**ParkingSlot**
| Field | Type | Notes |
|---|---|---|
| slotId | number (PK) | |
| carParkId | number (FK → CarPark) | |
| slotNumber | string | e.g. "A1" |
| floor | number | |
| isOccupied | boolean | |
| slotType | `"regular"` \| `"handicapped"` | |

**Booking**
| Field | Type | Notes |
|---|---|---|
| bookingId | number (PK) | |
| userId | number (FK → User) | |
| carParkId | number (FK → CarPark) | |
| slotId | number (FK → ParkingSlot) | |
| date | string (YYYY-MM-DD) | |
| startTime / endTime | string (HH:mm) | |
| status | `"confirmed"` \| `"cancelled"` | |

**Notification**
| Field | Type | Notes |
|---|---|---|
| notificationId | number (PK) | |
| userId | number (FK → User) | |
| title / message | string | |
| receivedAt | string / datetime | |
| isRead | boolean | |

**Relationships:** a User has many Bookings and Notifications; a CarPark has many ParkingSlots and Bookings; a ParkingSlot has many Bookings (at different times).

---

## 6. Planned API Endpoints for CA2

Base path: `/api`. Endpoints marked 🔒 require login; 🛡️ require the admin role.

### Authentication
| Method | Path | Purpose | Request body | Response |
|---|---|---|---|---|
| POST | `/auth/register` | Create a driver account | `{ name, email, phone, vehicleNumber, password }` | `{ user, token }` |
| POST | `/auth/login` | Log in | `{ email, password }` | `{ user, token }` |
| GET 🔒 | `/users/me` | Get the logged-in user's profile | – | `{ user }` |

### Car parks
| Method | Path | Purpose | Request body / query | Response |
|---|---|---|---|---|
| GET | `/carparks` | List car parks | query: `search`, `area`, `availableOnly`, `sort` | `[CarPark]` |
| GET | `/carparks/:id` | Get one car park | – | `CarPark` |
| POST 🛡️ | `/carparks` | Create a car park | `{ name, location, area, price, totalLots, availableLots, image }` | created `CarPark` |
| PUT 🛡️ | `/carparks/:id` | Update a car park | same fields as above | updated `CarPark` |
| DELETE 🛡️ | `/carparks/:id` | Delete a car park | – | `{ message }` |

### Parking slots
| Method | Path | Purpose | Request body / query | Response |
|---|---|---|---|---|
| GET | `/carparks/:id/slots` | List slots of a car park | query: `available`, `date`, `startTime`, `endTime` | `[ParkingSlot]` |
| PATCH 🛡️ | `/slots/:slotId` | Update slot status (e.g. maintenance) | `{ isOccupied }` | updated `ParkingSlot` |

### Bookings
| Method | Path | Purpose | Request body / query | Response |
|---|---|---|---|---|
| GET 🔒 | `/bookings` | List the logged-in user's bookings | query: `status` | `[Booking]` |
| POST 🔒 | `/bookings` | Create a booking (server re-checks clashes and opening hours) | `{ carParkId, slotId, date, startTime, endTime }` | created `Booking` or `409` if clash |
| PATCH 🔒 | `/bookings/:id/cancel` | Cancel a booking | – | updated `Booking` |
| GET 🛡️ | `/admin/bookings` | List all bookings for monitoring | query: `carParkId`, `date`, `status` | `[Booking]` |

### Notifications
| Method | Path | Purpose | Request body | Response |
|---|---|---|---|---|
| GET 🔒 | `/notifications` | List the user's notifications | – | `[Notification]` |
| PATCH 🔒 | `/notifications/:id/read` | Mark a notification as read | – | updated `Notification` |

---

## 7. Teamwork Distribution and Individual Contribution Evidence

> **Fill in before submitting.** Each student must be able to explain the work listed against their name.

### Ownership

| Student | Page / component / feature owned | Key files |
|---|---|---|
| Geeta [full name, ID] | Mock data (all files in `src/data/`); Explore page (search, area filter, availability filter, sorting, empty state) | `src/data/*.js`, `src/pages/Explore.jsx`, `src/components/explore.css` |
| [Student 2] | [e.g. Bookings page: BookingForm, BookingCard, CategoryFilter] | [files] |
| [Student 3] | [e.g. Admin Control Panel, Notifications, Contact] | [files] |

Shared work: `App.jsx` (routing and shared state), `Header`, `Footer` – [state who built what].

### Individual contribution evidence

| Student | Contribution summary | Code explanation video (~3 min) | Improvement after feedback/testing | Commit / file reference |
|---|---|---|---|---|
| Geeta | [summary] | [link] | [what was improved and why] | [commit hash / file] |
| [Student 2] | [summary] | [link] | [what was improved and why] | [commit hash / file] |
| [Student 3] | [summary] | [link] | [what was improved and why] | [commit hash / file] |

---

## 8. GitHub Insights

- **Repository:** [paste link here]
- **Contributors / commit distribution:** [insert screenshot of GitHub → Insights → Contributors]

---

## 9. Screenshots

> Add screenshots of the current frontend state, for example:

| Page | Screenshot |
|---|---|
| Home (driver) | `screenshots/homepage img.png` |
| Explore with filters | `screenshots/explorepage img.png` |
| Car park details modal | `screenshots/carpark_details img.png` |
| My Bookings + validation errors | `screenshots/bookingspage img.png` |
| Notifications | `screenshots/notifications.png` |
| Admin Control Panel | `screenshots/admin dashboard.png` |

---

## 10. Known Limitations and Planned Improvements

These are the risks and open questions for the checkpoint, and the planned work before submission and in CA2.

- **Data is not persisted.** All state lives in memory, so refreshing the page resets bookings and car park changes. A backend and database (CA2) will fix this.
- **No authentication.** The "logged-in" user is hard-coded as the first mock user, and the role is switched through a dropdown. Real login and role-based access will be added in CA2.
- **Booking data is split across two flows.** Bookings made from a car park's "Book Parking" button (stored in `App`) and bookings made through the My Bookings form (stored in `Bookings`) should be combined into a single source of truth.
- **Mock data and form field names need aligning.** `BookingForm` expects `carParkId`, `openingTime` and `closingTime` on car parks, while `carParks.js` currently uses `id` and has no opening hours.
- **Navigation links.** Footer and "View All Car Parks" use plain `<a href>` links, which reload the page and reset in-memory state. They should be changed to React Router `Link`/`NavLink`.
- **Search bar.** The date and time fields on the Home search bar are collected but not yet used for filtering, and the area list is hard-coded.
- **Admin dashboard.** Occupancy and congestion insights, temporary slot assignment, alerts, and peak pricing are not yet built.
- **Not yet built:** QR booking pass and live traffic/navigation (Google Maps).

---

## 11. AI Use Acknowledgement

[Describe any major AI-assisted design, coding or documentation support used by the team, e.g. "ChatGPT/Claude was used to help draft this README and to review form validation logic. All code was reviewed and can be explained by the team members who own it."]
