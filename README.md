# Calculator Win11

A Windows 11-styled calculator mobile app built with React Native and Expo.

## Features

- Standard arithmetic: addition, subtraction, multiplication, division
- Decimal number input and calculations
- Scientific functions: `1/x`, `x²`, `√x`, `%`
- Sign toggle (`+/-`)
- Division by zero error handling
- `CE`, `C`, and `⌫` (Backspace) input controls
- Calculation history panel (last 30 entries)
- Button press spring animations
- Windows 11 dark theme design

## Requirements

- [Node.js](https://nodejs.org/) 18 or higher
- [Expo Go](https://expo.dev/client) app on Android or iOS

## Installation

```bash
# Clone the repository
git clone https://github.com/yaroslavmartinenko/Zalik_Pik.git
cd Zalik_Pik

# Install dependencies
npm install
```

## Running the App

```bash
npx expo start
```

Scan the QR code with **Expo Go** (Android) or the **Camera** app (iOS).

## Project Structure

```
├── App.js                   # Root component, layout and history modal
├── components/
│   ├── Button.js            # Animated calculator button
│   ├── ButtonGrid.js        # Full 6-row button grid
│   ├── Display.js           # Expression and value display
│   └── History.js           # Sliding history panel
├── constants/
│   └── buttons.js           # Button layout configuration
└── hooks/
    └── useCalculator.js     # Calculator state and logic
```
