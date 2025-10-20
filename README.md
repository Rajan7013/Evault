# 📚 AcadeShare: The Ultimate Academic Document Sharing Platform

<p align="center">
  <img src="https://placehold.co/600x300/F0F4F7/72BCD4/png?text=AcadeShare" alt="AcadeShare Banner">
</p>

## ✨ Motivation and Objective

In the academic world, knowledge is power, but access to that knowledge is often fragmented. Students and professionals spend countless hours searching for lecture notes, exam papers, and research documents. **AcadeShare** was born from a simple motive: to break down these barriers and create a centralized, collaborative hub for academic and professional resources.

Our objective is to build a vibrant, community-driven platform where users can seamlessly **upload, discover, and share** valuable documents, empowering everyone to learn more effectively and achieve their academic and career goals.

---

## 🚀 Key Features

AcadeShare is packed with features designed for a seamless user experience.

### 📄 Document Management
- **Effortless Uploads:** A rich form allows users to upload various document types (PDF, Word, PPT, Images, etc.) with detailed metadata like course, branch, subject, and regulation.
- **AI-Powered Tagging:** Automatically suggests relevant tags based on the document's description to improve discoverability.
- **Real-time Document Display:** Newly uploaded documents appear instantly on the platform without needing a refresh.

### 🔍 Discovery & Search
- **Advanced Search & Filtering:** A powerful search bar combined with multi-faceted filters (document type, course, year, etc.) allows users to find the exact document they need.
- **Intuitive Browsing:** The main page features "Recent" and "Popular" tabs to showcase trending and newly added content.
- **Interactive Document Cards:** Beautifully designed cards provide a snapshot of the document with its thumbnail, title, uploader, and key tags.

###  VIEWER & INTERACTION
- **Integrated Document Viewer:** Preview documents directly in the browser. Supports PDFs, Office documents (Word, PPT), and a pannable, zoomable viewer for images.
- **Community Engagement:** Users can **like** and **comment** on documents, fostering a collaborative environment.

### 👤 User & Profile Management
- **Secure Authentication:** Complete user authentication system with email/password signup, login, and password reset functionality.
- **Customizable User Profiles:** Users can view and update their display name and profile picture.
- **Public Profiles:** View a public page for any user to see all the documents they have uploaded.

---

## 💻 Technology Stack

AcadeShare is built with a modern, powerful, and scalable technology stack.

| Category      | Technology                                                                                                  | Description                                                                                             |
|---------------|-------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------|
| **Frontend**  | <img src="https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white" /> **Next.js (App Router)** | For server-rendered React components, routing, and a high-performance user experience.                  |
|               | <img src="https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB" /> **React**                       | For building the interactive and dynamic user interface.                                                |
|               | <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" /> **TypeScript**               | For type safety and a more robust, maintainable codebase.                                               |
| **UI/Styling**| <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?logo=tailwind-css&logoColor=white" /> **Tailwind CSS**           | A utility-first CSS framework for rapid and custom UI development.                                      |
|               | <img src="https://img.shields.io/badge/ShadCN/UI-000000" /> **ShadCN/UI**                | A set of beautifully designed, accessible, and reusable components.                                     |
|               | <img src="https://img.shields.io/badge/Lucide-444444?logo=lucide" /> **Lucide React**            | For clean, consistent, and beautiful icons.                                                             |
| **Backend**   | <img src="https://img.shields.io/badge/Firebase-FFCA28?logo=firebase&logoColor=black" /> **Firebase**                   | A comprehensive backend-as-a-service (BaaS) platform.                                                   |
| **Database**  | <img src="https://img.shields.io/badge/Firestore-FFCA28?logo=firebase&logoColor=black" /> **Firestore**                | A NoSQL, real-time database for storing document metadata, user profiles, and comments.                 |
| **Storage**   | <img src="https://img.shields.io/badge/Firebase_Storage-FFCA28?logo=firebase&logoColor=black" /> **Firebase Storage**         | For securely storing and serving user-uploaded document files.                                          |
| **Auth**      | <img src="https://img.shields.io/badge/Firebase_Auth-FFCA28?logo=firebase&logoColor=black" /> **Firebase Auth**            | For managing user authentication and identity.                                                          |
| **GenAI**     | <img src="https://img.shields.io/badge/Genkit-8A2BE2" /> **Genkit**                     | An AI framework used for the "Suggest Tags" feature, powered by Google's Gemini models.               |

---

## 📂 Project Structure

```
.
├── src
│   ├── app
│   │   ├── (pages)         # Next.js App Router pages (e.g., login, profile)
│   │   ├── layout.tsx      # Root layout
│   │   └── globals.css     # Global styles and theme variables
│   ├── components
│   │   ├── ui              # ShadCN UI components (Button, Card, etc.)
│   │   ├── app-layout.tsx  # Main layout with header
│   │   ├── document-card.tsx # Card for displaying a single document
│   │   ├── header.tsx      # Application header/navbar
│   │   ├── upload-form.tsx # Form for uploading documents
│   │   └── ...             # Other reusable components
│   ├── firebase
│   │   ├── index.ts        # Firebase initialization and service exports
│   │   ├── provider.tsx    # React context provider for Firebase services
│   │   └── ...             # Hooks for auth and Firestore
│   ├── ai
│   │   └── flows           # Genkit flows for AI features
│   ├── lib
│   │   ├── types.ts        # TypeScript type definitions
│   │   └── utils.ts        # Utility functions
├── docs
│   └── backend.json        # Blueprint of the backend data structures
├── firebase.json           # Firebase configuration for deployment
├── firestore.rules         # Security rules for Firestore
├── storage.rules           # Security rules for Firebase Storage
└── ...
```

---

##  clonning and use

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/<YOUR_USERNAME>/<YOUR_REPO_NAME>.git
    cd <YOUR_REPO_NAME>
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up Firebase:**
    - Go to the [Firebase Console](https://console.firebase.google.com/) and create a new project.
    - Find your web app's configuration object and copy it into `src/firebase/config.ts`.
    - In your Firebase project, enable **Firestore Database**, **Storage**, and **Email/Password Authentication**.

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

Open [http://localhost:9002](http://localhost:9002) in your browser to see the running application!

---

<p align="center">Made with ❤️ for the love of learning.</p>
