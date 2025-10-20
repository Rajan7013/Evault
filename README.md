# 🎓 AcadeShare: The Ultimate Academic Document Sharing Platform

<div align="center">
  <img src="https://img.shields.io/badge/🚀-Live_Demo-FF6B6B?style=for-the-badge&logoColor=white" alt="Live Demo">
  <img src="https://img.shields.io/badge/⭐-Star_This_Repo-FFD93D?style=for-the-badge&logoColor=white" alt="Star Repo">
  <img src="https://img.shields.io/badge/🔥-Hot_Project-FF4757?style=for-the-badge&logoColor=white" alt="Hot Project">
</div>

<div align="center">
  <h3>🌟 Revolutionizing Academic Document Sharing with Modern Technology 🌟</h3>
  <p><em>Built by <strong>Rajan Prasaila Yadav</strong> 🇳🇵 | Computer Science Engineering - AI & ML</em></p>
</div>

---

## 🎯 **Project Vision & Objectives**

<div align="center">
  <img src="https://img.shields.io/badge/🎯-Mission-4ECDC4?style=for-the-badge" alt="Mission">
</div>

**AcadeShare** transforms the fragmented academic world into a **unified, collaborative ecosystem** where knowledge flows freely. Our platform eliminates the endless search for study materials, creating a centralized hub where students and educators can:

- 📚 **Share Knowledge Instantly** - Upload and access academic resources in seconds
- 🔍 **Discover Content Effortlessly** - Advanced AI-powered search and filtering
- 🤝 **Build Academic Communities** - Connect with peers through document sharing
- 💾 **Access Content Offline** - Download documents for offline studying
- ⭐ **Curate Personal Libraries** - Favorite and organize important documents

---

## 🛠️ **Technology Stack**

<div align="center">
  <img src="https://img.shields.io/badge/🔧-Tech_Stack-6C5CE7?style=for-the-badge" alt="Tech Stack">
</div>

