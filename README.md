# 🇮🇳 Indian Election Interactive Guide

A premium, interactive web application designed to educate citizens about the Indian Democratic Process. Built with a modern glassmorphism UI, this guide provides a comprehensive and engaging way to understand how the world's largest democracy elects its leaders.

🚀 **Live Demo:** [https://indian-election-guide-819510632100.us-central1.run.app](https://indian-election-guide-819510632100.us-central1.run.app)

---

## ✨ Key Features

- **🤖 Election Sahayak (AI Assistant):** An interactive chatbot to answer all your queries regarding the election process.
- **📅 Visual Timeline:** A step-by-step guide through the various phases of the Indian election cycle.
- **🗂️ Interactive Flashcards:** 3D flipping cards to help users master key terminology like ECI, VVPAT, and NOTA.
- **🧠 Knowledge Quiz:** Challenge yourself with a dynamic quiz engine featuring score tracking and detailed explanations.
- **📊 Historical Data Hub:** Individual detail pages for the 2024, 2019, and 2014 General Elections with in-depth statistics.
- **📡 Live Dashboard Simulation:** A simulated real-time tracking interface featuring a news ticker and live turnout progress.

---

## 🛠️ Technology Stack

- **Frontend:** React.js + Vite
- **Navigation:** React Router DOM (Single Page Application)
- **Styling:** Vanilla CSS (Custom Glassmorphism System)
- **Icons:** Lucide React
- **Deployment:** Google Cloud Run (Docker + Nginx)

---

## 📊 System Architecture

```mermaid
graph TD
    User((User)) -->|Navigates| Navbar
    Navbar -->|Route| Home
    Navbar -->|Route| Timeline
    Navbar -->|Route| Flashcards
    Navbar -->|Route| Quiz
    Navbar -->|Route| PreviousElections
    Navbar -->|Route| LiveDashboard

    Home -->|Interactive| Assistant[Election Sahayak Chat]
    PreviousElections -->|Dynamic Link| ElectionDetail[Individual Year Stats]
    
    subgraph "Core Components"
        Assistant
        Timeline
        Flashcards
        Quiz
        ElectionDetail
    end
    
    subgraph "Deployment"
        Docker[Docker Container] --> Nginx[Nginx Server]
        Nginx --> CloudRun[Google Cloud Run]
    end
```

---

## 🔄 User Flow

```mermaid
sequenceDiagram
    participant U as User
    participant H as Home Page
    participant S as Election Sahayak
    participant P as Previous Elections
    participant D as Detailed Stats

    U->>H: Lands on Home Page
    H->>S: Asks a question about EVMs
    S-->>U: Provides interactive answer
    U->>P: Clicks "Previous Elections" in Navbar
    P->>U: Displays list (2024, 2019, 2014)
    U->>P: Clicks "2024 General Elections"
    P->>D: Routes to /previous/2024
    D-->>U: Shows detailed alliance & turnout stats
```

---

## 🚀 Local Development

### Prerequisites
- Node.js (v22+)
- npm

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/dry-shy/Election-Guide-India.git
   ```
2. Navigate to the project directory:
   ```bash
   cd Election-Guide-India
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

---

## 📦 Deployment Information

This project is containerized using Docker and served via Nginx. It is optimized for **Google Cloud Run**.

**Deployment Command:**
```bash
gcloud run deploy indian-election-guide --source . --region us-central1 --allow-unauthenticated --port 8080
```

---

*Built for educational purposes to simplify the complex and beautiful Indian Election System.*
