# Product Requirements Document (PRD)

## Product Name

**FuelMate** (working title)

## Overview

FuelMate is a clean, simple, and responsive web application that helps groups of people fairly calculate the fuel cost for a trip and split it among participants. It removes confusion, awkward math, and disputes by providing an instant, transparent breakdown of total fuel usage, total cost, and per-person share.

The product is inspired by tools like trip split calculators but redesigned with a modern, friendly UI and minimal cognitive load, optimized for both mobile and desktop use.

---

## Problem Statement

When friends or colleagues travel together, especially by car, calculating fuel expenses is often confusing and inconsistent. People struggle with:

* Converting distance and mileage into fuel usage
* Accounting for fluctuating fuel prices
* Deciding whether the vehicle owner should share the cost
* Quickly splitting costs fairly among participants

This leads to delays, manual calculations, and sometimes unfair cost sharing.

---

## Goals & Objectives

* Allow users to calculate fuel cost accurately in under 30 seconds
* Make cost splitting transparent and easy to understand
* Work seamlessly on mobile phones during trips
* Require no sign-up or learning curve

**Success Metrics**

* Time to complete calculation < 30 seconds
* High task completion rate (>95%)
* Repeat usage for multiple trips

---

## Target Users

* Groups of friends on road trips
* Colleagues carpooling for work
* Families planning long drives
* Vehicle owners who want fair cost sharing

---

## Core User Flow

1. User opens the app
2. User enters trip and vehicle details
3. User selects fuel type or enters a custom fuel price
4. User selects number of people sharing the cost
5. User chooses whether the vehicle owner is included in the split
6. App instantly displays fuel usage, total cost, and per-person cost

---

## Functional Requirements

### Inputs

* **Trip Distance**

  * Numeric input
  * Units: km (default), extensible to miles later

* **Vehicle Mileage / Fuel Efficiency**

  * Numeric input
  * Unit: km per litre

* **Fuel Price**

  * Preset options: Petrol, Diesel
  * Custom price input option
  * Currency support (default: ₹)

* **Number of People**

  * Integer input
  * Minimum: 1

* **Include Vehicle Owner Toggle**

  * Yes / No toggle
  * If "No", owner is excluded from cost division

---

## Calculation Logic

* **Fuel Required (litres)**

  * Distance ÷ Mileage

* **Total Fuel Cost**

  * Fuel Required × Fuel Price

* **Cost Per Person**

  * If *vehicle owner is included*:

    * Total Fuel Cost ÷ Total number of people
  * If *vehicle owner is excluded*:

    * Total Fuel Cost ÷ Number of non-owner passengers

* **Owner Handling (UX Rule)**

  * When the owner is excluded, the app explicitly displays:

    * “Vehicle owner pays ₹0”
    * “Owner excluded from split” (short explanatory note)

---

## Output Requirements

* Display results instantly after input
* Clear visual separation between:

  * Fuel required
  * Total cost
  * Cost per person

### Sample Output

* Total fuel required: 20 litres
* Total fuel cost: ₹2000
* Cost per person: ₹500

---

## Non-Functional Requirements

### Usability

* One-screen experience
* Large, readable inputs
* Friendly language (no technical jargon)

### Performance

* Instant calculations (no loading states)

### Responsiveness

* Mobile-first design
* Optimized for touch input

### Accessibility

* High contrast text
* Clear labels and helper text

---

## Design & UI Guidelines

* Clean, minimal layout
* Soft background colors (cream / neutral tones)
* Rounded cards and inputs
* Subtle animations on result updates
* Friendly typography (Inter / similar)

---

## Out of Scope (v1)

* User accounts or login
* Saving trip history
* Multi-currency conversion
* Fuel price auto-fetching

---

## Future Enhancements

* Save and share trip summaries
* Currency selector
* Mileage presets by vehicle type
* Cost breakdown sharing via link or image
* Dark mode

---

## Assumptions & Constraints

* User provides accurate inputs
* Internet connection available
* Calculations remain client-side

---

## Risks

* Confusion around mileage units
* Disagreements on including owner (mitigated via toggle)

---

## Launch Criteria

* Fully responsive UI
* Accurate calculations
* Works across modern browsers
* No critical usability issues