### **Frontend Architecture**
| Technology | Badge | Purpose |
|------------|-------|----------|
| **Next.js 15** | ![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat&logo=nextdotjs&logoColor=white) | App Router, SSR, Performance |
| **React 18** | ![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB) | Interactive UI Components |
| **TypeScript** | ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white) | Type Safety & Code Quality |
| **Tailwind CSS** | ![Tailwind](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white) | Utility-First Styling |
| **ShadCN/UI** | ![ShadCN](https://img.shields.io/badge/ShadCN/UI-000000?style=flat&logo=shadcnui&logoColor=white) | Beautiful UI Components |
| **Lucide React** | ![Lucide](https://img.shields.io/badge/Lucide-F56565?style=flat&logo=lucide&logoColor=white) | Modern Icon System |

### **Backend & Database**
| Technology | Badge | Purpose |
|------------|-------|----------|
| **Supabase** | ![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=flat&logo=supabase&logoColor=white) | Backend-as-a-Service |
| **PostgreSQL** | ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=flat&logo=postgresql&logoColor=white) | Relational Database |
| **Supabase Auth** | ![Auth](https://img.shields.io/badge/Auth-FF6B6B?style=flat&logo=supabase&logoColor=white) | User Authentication |
| **Supabase Storage** | ![Storage](https://img.shields.io/badge/Storage-4ECDC4?style=flat&logo=supabase&logoColor=white) | File Storage & CDN |

### **AI & Enhancement**
| Technology | Badge | Purpose |
|------------|-------|----------|
| **Google Genkit** | ![Genkit](https://img.shields.io/badge/Genkit-4285F4?style=flat&logo=google&logoColor=white) | AI Tag Suggestions |
| **Gemini AI** | ![Gemini](https://img.shields.io/badge/Gemini-8E75B2?style=flat&logo=google&logoColor=white) | Smart Content Analysis |

---

## 📁 **Complete Project Structure**

<div align="center">
  <img src="https://img.shields.io/badge/📁-Project_Structure-A8E6CF?style=for-the-badge" alt="Project Structure">
</div>

```
🏗️ acadeshare-app/
├── 📂 src/
│   ├── 📂 app/                    # Next.js App Router Pages
│   │   ├── 📄 page.tsx           # 🏠 Home Page
│   │   ├── 📄 layout.tsx         # 🎨 Root Layout
│   │   ├── 📄 globals.css        # 🎨 Global Styles & Animations
│   │   ├── 📂 documents/         # 📚 Document Pages
│   │   │   ├── 📄 page.tsx       # 📋 Documents List
│   │   │   └── 📂 [id]/          # 📖 Individual Document
│   │   │       ├── 📄 page.tsx   # 👁️ Document Viewer
│   │   │       └── 📂 info/      # ℹ️ Document Details
│   │   ├── 📂 upload/            # ⬆️ Upload Page
│   │   ├── 📂 search/            # 🔍 Advanced Search
│   │   ├── 📂 favorites/         # ⭐ User Favorites
│   │   ├── 📂 downloads/         # 📥 Download History
│   │   ├── 📂 profile/           # 👤 User Profile
│   │   ├── 📂 settings/          # ⚙️ User Settings
│   │   ├── 📂 notifications/     # 🔔 Notifications
│   │   ├── 📂 login/             # 🔐 Authentication
│   │   └── 📂 signup/            # 📝 Registration
│   ├── 📂 components/            # 🧩 Reusable Components
│   │   ├── 📂 ui/                # 🎨 ShadCN UI Components
│   │   │   ├── 📄 button.tsx     # 🔘 Button Component
│   │   │   ├── 📄 card.tsx       # 🃏 Card Component
│   │   │   ├── 📄 input.tsx      # ⌨️ Input Component
│   │   │   └── 📄 ... (30+ UI components)
│   │   ├── 📄 header.tsx         # 🧭 Navigation Header
│   │   ├── 📄 document-card.tsx  # 📋 Document Card
│   │   ├── 📄 document-view.tsx  # 👁️ Document Viewer
│   │   ├── 📄 upload-form.tsx    # ⬆️ Upload Form
│   │   ├── 📄 search-page.tsx    # 🔍 Search Interface
│   │   └── 📄 ... (15+ components)
│   ├── 📂 lib/                   # 🛠️ Core Libraries
│   │   ├── 📄 supabase.ts        # 🗄️ Database Client
│   │   ├── 📄 auth-provider.tsx  # 🔐 Auth Context
│   │   ├── 📄 documents.ts       # 📚 Document Operations
│   │   ├── 📄 types.ts           # 📝 TypeScript Types
│   │   └── 📄 utils.ts           # 🔧 Utility Functions
│   ├── 📂 hooks/                 # 🎣 Custom React Hooks
│   │   ├── 📄 useAuth.ts         # 🔐 Authentication Hook
│   │   ├── 📄 useFavorites.ts    # ⭐ Favorites Management
│   │   └── 📄 use-toast.ts       # 🍞 Toast Notifications
│   └── 📂 ai/                    # 🤖 AI Integration
│       ├── 📄 genkit.ts          # 🧠 AI Configuration
│       └── 📂 flows/             # 🌊 AI Workflows
├── 📂 supabase/                  # 🗄️ Database Configuration
│   └── 📂 migrations/            # 📊 Database Migrations
├── 📂 docs/                      # 📖 Documentation
├── 📄 package.json               # 📦 Dependencies
├── 📄 next.config.ts             # ⚙️ Next.js Configuration
├── 📄 tailwind.config.ts         # 🎨 Tailwind Configuration
├── 📄 tsconfig.json              # 📝 TypeScript Configuration
└── 📄 README.md                  # 📚 This File
```

---

## 🎨 **Design System & Visual Effects**

<div align="center">
  <img src="https://img.shields.io/badge/🎨-Design_System-FF6B9D?style=for-the-badge" alt="Design System">
</div>

### **🌈 Color Palette**
- **Primary Gradient**: `Purple → Blue → Cyan` (Vibrant & Modern)
- **Secondary Colors**: `Orange → Red → Pink` (Warm & Energetic)
- **Accent Colors**: `Green → Emerald` (Success & Growth)
- **Dark Mode**: `Gray-800 → Purple-900 → Blue-900` (Professional)

### **✨ Animation Effects**
| Effect | Usage | CSS Class |
|--------|-------|----------|
| 🌊 **Gradient Flow** | Backgrounds | `animate-gradient-x` |
| 💫 **Pulse Glow** | Interactive Elements | `animate-pulse-glow` |
| 🎭 **Hover Transform** | Cards & Buttons | `hover:scale-110 hover:-translate-y-2` |
| 🌟 **Text Shimmer** | Headings | `animate-text-shimmer` |
| 🎪 **Bounce Effects** | Icons & Reactions | `animate-bounce` |
| 🌀 **Rotation** | Loading States | `animate-spin-slow` |

### **🎯 Interactive Elements**
- **Document Cards**: Hover effects with scale, rotation, and shadow
- **Reaction Buttons**: Animated icons with color transitions
- **Navigation**: Smooth transitions with gradient backgrounds
- **Forms**: Focus states with glowing borders
- **Modals**: Backdrop blur with slide animations

---

## 📱 **Complete Feature Breakdown**

<div align="center">
  <img src="https://img.shields.io/badge/📱-Features-00D2FF?style=for-the-badge" alt="Features">
</div>

### **🏠 Home Page**
- 📊 **Dashboard Overview** with statistics
- 🔥 **Trending Documents** carousel
- 📈 **Recent Activity** feed
- 🎯 **Quick Actions** for common tasks

### **📚 Document Management**
- ⬆️ **Smart Upload Form** with 23 B.Tech branches
- 📋 **19 Document Types** with unique icons:
  - 📄 PDF Documents
  - 📝 Word Documents  
  - 📊 PowerPoint Presentations
  - 📈 Excel Spreadsheets
  - 🖼️ Image Files
  - 📋 Exam Papers
  - 🧪 Lab Materials
  - 📚 Assignments
  - 📖 Project Reports
  - 🏆 Certificates
  - 📓 Notes
  - 📜 Syllabus
  - ❓ Question Banks
  - 📑 Reference Materials
  - 📊 CSV Files
  - 🔧 JSON Files
  - 📦 ZIP Archives
  - 📄 Text Files
  - 🎵 Audio Files

### **👁️ Document Viewer**
- 🖥️ **Full-Screen Viewer** (browser-like experience)
- 📱 **Responsive Design** for all devices
- 🎮 **Floating Controls** for reactions
- 💾 **Offline Download** capability
- 📤 **Share Functionality** with link copying

### **🔍 Advanced Search System**
- 🎯 **Multi-Filter Search**:
  - 📚 Course (B.Tech, M.Tech, MBA, MCA)
  - 🏗️ Branch (23 engineering branches)
  - 📅 Year (1st to 4th year)
  - 📆 Semester (1st & 2nd)
  - 📄 File Type (19 types)
  - 📖 Subject Name
  - 🔢 Subject Code
  - 📋 Regulation (R20, R21, R22, R23)
- 🔤 **Text Search** across titles, descriptions, tags
- 🏷️ **Tag-based Discovery**
- 👤 **Uploader Search**

### **⭐ Favorites System**
- 🌟 **One-Click Favoriting** with star button
- 👤 **User-Specific Storage** (localStorage)
- 🔄 **Cross-Session Persistence**
- 🗑️ **Bulk Management** (clear all)
- 🔐 **Login-Protected** functionality

### **📥 Download System**
- 💾 **Direct Device Download** (not new tab)
- 📱 **Offline Storage** in browser
- 📊 **Download Tracking** with counters
- 📋 **Download History** page
- 🔄 **Re-download** capability

### **👤 User Profile System**
- 🖼️ **Custom Profile Pictures** with upload
- 🔍 **Full-Image Viewer** modal
- 📊 **Statistics Dashboard**:
  - 📄 Documents Uploaded
  - 👀 Total Views
  - 📥 Total Downloads  
  - ❤️ Total Likes
- 🏆 **Achievement System** with badges
- 📈 **Activity Overview** with analytics

### **⚙️ Settings & Configuration**
- 👤 **Profile Management** with image upload
- 🔔 **Notification Preferences**
- 🛡️ **Privacy Controls**
- 🌙 **Dark/Light Mode Toggle**
- ℹ️ **About Developer** section
- 📞 **Contact Information**
- ❓ **FAQ Section**
- 📋 **Terms & Privacy Policy**

### **🔐 Authentication System**
- 📧 **Email/Password Login**
- 📝 **User Registration**
- 🔄 **Password Reset**
- 🔒 **Secure Session Management**
- 👤 **User Context** throughout app

---

## 🗄️ **Database Schema**

<div align="center">
  <img src="https://img.shields.io/badge/🗄️-Database-336791?style=for-the-badge&logo=postgresql&logoColor=white" alt="Database">
</div>

### **📊 Core Tables**

#### **📚 Documents Table**
```sql
- id (UUID, Primary Key)
- title (Text)
- description (Text)
- file_type (Text) -- 19 supported types
- file_url (Text)
- course (Text) -- B.Tech, M.Tech, etc.
- branch (Text) -- 23 engineering branches
- subject (Text)
- subject_code (Text)
- regulation (Text) -- R20, R21, R22, R23
- year (Text) -- 1st to 4th year
- semester (Text) -- 1st & 2nd semester
- tags (Text[])
- uploader_id (UUID, Foreign Key)
- uploader_name (Text)
- uploader_avatar (Text)
- views (Integer, Default: 0)
- downloads (Integer, Default: 0)
- likes (Integer, Default: 0)
- loves (Integer, Default: 0)
- happy (Integer, Default: 0)
- shared (Integer, Default: 0)
- created_at (Timestamp)
- updated_at (Timestamp)
```

#### **💬 Comments Table**
```sql
- id (UUID, Primary Key)
- document_id (UUID, Foreign Key)
- user_id (UUID, Foreign Key)
- content (Text)
- created_at (Timestamp)
```

#### **👍 User Reactions Table**
```sql
- id (UUID, Primary Key)
- document_id (UUID, Foreign Key)
- user_id (UUID, Foreign Key)
- reaction_type (Text) -- likes, loves, happy
- created_at (Timestamp)
- UNIQUE(document_id, user_id) -- One reaction per user
```

#### **📥 Download Tracking**
```sql
- id (UUID, Primary Key)
- document_id (UUID, Foreign Key)
- user_id (UUID, Foreign Key)
- downloaded_at (Timestamp)
```

---

## 🚀 **Installation & Setup**

<div align="center">
  <img src="https://img.shields.io/badge/🚀-Quick_Start-FF6B6B?style=for-the-badge" alt="Quick Start">
</div>

### **📋 Prerequisites**
- 📦 **Node.js** (v18 or higher)
- 🧶 **npm** or **yarn**
- 🗄️ **Supabase Account** (free tier available)

### **⚡ Quick Setup**

```bash
# 1️⃣ Clone the repository
git clone https://github.com/your-username/acadeshare-app.git
cd acadeshare-app

# 2️⃣ Install dependencies
npm install

# 3️⃣ Set up environment variables
cp .env.example .env.local
# Add your Supabase credentials

# 4️⃣ Set up database
npm run db:setup

# 5️⃣ Start development server
npm run dev
```

### **🔧 Environment Configuration**

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Optional: AI Features
GOOGLE_AI_API_KEY=your_google_ai_key
```

### **🗄️ Database Setup**

1. **Create Supabase Project**
2. **Run Migration Scripts**:
   ```bash
   # Execute in Supabase SQL Editor
   supabase-setup.sql
   supabase-user-reactions.sql
   download-tracking.sql
   ```
3. **Configure Storage Bucket**
4. **Set up RLS Policies**

---

## 🎯 **User Benefits & Advantages**

<div align="center">
  <img src="https://img.shields.io/badge/🎯-Benefits-00C851?style=for-the-badge" alt="Benefits">
</div>

### **⏰ Time Savings**
- 🔍 **Instant Search** - Find documents in seconds, not hours
- 📚 **Centralized Library** - No more scattered file hunting
- 🤖 **AI Suggestions** - Smart tag recommendations
- 📱 **Mobile Optimized** - Study anywhere, anytime

### **💰 Cost Benefits**
- 🆓 **Completely Free** - No subscription fees
- 📚 **Shared Resources** - Reduce individual study costs
- 💾 **Offline Access** - No data usage for downloaded content
- 🌐 **Global Access** - No geographical restrictions

### **🎓 Academic Advantages**
- 📈 **Better Grades** - Access to quality study materials
- 🤝 **Peer Learning** - Community-driven knowledge sharing
- 📊 **Organized Study** - Systematic document management
- 🏆 **Achievement Tracking** - Gamified learning experience

### **🔒 Security & Privacy**
- 🛡️ **Secure Authentication** - Protected user accounts
- 🔐 **Data Encryption** - All data encrypted in transit and at rest
- 👤 **Privacy Controls** - User-controlled data sharing
- 🗑️ **Right to Delete** - Complete data removal option

---

## 📊 **Performance & Analytics**

<div align="center">
  <img src="https://img.shields.io/badge/📊-Performance-FF9F43?style=for-the-badge" alt="Performance">
</div>

### **⚡ Performance Metrics**
- 🚀 **Page Load Speed**: < 2 seconds
- 📱 **Mobile Performance**: 95+ Lighthouse score
- 🔄 **Real-time Updates**: Instant document synchronization
- 💾 **Offline Capability**: Full offline document access

### **📈 User Analytics**
- 👀 **Document Views** tracking
- 📥 **Download Statistics** monitoring
- ❤️ **Engagement Metrics** (likes, favorites)
- 📊 **User Activity** dashboards

---

## 🤝 **Contributing & Community**

<div align="center">
  <img src="https://img.shields.io/badge/🤝-Contributing-A8E6CF?style=for-the-badge" alt="Contributing">
</div>

### **🛠️ Development Workflow**
```bash
# 1️⃣ Fork the repository
# 2️⃣ Create feature branch
git checkout -b feature/amazing-feature

# 3️⃣ Make changes and commit
git commit -m "Add amazing feature"

# 4️⃣ Push to branch
git push origin feature/amazing-feature

# 5️⃣ Open Pull Request
```

### **📞 Contact & Support**

<div align="center">
  <img src="https://img.shields.io/badge/👨‍💻-Developer-Rajan_Prasaila_Yadav-blue?style=for-the-badge" alt="Developer">
</div>

**🇳🇵 Rajan Prasaila Yadav**  
*Computer Science Engineering - AI & ML*

- 📧 **Email**: [rajanprasaila@gmail.com](mailto:rajanprasaila@gmail.com)
- 📱 **Phone**: +91 7013146154 | +977 9816721778
- 🌍 **Location**: Nepal
- 💼 **Specialization**: AI/ML, Full-Stack Development

---

## 📜 **License & Legal**

<div align="center">
  <img src="https://img.shields.io/badge/📜-MIT_License-green?style=for-the-badge" alt="License">
</div>

### **📋 Terms of Use**
- ✅ **Free for Educational Use**
- ✅ **Open Source Contributions Welcome**
- ✅ **Commercial Use Allowed**
- ❌ **No Warranty Provided**

### **🔒 Privacy Policy**
- 🛡️ **Data Protection** compliant
- 👤 **User Privacy** respected
- 🔐 **Secure Data Handling**
- 🗑️ **Data Deletion Rights**

---

<div align="center">
  <h2>🌟 **Star This Repository** 🌟</h2>
  <p><em>If AcadeShare helped you in your academic journey, please consider giving it a star!</em></p>
  
  <img src="https://img.shields.io/badge/⭐-Star_on_GitHub-FFD700?style=for-the-badge&logo=github&logoColor=black" alt="Star on GitHub">
  
  <br><br>
  
  <p><strong>Made with ❤️ by Rajan Prasaila Yadav</strong></p>
  <p><em>🇳🇵 From Nepal, For the World 🌍</em></p>
  
  <img src="https://img.shields.io/badge/🚀-Built_with_Passion-FF6B6B?style=for-the-badge" alt="Built with Passion">
  <img src="https://img.shields.io/badge/🎓-For_Students-4ECDC4?style=for-the-badge" alt="For Students">
  <img src="https://img.shields.io/badge/🌟-Open_Source-FFD93D?style=for-the-badge" alt="Open Source">
</div>
