# 📱 React Native Animated Buttons Demo

## 🚀 Overview

This project is a **React Native UI demo** showcasing interactive and animated buttons with different behaviors such as:

* Bottom sheet popup
* Alert messages
* Toast notifications
* Dynamic color animation

It demonstrates how to build reusable UI components and handle user interactions effectively.

---

## ✨ Features

### 🔘 Animated Buttons

Custom reusable button component with:

* Press animation (scale + opacity)
* Smooth user interaction feedback
* Customizable color and label

---

### 📊 Button Actions

| Button       | Behavior                                 |
| ------------ | ---------------------------------------- |
| **Button 1** | Opens a Bottom Sheet                     |
| **Button 2** | Shows Alert                              |
| **Button 3** | Displays Toast (Android) / Alert (iOS)   |
| **Button 4** | Changes to random colors for 3–4 seconds |

---

### 📥 Bottom Sheet

* Slides up from bottom
* Dismiss on background tap or close button
* Smooth animation using `Animated API`

---

## 🧱 Project Structure

```
/components
  ├── AnimatedButton.js   # Reusable animated button
  ├── BottomSheet.js      # Custom bottom sheet component

/screens
  ├── DemoScreen.js       # Main screen showcasing buttons
```

---

## 🛠️ Technologies Used

* React Native
* React Hooks (`useState`, `useRef`, `useEffect`)
* Animated API
* react-native-linear-gradient

---

## ⚙️ Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
```

2. Install dependencies:

```bash
npm install
```

3. Install gradient package:

```bash
npm install react-native-linear-gradient
```

4. Run the app:

```bash
npx react-native run-android
# or
npx react-native run-ios
```

---

## 🎨 Key Implementations

### 1. Animated Button

* Uses `Animated.Value` for scale & opacity
* `Pressable` for handling press events

### 2. Bottom Sheet

* Uses `translateY` animation
* Controlled via `visible` state
* Custom overlay without `absoluteFillObject`

### 3. Random Color Animation

* Generates random HEX colors
* Updates every 300ms
* Stops after ~3.5 seconds