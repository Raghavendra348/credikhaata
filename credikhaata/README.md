# CrediKhaata – Credit Ledger Management System

CrediKhaata is a responsive React.js web application designed for small shopkeepers who sell goods on credit to trusted customers.

The application helps shopkeepers:

- Manage customers
- Record credit sales (loans)
- Track repayments
- Monitor outstanding balances
- Identify overdue payments

The project is built using React.js and localStorage to simulate a simple credit management system without backend complexity.



## Features

### Authentication

- User Signup
- User Login
- Multiple user support
- Session persistence using localStorage
- Protected routes (unauthenticated users cannot access dashboard)

### Dashboard

- View all customers
- Outstanding balance tracking
- Next due date display
- Overdue customer highlighting
- Customer status:
  - Up-to-date
  - Overdue

### Customer Management

- Add new customers
- Store customer details
- View customer ledger/history

### Loan Management

- Add loans (credit sales)
- Track:
  - Item sold
  - Loan amount
  - Due date
  - Remaining balance

### Repayment Tracking

- Record repayments
- Update remaining balance automatically
- View repayment history

### Overdue Logic

A customer/loan becomes overdue when:

- Current date is greater than due date
- Remaining balance is greater than 0

Overdue customers and loans are highlighted visually.

### Responsive UI

Application works across:

- Desktop
- Tablet
- Mobile devices



## Tech Stack

- React.js (React 18+)
- React Router DOM
- React Hooks
- Context API
- CSS
- localStorage
