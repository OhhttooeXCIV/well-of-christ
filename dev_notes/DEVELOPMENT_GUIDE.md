## Development Guide

This document outlines the technical architecture and coding standards for The Well of Christ project.

1. ## Architecture Overview

The app follows a Modular Monolith pattern on the frontend.

View Layer: React Functional Components.
Data Layer: Static JSON (src/data/manualData.js) serving as an immutable database.
State Layer: React Context (AppContext) managing global themes, language, and navigation state.
Persistence: localStorage is used to save user progress (Reflections, Notes, Research) to ensure data privacy and offline capability without a backend.

2. ## Folder Structure

src/
├── components/
│   ├── layout/       # Structural components (Header, Dashboard, ZoneSelector)
│   └── content/      # Lesson components (LessonReader, Reflection, WordStudy)
├── context/          # Global State (AppProvider, AppContext)
├── data/             # Static Content & Translations
└── index.css         # Global Styles & Tailwind Directives

3. ## Core ConceptsThe "Lesson Reader" Engine

The LessonReader.jsx component is the heart of the app. It takes a lesson object and iterates through its content array. It uses a Switch Statement to render different block types (text, scripture, reflection, research-task, etc.).

## Adding New Block Types: To add a new type of content (e.g., "Video"), you must:

a. Create the component in components/content/.
b. Import it into LessonReader.jsx.
c. Add a case 'video': to the switch statement.

## Theming System

We use Tailwind's darkMode: 'class' strategy.
Colors: Defined in tailwind.config.js. Use bg-royal-950 for dark backgrounds and text-gold-500 for accents.
Glassmorphism: Use utility classes .glass-light and .glass-dark defined in index.css.

## Localization

All UI text is pulled from src/data/translations.js via the t('key') helper function from AppContext.
Rule: Never hardcode text in components. Always add it to translations.js first.

4. ## Coding Standards

Functional Components: Use Arrow Functions (const Component = () => {}).
Hooks: Always extract complex logic into custom hooks or Context.
Tailwind: Use utility classes. Avoid inline styles.
Clean Code: Comments should explain why, not what.

5. ## DeploymentThe app is optimized for Vercel.

Push to dev branch for preview.Push to main branch for production.