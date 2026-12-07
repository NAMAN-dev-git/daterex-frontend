# DATEREX — Component Library Specification

Version: 1.0

---

# Objective

Create a reusable component system for the entire application.

Every UI element should be reusable.

Avoid duplicate implementations.

The component library should be scalable and easy to maintain.

---

# Design Principles

Every component should be:

* Reusable
* Accessible
* Responsive
* Typed
* Modular
* Documented
* Easy to extend

---

# Global Components

These components must exist only once and be reused throughout the application.

## Navigation

* Navbar
* Sidebar
* Breadcrumb
* Footer

---

## Buttons

Support the following variants:

* Primary
* Secondary
* Outline
* Ghost
* Danger
* Success
* Icon Button
* Loading Button

Every button must support:

* Hover
* Active
* Focus
* Disabled
* Loading

---

## Inputs

Reusable components:

* Text Input
* Password Input
* Search Input
* Textarea
* Select
* Multi Select
* Checkbox
* Radio
* Switch
* Date Picker
* File Upload

---

## Cards

Reusable cards:

* KPI Card
* Chart Card
* Report Card
* Dataset Card
* Integration Card
* User Card
* Activity Card
* Forecast Card

All cards must use consistent spacing, border radius and shadows.

---

## Charts

Reusable wrappers for:

* Line Chart
* Bar Chart
* Area Chart
* Pie Chart
* Donut Chart

Use Recharts.

Charts must accept dynamic data.

---

## Tables

Reusable DataTable component.

Features:

* Search
* Sort
* Filter
* Pagination
* Empty State
* Loading State
* Responsive Layout

---

## Modals

Reusable modal component.

Use for:

* Delete Confirmation
* Settings
* Forgot Password
* Invite User
* Integration Setup

---

## Drawers

Reusable side drawer.

Used for:

* Notifications
* User Profile
* Filters
* Quick Actions

---

## Toast Notifications

Support:

* Success
* Error
* Warning
* Information

Auto dismiss with optional manual close.

---

## Feedback Components

* Skeleton Loader
* Empty State
* Error State
* Loading Spinner

Every async page should use these consistently.

---

## AI Components

Reusable:

* AI Chat Bubble
* Suggestion Card
* Insight Card
* Recommendation Card
* AI Response Block

---

## Upload Components

Reusable:

* Drag & Drop Area
* Upload Progress
* File Preview
* Upload Status

---

## Dashboard Widgets

Reusable:

* KPI Summary
* Revenue Widget
* Growth Widget
* Dataset Summary
* Recent Activity
* Quick Actions

---

## User Components

Reusable:

* Avatar
* User Menu
* Profile Summary
* Workspace Switcher

---

# Component Rules

Every component should:

* Accept props
* Avoid hardcoded values
* Support dark mode (future)
* Be responsive
* Be accessible

---

# Reuse Policy

If the same UI appears twice,

create a reusable component.

Never duplicate UI.

---

# Folder Structure

Suggested structure:

components/

* common/
* ui/
* layout/
* charts/
* forms/
* feedback/

Feature-specific components should live inside their respective feature folders.

---

# Definition of Done

The component library is complete when:

* Every repeated UI element has been converted into a reusable component.
* Components are typed.
* Components are documented.
* Components are responsive.
* Components are accessible.
* Components are backend-ready.
