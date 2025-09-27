# Supa Tasks: A React Native & Supabase Task App


A modern, cross-platform task management application built with **React Native (Expo)** on the frontend and **Supabase** for a powerful, scalable backend. This project serves as a comprehensive template for building mobile apps featuring user authentication, real-time database interactions, and robust error handling.

## ✅ Features

-   **Secure User Authentication:** Full sign-up, sign-in, and sign-out functionality using Supabase Auth.
-   **Full CRUD for Tasks:** Create, Read, Update (toggle completion), and Delete tasks.
-   **Optimistic UI Updates:** The user interface responds instantly to actions for a snappy, native-like feel. If a backend operation fails, the UI gracefully reverts to its previous state.
-   **File-Based Routing:** Uses Expo Router for clean, intuitive navigation and protected routes.
-   **RPC Function:** Demonstrates calling a PostgreSQL function (`mark_all_completed`) directly from the app for bulk operations.
-   **Live Search:** Filter tasks in real-time with a client-side search implementation.
-   **Environment Variable Management:** Securely handles API keys using a `.env` file.

## 🛠️ Tech Stack

-   **Frontend:** [React Native](https://reactnative.dev/) via [Expo](https://expo.dev/)
-   **Backend-as-a-Service:** [Supabase](https://supabase.com/)
    -   **Authentication:** Supabase Auth
    -   **Database:** Supabase Postgres DB
    -   **Serverless Functions:** Supabase Edge Functions (via RPC)
-   **Navigation:** [Expo Router](https://docs.expo.dev/router/introduction/)
-   **State Management:** React Hooks (`useState`, `useEffect`, `useMemo`)
-   **Type Safety:** TypeScript
