# Road Aesthetic — Citizen Road Condition Reporting & Government Tracking Portal

> **ISRO Hackathon Project:** A civic-tech web application empowering citizens to report road infrastructure issues and track resolution progress transparently through an integrated government portal.

---

## Overview

**Road Aesthetic** is a civic-engagement and infrastructure monitoring web application developed for an **ISRO Hackathon competition**. Poor road conditions—such as potholes, surface erosion, waterlogging, and damaged signage—often go unreported or unmonitored due to fragmented complaint channels. 

Road Aesthetic bridges the gap between citizens and municipal/government authorities by allowing users to easily file geotagged road condition complaints with visual evidence and track real-time repair statuses directly through an official government portal workflow.

---

## Key Features

### Citizen Reporting Portal
* **Easy Road Complaint Filing:** Citizens can report road defects (potholes, cracks, uneven surfaces, drainage issues, or safety hazards) through an intuitive, mobile-friendly form.
* **Location & Geotagging Support:** Captures accurate road locations, landmarks, and geographic coordinates to help authorities pinpoint affected stretches quickly.
* **Visual Evidence Upload:** Supports uploading photos of damaged road conditions to verify severity and assist maintenance teams prior to dispatch.
* **Unique Complaint Tracking ID:** Generates a dedicated reference ID upon submission so citizens can monitor progress without re-filing duplicate reports.

### Government Portal & Status Tracking
* **Real-Time Status Verification:** Citizens can check the live status of their filed complaints (`Submitted`, `Under Review`, `Assigned to Department`, `Work in Progress`, `Resolved`) via the integrated government portal interface.
* **Authority Dashboard & Ticket Management:** Enables government officials and civic engineers to review incoming complaints, prioritize critical road hazards, assign field teams, and update resolution milestones.
* **Transparent Accountability:** Maintains a clear audit trail of complaint timestamps, departmental actions, and completion updates to improve public trust and civic responsiveness.

---

## Tech Stack

*(Update the placeholders below to match your exact implementation)*

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React.js, Tailwind CSS, JavaScript (ES6+), HTML5, CSS3 |
| **Backend** | Node.js, Express.js *(or Python / Flask / FastAPI)* |
| **Database** | MongoDB *(or PostgreSQL / Firebase)* |
| **Mapping & Geolocation** | Geolocation API / Interactive Maps / Geospatial Coordinates |
| **Media Storage** | Cloudinary / Multer / Local Storage |

---

## System Workflow

1. **Issue Identification:** A citizen spots a damaged or unsafe road condition and opens the **Road Aesthetic** platform.
2. **Complaint Submission:** The user submits road details, issue category, location/coordinates, and supporting photographs.
3. **Government Portal Routing:** The complaint is logged into the centralized database and surfaced on the government portal dashboard for departmental review.
4. **Status Tracking & Resolution:** Authorities update the repair lifecycle, and the citizen checks live progress anytime using their tracking ID on the government portal.

---

## Project Structure

```text
road-aesthetic/
├── client/                     # Frontend Web Application
│   ├── public/
│   └── src/
│       ├── components/         # Reusable UI components (Navbar, StatusBadge, ComplaintCard)
│       ├── pages/
│       │   ├── citizen/        # File Complaint, Track Complaint Status
│       │   └── govt/           # Government Portal Dashboard, Issue Management
│       ├── services/           # API integration helpers
│       └── App.jsx
├── server/                     # Backend REST API
│   ├── config/                 # Database & storage configuration
│   ├── controllers/            # Complaint filing, status tracking, and govt portal logic
│   ├── middlewares/            # Authentication & role verification
│   ├── models/                 # Schemas (Complaint, User, DepartmentUpdate)
│   ├── routes/                 # API endpoints
│   └── server.js
└── README.md
```

---

## Getting Started

### Prerequisites
* **Node.js** (v18+ recommended)
* **Database** (MongoDB Atlas or local MongoDB instance)

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/road-aesthetic.git
cd road-aesthetic
```

### 2. Backend Setup
```bash
cd server
npm install
```

Create a `.env` file in the `server/` directory:
```env
PORT=5000
MONGODB_URI=your_database_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd ../client
npm install
```

Create a `.env` file in the `client/` directory:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start the frontend application:
```bash
npm run dev
```

---

## Future Enhancements

* [ ] **Satellite & Geospatial Overlay:** Integrate ISRO Bhuvan / satellite imagery layers for macro-level road network health mapping and corridor analysis.
* [ ] **AI Road Damage Detection:** Automatically classify pothole severity from uploaded citizen photos using computer vision.
* [ ] **Automated SMS & Email Alerts:** Notify citizens automatically whenever the government portal updates their complaint status.
* [ ] **Public Heatmaps & Analytics:** Display ward-wise road condition heatmaps and average resolution turnaround metrics.

---

## Hackathon Context

Built as an **ISRO Hackathon** submission focused on leveraging web technologies and geospatial awareness to improve urban and rural road infrastructure monitoring and citizen-government collaboration.
