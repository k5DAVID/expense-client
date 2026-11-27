# Expense Tracker Client

A React app for tracking personal expenses. Each person has their own account and only sees their own expenses.

**Live app:** https://expense-client-umber.vercel.app

**Server:** https://express-practice-jrje.onrender.com (a free host that sleeps when idle, so the first request can take up to a minute)

## Features

- Sign up with a strong password (at least 8 characters, with a capital letter and a number), then log in
- Add, edit and delete expenses
- Server errors show in red under the form
- If your login has expired, the app returns to the login page when the list loads

## Run it locally

1. Run `npm install`.
2. Optional: create a `.env` file with `VITE_API_URL` set to the server address. Without it, the app uses `http://localhost:3000`.
3. Run `npm run dev` and open `http://localhost:5173`.

## Built with

React and Vite, hosted on Vercel. The server code is in a separate repository, express-practice.