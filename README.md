# Buy-Sell App

A full-stack marketplace web application for buying and selling items.

- **Backend repository:** https://github.com/benvonn/IbuyBackend

## Tech Stack
- **Frontend:** React
- **Backend:** ASP.NET Core (C#), Entity Framework Core
- **Database:** SQL Server

## Features
- Cookie-session user authentication (sign up, log in, log out)
- Browse active and recently sold listings (sold items expire from the public list after 3 days)
- View item details and seller contact information
- Post items for sale with a fixed price or "Negotiable" option
- Manage your own listings (mark as sold, delete)
- Edit preferred contact information from your profile

## Project Structure

```text
├── public/                 # Static assets and HTML entry point
├── qa/                     # Workspace for QA & test tooling
└── src/
    ├── config/api.js       # Environment-configurable backend URL
    ├── utils/              # Shared helpers (price formatting)
    ├── component-styling/  # Component stylesheets
    └── components/
        ├── content-container/  # MainContent.js (navigation & section switching)
        ├── itemList/           # BuyList.js, item_details.js
        ├── SellForms/          # Sell.js
        ├── userforms/          # login_form.js, signup_form.js
        └── UserProfile/        # UserMinibox.js, UserProfile.js, UserItems.js
```

## Getting Started

### Frontend (React)
1. Optionally copy `.env.example` to `.env` if your backend runs on a different URL (defaults to `http://localhost:5069`):
   ```bash
   cp .env.example .env
   ```
2. Install dependencies and start the development server:
   ```bash
   npm install
   npm start
   ```

### Backend (ASP.NET Core)
1. Clone the [IbuyBackend](https://github.com/benvonn/IbuyBackend) repository.
2. Ensure SQL Server LocalDB is accessible.
3. Apply migrations and run the API:
   ```bash
   dotnet ef database update
   dotnet run
   ```

## Testing

Run the Jest test runner:
```bash
npm test
```

The `qa/` directory is set up as a dedicated workspace for QA and test automation tools.
