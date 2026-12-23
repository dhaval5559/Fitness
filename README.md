# PulseFit — Fitness Tracker Website

A responsive React fitness website for daily activity tracking, fitness calculations, sport-specific training plans, and nutrition guidance.  
Built with **React + Vite** and a dark, animated UI.

---

## Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [How to Use](#how-to-use)
- [Live Walk Tracking (How It Works)](#live-walk-tracking-how-it-works)
- [Calculations Used](#calculations-used)
- [Customization](#customization)
- [Limitations & Notes](#limitations--notes)
- [Available Scripts](#available-scripts)

---

## Overview

**PulseFit** is a single-page fitness dashboard that helps users:
- Track daily steps and habits
- Count walk steps live using device motion sensors (mobile)
- Calculate BMI, BMR, TDEE, calorie target, and macros
- Calculate running pace
- Follow weekly training plans for **HYROX, Ironman, Marathon, and Strength + Athletic**
- Get simple nutrition suggestions and daily targets

> This project is for educational/motivational use. It is **not medical advice**.

---

## Features

### 1. Daily Tracker
- Step counter starts at **0** by default
- Default daily goal: **10,000 steps** (user can set a custom target manually)
- Progress ring + progress bar (updates in real time)
- Quick actions: `+500`, `+1000`, `-500`
- Manual custom step entry
- Live session step count (with reset)
- Extra daily stats:
  - Distance (km)
  - Calories burned (estimate)
  - Active minutes (+/-)
  - Water intake (glasses, out of 8)

### 2. Live Walk Tracking
- **Start / Pause live tracking** button
- Uses device motion sensor (`DeviceMotionEvent`) to detect steps
- Shows tracking status (starting/tracking/paused/unsupported/denied/error)
- Works best on mobile devices

### 3. Fitness Calculators
#### BMI & Calories
- Inputs: sex, age, height (cm), weight (kg), activity level, goal
- Outputs:
  - BMI + category
  - BMR (calories at rest)
  - TDEE (maintenance calories)
  - Daily calorie target (based on goal)
  - Suggested macros (protein, carbs, fats)

#### Pace Calculator
- Distance options: 5K, 10K, Half Marathon, Marathon
- Input finish time (hr/min/sec)
- Outputs:
  - Pace per km
  - Pace per mile
  - Average speed (km/h)
- Quick preset buttons included

### 4. Sport Training Plans
Choose from 4 plans:
- **HYROX** (Hybrid race)
- **Ironman 70.3 / 140.6** (Triathlon)
- **Marathon** (Endurance run)
- **Strength + Athletic** (Strength & conditioning)

Each plan includes:
- Plan description and focus
- Key stats (format/focus/weekly sessions)
- 7-day weekly schedule
- Coach tips

### 5. Nutrition Guidance
- Diet preference selector: Balanced / Vegetarian / Vegan / High protein
- 3 meal suggestion cards with calories and macros
- Daily nutrition targets synced with calculator results
- Nutrition tips (protein, carbs, hydration, micronutrients)

### 6. UI / UX
- Responsive design (desktop + mobile)
- Animated UI (hero animations, counters, scroll reveal, hover effects)
- Live-tracking visual state (pulse/shimmer)
- Supports `prefers-reduced-motion` for accessibility

---

## Tech Stack

- **Frontend:** React (JSX)
- **Build Tool:** Vite
- **Styling:** CSS (custom styles, no UI framework)
- **Language:** JavaScript
- **State Management:** React `useState`, `useMemo`, `useEffect`, `useRef`

---

## Project Structure

```text
fitness-tracker/
├─ public/
│  ├─ favicon.svg
│  └─ icons.svg
├─ src/
│  ├─ assets/
│  ├─ App.jsx        # Main app logic + UI (tracker, calculators, plans, nutrition)
│  ├─ App.css        # Component/section styles + animations
│  ├─ index.css      # Global styles/theme
│  └─ main.jsx       # React entry point
├─ index.html
├─ package.json
├─ vite.config.js
└─ README.md
```

---

## Getting Started

### Prerequisites
- **Node.js** (LTS recommended)
- **npm** (comes with Node.js)

### 1. Install dependencies
```bash
npm install
```

### 2. Run the development server
```bash
npm run dev
```

To test live walk tracking on your phone (same Wi-Fi network):
```bash
npm run dev -- --host
```
Then open the local/network URL shown in the terminal.

### 3. Build for production
```bash
npm run build
```

### 4. Preview production build
```bash
npm run preview
```

---

## How to Use

### Tracker Section
1. Set your daily step target (default is `10000`).
2. Add steps manually using `+500`, `+1000`, `-500`, or custom input.
3. For live counting, click **Start live tracking** and walk with your phone.
4. Track water intake and active minutes using the `+ / -` buttons.

### Calculators Section
1. Open **BMI & Calories** tab.
2. Enter your details (sex, age, height, weight, activity, goal).
3. View BMI, BMR, TDEE, calorie target, and macros.
4. Switch to **Pace calculator** tab to calculate running pace/speed.

### Training Section
1. Select a sport plan (HYROX / Ironman / Marathon / Strength).
2. Read the weekly schedule and coach tips.
3. Follow the plan consistently and adjust intensity to your level.

### Nutrition Section
1. Choose a diet preference.
2. Use meal ideas as a starting point.
3. Match your daily intake with the calculator targets.

---

## Live Walk Tracking (How It Works)

Live step counting uses the browser's `DeviceMotionEvent` (motion sensor/accelerometer data).

### `DeviceMotionEvent`
- The app listens to:
  ```js
  window.addEventListener('devicemotion', onMotion)
  ```
- It reads acceleration values (`x`, `y`, `z`) from `accelerationIncludingGravity`.
- On iOS/Safari, motion permission is requested after a user button tap.

### Why `x, y, z`?
- `x` = left/right movement
- `y` = up/down movement
- `z` = forward/backward movement

The app combines them into total magnitude:
```js
const mag = Math.sqrt(x*x + y*y + z*z);
```

### Gravity Filter (simple explanation)
Raw sensor data includes gravity, so the app separates gravity from actual movement using a simple low-pass filter:

```js
const g = gPrev * 0.9 + mag * 0.1; // estimated gravity (slow)
const v = mag - g;                 // movement signal (fast)
```

Then it detects step-like peaks/valleys in `v` (with thresholds + debounce) to count steps.

### Important
- Works best on a **mobile phone**
- Requires motion sensor support
- On iOS, allow motion permission
- Use **HTTPS** or **localhost** for reliable sensor access
- Desktop browsers usually cannot detect real walking steps

---

## Calculations Used

### BMI (Body Mass Index)
A rough indicator based on height and weight.

- **Formula:** `BMI = weight(kg) / (height(m) * height(m))`
- **Common ranges:**
  - `< 18.5` = Underweight
  - `18.5 - 24.9` = Healthy range
  - `25 - 29.9` = Overweight
  - `30+` = Obese range

### BMR (Basal Metabolic Rate)
Calories your body burns at rest for basic functions.

- **Method used:** Mifflin-St Jeor formula
- **Male:** `BMR = 10*weight + 6.25*height(cm) - 5*age + 5`
- **Female:** `BMR = 10*weight + 6.25*height(cm) - 5*age - 161`

### TDEE (Total Daily Energy Expenditure)
Estimated daily calories including activity.

- **Formula:** `TDEE = BMR * activityMultiplier`

### Goal Calories
- Lose fat: `TDEE - 400` (approx.)
- Maintain: `TDEE`
- Build muscle: `TDEE + 300` (approx.)

### Macros (estimate)
- Protein: `~1.8g per kg body weight`
- Fats: `~28% of target calories`
- Carbs: remaining calories

### Step Estimates
- Distance: `steps * 0.00076` km (approx.)
- Calories burned: `steps * 0.04 + activeMin * 7` (approx.)

### Pace
- Pace per km = total time / distance(km)
- Pace per mile = pace per km * 1.60934
- Speed = distance / time(hours)

> All values are estimates and may vary by person, device, and stride.

---

## Customization

You can easily customize the project by editing `src/App.jsx`:

- **Default step goal:** change `useState(10000)`
- **Starting steps:** change `useState(0)`
- **Training plans:** edit the `TRAINING` object
- **Meals and tips:** edit `MEALS` and `NUTRITION_TIPS`
- **Calculator formulas/defaults:** update calculator logic in `App.jsx`

UI styling can be changed in:
- `src/index.css` (theme/colors/global styles)
- `src/App.css` (layout, components, animations)

---

## Limitations & Notes

- Step counting is an **estimate** (not a medical/fitness-device grade measurement)
- Live tracking depends on device sensors and browser permissions
- No backend/database (data resets on refresh)
- Nutrition and calorie outputs are general guidance only
- For health, diet, or training advice specific to you, consult a qualified professional

---

## Available Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run preview   # Preview production build locally
npm run lint      # Run linting (if configured)
```

---

## Author / Project Note

**PulseFit** was created as a fitness tracking demo project featuring live step tracking, calculators, training plans, and nutrition guidance in one dashboard.
