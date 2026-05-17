# AI Interface

A modern AI chat interface with React and Next.js. This monorepo contains two applications:
- **ai_ui**: Vite + React chat application
- **next-app**: Next.js application for Vercel deployment

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Prerequisites](#prerequisites)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Running Locally](#running-locally)
- [Deployment to Vercel](#deployment-to-vercel)
- [Build & Production](#build--production)
- [Technology Stack](#technology-stack)
- [Available Scripts](#available-scripts)
- [Troubleshooting](#troubleshooting)

## 📖 Project Overview

This is a monorepo containing:

1. **AI Chat UI (ai_ui/)** - A React application built with Vite featuring:
   - Chat interface with message history
   - File upload capability
   - Real-time status updates
   - Responsive design with Tailwind CSS
   - Modern UI components with animations

2. **Next.js App (next-app/)** - A Next.js 16 application for Vercel deployment

## ✅ Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18+ recommended) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** - [Download](https://git-scm.com/)
- **GitHub account** (for Vercel deployment)

### Verify Installation

```bash
node --version  # Should show v18.x.x or higher
npm --version   # Should show version 9.x.x or higher
git --version   # Should show version 2.x.x or higher
```

## 📁 Project Structure

```
ai_interface/
├── ai_ui/                    # React + Vite Chat Application
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── context/          # React context for state management
│   │   ├── assets/           # Image/media assets
│   │   ├── App.jsx           # Main App component
│   │   ├── main.jsx          # Entry point
│   │   └── index.css         # Global styles
│   ├── public/               # Static files
│   ├── index.html            # HTML template
│   ├── vite.config.js        # Vite configuration
│   ├── tailwind.config.cjs   # Tailwind CSS config
│   ├── package.json          # Dependencies
│   └── README.md             # ai_ui specific docs
│
├── next-app/                 # Next.js Application
│   ├── app/
│   │   ├── layout.tsx        # Root layout
│   │   ├── page.tsx          # Home page
│   │   └── globals.css       # Global styles
│   ├── components/           # React components
│   ├── hooks/                # Custom React hooks
│   ├── lib/                  # Utility functions
│   ├── public/               # Static files
│   ├── next.config.mjs       # Next.js configuration
│   ├── tsconfig.json         # TypeScript config
│   ├── package.json          # Dependencies
│   └── README.md             # next-app specific docs
│
├── package.json              # Root package.json
├── .gitignore                # Git ignore rules
└── README.md                 # This file
```

## 🚀 Installation

### Step 1: Clone the Repository

```bash
git clone https://github.com/NotFound77/AI_interface.git
cd AI_interface
```

### Step 2: Install Root Dependencies (Optional)

```bash
npm install
```

### Step 3: Install AI UI Dependencies

```bash
cd ai_ui
npm install
```

### Step 4: Install Next.js App Dependencies

```bash
cd ../next-app
npm install
```

**Result**: All dependencies are now installed for both applications.

## 🛠️ Running Locally

### Option A: Run React Chat UI (Vite + React)

```bash
cd ai_ui
npm run dev
```

The application will start at `http://localhost:5173/`

**Features**:
- Hot module replacement (HMR) for instant code updates
- Live chat interface
- File upload functionality
- Responsive design

### Option B: Run Next.js Application

```bash
cd next-app
npm run dev
```

The application will start at `http://localhost:3000/`

### Run Both Applications Simultaneously

**Terminal 1** - Run React UI:
```bash
cd ai_ui
npm run dev
```

**Terminal 2** - Run Next.js App:
```bash
cd next-app
npm run dev
```

Both will run in parallel on different ports:
- React UI: http://localhost:5173/
- Next.js App: http://localhost:3000/

## 🌐 Deployment to Vercel

### Step 1: Push Code to GitHub (Already Done!)

Your code is already pushed to: https://github.com/NotFound77/AI_interface

### Step 2: Deploy to Vercel

1. **Open Vercel**: Go to [vercel.com](https://vercel.com)
2. **Sign In**: Click "Sign In" and choose "Continue with GitHub"
3. **Import Project**: 
   - Click "Add New" → "Project"
   - Select "Import Git Repository"
   - Find and select "AI_interface" repository
4. **Configure Project**:
   - Set **Root Directory** to `next-app`
   - Keep default build settings (Vercel auto-detects Next.js)
   - Click "Deploy"

### Step 3: Monitor Deployment

- Vercel will build and deploy automatically
- You'll get a URL like: `https://your-project.vercel.app`
- Every push to `main` branch triggers automatic redeploy

### Environment Variables (if needed)

If your app needs environment variables:

1. Go to your Vercel project settings
2. Click "Environment Variables"
3. Add your variables (e.g., API keys)
4. Redeploy

Example `.env.example` file to create for reference:
```
NEXT_PUBLIC_API_URL=https://api.example.com
```

## 🏗️ Build & Production

### Build React UI for Production

```bash
cd ai_ui
npm run build
```

Output is generated in `ai_ui/dist/` directory - ready for static hosting.

### Build Next.js App for Production

```bash
cd next-app
npm run build
npm start
```

This creates an optimized production build.

### Preview Production Build (React UI)

After building, preview the production version:
```bash
cd ai_ui
npm run preview
```

Available at `http://localhost:4173/`

## 🛠️ Technology Stack

### AI UI (React + Vite)
- **React** ^19.2.0 - UI library
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** ^4.2.1 - Utility-first CSS framework
- **Lucide Icons** & **Tabler Icons** - Icon libraries
- **React Dropzone** - File upload handling
- **Motion** - Animation library

### Next.js App
- **Next.js** 16.1.6 - React framework
- **React** ^19.2.4 - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **next-themes** - Theme management

### Development Tools
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Prettier** - Code formatting

## 📝 Available Scripts

### AI UI (Vite + React)

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server at http://localhost:5173 |
| `npm run build` | Create production build in `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint to check code quality |

### Next.js App

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server at http://localhost:3000 |
| `npm run build` | Create optimized production build |
| `npm run start` | Run production server |
| `npm run lint` | Lint TypeScript and JavaScript files |
| `npm run format` | Format code with Prettier |
| `npm run typecheck` | Check TypeScript types without emitting |

## 🐛 Troubleshooting

### Issue: Port Already in Use

If port 5173 or 3000 is already in use:

```bash
# Kill the process on Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Or specify a different port with Vite
npm run dev -- --port 5174
```

### Issue: Dependencies Not Installing

Clear npm cache and reinstall:

```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Issue: Build Fails

1. Check Node.js version:
   ```bash
   node --version
   ```
   Should be v18+ 

2. Check for syntax errors:
   ```bash
   npm run lint
   ```

3. Clear build artifacts:
   ```bash
   rm -rf dist/
   npm run build
   ```

### Issue: Vercel Deployment Fails

1. **Check build logs**: In Vercel dashboard under "Deployments"
2. **Verify root directory**: Must be set to `next-app`
3. **Check environment variables**: Ensure all required vars are added
4. **Rebuild**: Push a new commit to trigger rebuild

### Issue: Hot Module Replacement (HMR) Not Working

Restart the dev server:

```bash
# Press Ctrl+C to stop
# Then restart
npm run dev
```

## 📚 Additional Resources

- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vercel Deployment Docs](https://vercel.com/docs)

## 📞 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review component documentation in `AI_CHAT_RESPONSE_GUIDE.md`
3. Check individual app README files in `ai_ui/README.md` and `next-app/README.md`

## 📄 License

This project is private. All rights reserved.

---

**Last Updated**: May 17, 2026
**Repository**: https://github.com/NotFound77/AI_interface
