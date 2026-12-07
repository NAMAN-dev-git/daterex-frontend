# DATEREX — Frontend Architecture

Version: 1.0

---

# Objective

Build a scalable, production-ready React application that follows modern frontend engineering principles.

The codebase must be modular, reusable, maintainable and backend-ready.

The application should support future expansion without major refactoring.

---

# Tech Stack

Frontend

* React 19+
* TypeScript
* Vite
* Tailwind CSS
* React Router DOM
* Framer Motion
* Recharts
* React Hook Form
* Zod
* Axios
* Lucide React
* TanStack Query
* Zustand

Future Backend

* FastAPI
* PostgreSQL
* JWT Authentication
* REST API

---

# Project Structure

```
frontend/
│
├── public/
│
├── src/
│
├── app/
│
├── assets/
│
├── components/
│   ├── common/
│   ├── layout/
│   ├── charts/
│   ├── forms/
│   ├── ui/
│   └── feedback/
│
├── features/
│   ├── auth/
│   ├── dashboard/
│   ├── upload/
│   ├── analysis/
│   ├── reports/
│   ├── forecast/
│   ├── library/
│   ├── integrations/
│   ├── settings/
│   └── account/
│
├── layouts/
│
├── pages/
│
├── routes/
│
├── services/
│
├── hooks/
│
├── context/
│
├── store/
│
├── utils/
│
├── types/
│
├── constants/
│
├── styles/
│
├── App.tsx
│
└── main.tsx
```

---

# Folder Responsibilities

## components

Reusable UI only.

Never place business logic here.

---

## features

Every feature owns its own:

* components
* hooks
* services
* types
* utilities

Feature modules should remain isolated.

---

## layouts

Contains only layouts.

Examples

* MarketingLayout
* DashboardLayout
* AuthLayout

---

## routes

Contains routing configuration only.

---

## services

API layer.

Never call APIs directly inside components.

---

## hooks

Reusable custom hooks.

---

## store

Global application state.

Use Zustand.

---

## types

Shared TypeScript interfaces.

---

## constants

Static values.

Route names.

Permissions.

Enums.

Configuration.

---

# Routing Strategy

Public Routes

* Landing
* Pricing
* Enterprise
* Documentation
* Login
* Signup

Protected Routes

* Dashboard
* Upload
* Analysis
* Reports
* Forecast
* Library
* Integrations
* Account

Unknown Route

Custom 404 Page

---

# Layout Strategy

Three layouts only.

Marketing Layout

Authentication Layout

Dashboard Layout

Every page must inherit one of these layouts.

---

# State Management

Use Zustand.

Keep global state minimal.

Examples

* User
* Workspace
* Theme
* Notifications

Keep feature-specific state local.

---

# API Layer

Never fetch inside components.

Always use:

services/

Example

AuthService

DashboardService

UploadService

AnalysisService

ReportService

ForecastService

Future backend integration should only require changing service implementations.

---

# Forms

Use

React Hook Form

Validation

Zod

Never manually validate forms.

---

# Error Handling

Every API call should support

* Loading
* Success
* Error

Never leave users without feedback.

---

# Loading Strategy

Use Skeleton Loaders.

Avoid spinning loaders whenever possible.

---

# Component Rules

Components must be

* Reusable
* Small
* Single responsibility
* Typed
* Accessible

Never duplicate UI.

---

# Naming Convention

Components

PascalCase

Example

DashboardCard.tsx

Hooks

useSomething

Example

useWorkspace.ts

Variables

camelCase

Constants

UPPER_SNAKE_CASE

Folders

lowercase

---

# Styling Rules

Tailwind only.

Avoid inline styles.

Avoid duplicated utility classes.

Extract reusable UI into components.

---

# Performance

Use lazy loading for pages.

Memoize expensive components when required.

Optimize chart rendering.

Do not over-render components.

---

# Security

Never store sensitive information in localStorage except temporary frontend authentication during development.

Prepare architecture for JWT integration later.

---

# Code Quality

Every file should have one clear responsibility.

Avoid files larger than 300–400 lines whenever practical.

Refactor repeated logic into reusable hooks or components.

---

# Documentation

Every feature should be understandable from its folder structure.

The architecture should allow new developers to contribute without confusion.

---

# Definition of Done

A milestone is complete only when:

* UI matches the design.
* Responsive behavior works.
* Components are reusable.
* Navigation works.
* Buttons perform meaningful actions.
* No console errors.
* No TypeScript errors.
* No duplicated code.
* Ready for backend integration.
