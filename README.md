# AeroNode - Flight Search Engine

A modern, responsive flight search application built with **React**, **TypeScript**, and **MUI**. This project integrates with the **Amadeus API** to provide real-time flight data, price trends, and advanced filtering.

## 🚀 Key Features

- **Real-time Search:** Asynchronous location search (Auto-complete) and flight offers.
- **Price Trend Visualization:** Interactive bar chart showing price variations using **Recharts**.
- **Complex Filtering:** Instant client-side filtering by price and number of stops.
- **Responsive Design:** Optimized for all screen sizes using a mobile-first approach.
- **State Management:** Lightweight and performant state handling with **Zustand**.

## 🛠 Tech Stack

- **Frontend:** React 19, TypeScript, Vite
- **UI Library:** Material UI (MUI)
- **State Management:** Zustand
- **Data Visualization:** Recharts
- **API Handling:** Axios
- **Date Utilities:** date-fns

## 🏗 Architecture Decisions

- **Zustand vs Redux:** Chose Zustand for its minimal boilerplate and excellent TypeScript support, which is ideal for a high-performance search interface.
- **Custom Flexbox Layout:** Prioritized `Box` and Flexbox layouts over complex Grid components to ensure maximum cross-browser compatibility and resolve deep TypeScript interface conflicts in modern MUI versions.
- **Type Safety:** Implemented strict TypeScript interfaces for all API responses and component props to ensure maintainability.

## 🏁 Getting Started

1. **Install dependencies:**
   ```bash
   npm install
2. **Run project on localhost:5173:**
   ```bash
   npm run dev