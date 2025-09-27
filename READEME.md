# Supa Tasks - A React Native & Supabase Task Management App

A simple and modern task management application built with React Native (Expo) for the frontend and Supabase for the backend. This project demonstrates core concepts like user authentication, real-time database operations, and optimistic UI updates.

## Features

*   **User Authentication:** Secure sign-up and sign-in with email/password and Google OAuth.
*   **Task Management (CRUD):** Create, Read, Update, and Delete tasks.
*   **Optimistic UI Updates:** UI responds instantly to user actions (add, toggle, delete) and reverts on failure for a smooth user experience.
*   **Real-time Database:** Utilizes Supabase subscriptions (though not explicitly in this version, the backend is ready for it).
*   **Task Filtering:** A simple search functionality to filter tasks by title.
*   **Bulk Actions:** "Mark All as Completed" feature using a Supabase RPC function.

## Tech Stack

*   **Frontend:** React Native with Expo
*   **Navigation:** Expo Router
*   **Backend:** Supabase (PostgreSQL Database, Auth, RPC Functions)
*   **Styling:** React Native StyleSheet

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

*   Node.js (LTS version recommended)
*   Git
*   Expo Go app on your physical device (iOS or Android) or a configured simulator/emulator.
*   A Supabase account.

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/YOUR_USERNAME/supa-tasks.git
    cd supa-tasks
    ```

2.  **Install NPM packages:**
    ```bash
    npm install
    ```

3.  **Set up your Supabase backend:**
    *   Go to [Supabase](https://supabase.com/) and create a new project.
    *   Inside your project, go to the **SQL Editor** and run the SQL queries found in the `database_setup.sql` file of this repository to create the `tasks` table and the `mark_all_completed` function. (Note: You will need to create this file from the SQL I provided earlier).
    *   Go to **Authentication -> Providers** and enable the **Google** provider. Follow the instructions to add your Google OAuth credentials.
    *   Go to **Authentication -> URL Configuration** and add your app's redirect URI to the list of "Redirect URLs". For Expo Go, this will look like: `exp://<your-lan-ip-address>:<port>/--/` or for a custom scheme: `yourappscheme://oauth`.

4.  **Create an environment file:**
    *   Create a file named `.env` in the root of the project.
    *   Go to **Project Settings -> API** in your Supabase dashboard.
    *   Copy your Project URL and anon (public) Key into the `.env` file like this:

    ```
    EXPO_PUBLIC_SUPABASE_URL="YOUR_SUPABASE_URL"
    EXPO_PUBLIC_SUPABASE_ANON_KEY="YOUR_SUPABASE_ANON_KEY"
    ```

5.  **Run the application:**
    ```bash
    npm start
    ```
    Scan the QR code with the Expo Go app on your phone, or press `i` for iOS Simulator / `a` for Android Emulator.

