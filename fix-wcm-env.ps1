# Fix Script for The Well of Christ - Environment Stabilization
# Run this inside the 'well-of-christ' folder

Write-Host "🔧 Stabilizing Environment..." -ForegroundColor Cyan

# 1. Clean existing modules/locks to remove v4 conflicts
if (Test-Path "node_modules") { Remove-Item -Recurse -Force "node_modules" }
if (Test-Path "package-lock.json") { Remove-Item -Force "package-lock.json" }

# 2. Install Stable Dependencies (Tailwind v3.4)
Write-Host "📦 Installing Stable Dependencies..." -ForegroundColor Yellow
# Using 'cmd /c' to bypass potential execution policy issues
cmd /c "npm install"
cmd /c "npm install -D tailwindcss@3.4.1 postcss@8.4.35 autoprefixer@10.4.17"
cmd /c "npm install lucide-react clsx tailwind-merge framer-motion"

# 3. Rewrite Config Files for Tailwind v3
Write-Host "📝 Rewriting Configuration Files..." -ForegroundColor Magenta

# PostCSS Config (Standard v3)
$postcssContent = "export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}"
Set-Content -Path "postcss.config.js" -Value $postcssContent

# Tailwind Config (Standard v3 with your Royal Theme)
$tailwindContent = "/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Lora', 'serif'],
        display: ['Cinzel', 'serif'],
      },
      colors: {
        royal: {
          50: '#f8fafc',
          100: '#f1f5f9',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617',
        },
        gold: {
          400: '#facc15',
          500: '#eab308',
          600: '#ca8a04',
          700: '#a16207',
        }
      },
      backgroundImage: {
        'luxury-dark': 'linear-gradient(to bottom right, #020617, #0f172a, #1e1b4b)',
        'luxury-light': 'linear-gradient(to bottom right, #f8fafc, #f1f5f9, #e2e8f0)',
      }
    },
  },
  plugins: [],
}"
Set-Content -Path "tailwind.config.js" -Value $tailwindContent

# 4. Rewrite CSS Entry Point
$cssContent = "@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;800&family=Inter:wght@300;400;500;600&family=Lora:ital,wght@0,400;0,600;1,400&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

/* Custom Scrollbar */
::-webkit-scrollbar { width: 0px; background: transparent; }

/* Smooth Transitions */
body {
    transition: background-color 0.5s ease, color 0.5s ease;
}

/* Glassmorphism Utilities */
.glass-dark {
    background: rgba(15, 23, 42, 0.7);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.glass-light {
    background: rgba(255, 255, 255, 0.8);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}"
Set-Content -Path "src/index.css" -Value $cssContent

Write-Host "✅ Environment Fixed! Run 'npm run dev' now." -ForegroundColor Green