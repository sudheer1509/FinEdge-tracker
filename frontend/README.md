# FinEdge Frontend - Expense & Income Tracker

A modern, responsive expense and income tracker built with React, TypeScript, Vite, and Redux Toolkit.

## 🎯 Project Overview

This frontend application connects to the FinEdge backend API to provide users with a comprehensive financial tracking solution. The app allows users to manage their income and expenses, view analytics, and track spending patterns over time.

---

## 📊 Backend API Analysis

Based on the backend structure, the following endpoints are available:

### Authentication Endpoints
- `POST /api/v1/register` - Register new user
- `POST /api/v1/login` - User login (returns JWT token)
- `POST /api/v1/logout` - User logout

### Transaction Endpoints (Protected)
- `POST /api/v1/transactions` - Create new transaction (income/expense)
- `GET /api/v1/transactions` - Get all transactions
- `GET /api/v1/transactions/:id` - Get single transaction
- `PATCH /api/v1/transactions/:id` - Update transaction
- `DELETE /api/v1/transactions/:id` - Delete transaction

### Summary & Analytics Endpoints (Protected)
- `GET /api/v1/summary?month=&year=` - Get monthly summary
- `GET /api/v1/summary/analytics?category=&startDate=&endDate=` - Get analytics by category
- `GET /api/v1/summary/trends?year=` - Get monthly trends for a year

### Data Models
**User:**
```typescript
{
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'user';
}
```

**Transaction:**
```typescript
{
  _id: string;
  type: 'income' | 'expense';
  category: string;
  amount: number;
  date: string | Date;
}
```

---

## 🏗️ Recommended Tech Stack

### Core Technologies
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Fast build tool and dev server
- **Redux Toolkit** - State management
- **RTK Query** - API data fetching and caching

### Routing & Navigation
- **React Router v6** - Client-side routing

### UI/Styling
- **Tailwind CSS** - Utility-first CSS framework
- **Headless UI** or **Radix UI** - Accessible component primitives
- **Heroicons** or **Lucide React** - Icon library
- **Recharts** or **Chart.js with react-chartjs-2** - Data visualization

### Form Handling & Validation
- **React Hook Form** - Performant forms
- **Zod** or **Yup** - Schema validation

### HTTP Client
- **Axios** - HTTP requests (already configured with RTK Query)

### Date Handling
- **date-fns** or **Day.js** - Lightweight date utilities

### Additional Tools
- **clsx** or **classnames** - Conditional CSS classes
- **react-hot-toast** or **sonner** - Toast notifications
- **React Error Boundary** - Error handling

### Development Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Husky** - Git hooks
- **Vitest** or **Jest + React Testing Library** - Testing

---

## 📁 Recommended Folder Structure

```
frontend/
├── public/
│   └── favicon.ico
├── src/
│   ├── assets/              # Images, fonts, static files
│   │   ├── icons/
│   │   └── images/
│   ├── components/          # Reusable components
│   │   ├── common/          # Generic components
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Spinner.tsx
│   │   │   └── Card.tsx
│   │   ├── layout/          # Layout components
│   │   │   ├── Header.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Layout.tsx
│   │   └── features/        # Feature-specific components
│   │       ├── auth/
│   │       │   ├── LoginForm.tsx
│   │       │   └── RegisterForm.tsx
│   │       ├── transactions/
│   │       │   ├── TransactionList.tsx
│   │       │   ├── TransactionItem.tsx
│   │       │   ├── TransactionForm.tsx
│   │       │   └── TransactionFilters.tsx
│   │       ├── dashboard/
│   │       │   ├── SummaryCard.tsx
│   │       │   ├── RecentTransactions.tsx
│   │       │   └── QuickActions.tsx
│   │       └── analytics/
│   │           ├── CategoryChart.tsx
│   │           ├── TrendsChart.tsx
│   │           └── AnalyticsFilters.tsx
│   ├── features/            # Redux slices (feature-based)
│   │   ├── auth/
│   │   │   ├── authSlice.ts
│   │   │   └── authApi.ts   # RTK Query API
│   │   ├── transactions/
│   │   │   ├── transactionsSlice.ts
│   │   │   └── transactionsApi.ts
│   │   └── summary/
│   │       └── summaryApi.ts
│   ├── hooks/               # Custom React hooks
│   │   ├── useAuth.ts
│   │   ├── useDebounce.ts
│   │   └── useLocalStorage.ts
│   ├── layouts/             # Page layouts
│   │   ├── AuthLayout.tsx
│   │   └── DashboardLayout.tsx
│   ├── pages/               # Route pages
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── Dashboard.tsx
│   │   ├── Transactions.tsx
│   │   ├── Analytics.tsx
│   │   ├── Settings.tsx
│   │   └── NotFound.tsx
│   ├── store/               # Redux store configuration
│   │   ├── store.ts
│   │   └── hooks.ts         # Typed Redux hooks
│   ├── types/               # TypeScript types/interfaces
│   │   ├── transaction.types.ts
│   │   ├── user.types.ts
│   │   └── api.types.ts
│   ├── utils/               # Utility functions
│   │   ├── formatCurrency.ts
│   │   ├── formatDate.ts
│   │   ├── validation.ts
│   │   └── constants.ts
│   ├── services/            # API service layer
│   │   ├── api.ts           # Axios instance
│   │   └── authService.ts   # Auth utilities (token management)
│   ├── App.tsx              # Root component
│   ├── main.tsx             # Entry point
│   ├── router.tsx           # Routes configuration
│   └── index.css            # Global styles (Tailwind imports)
├── .env.example
├── .env
├── .eslintrc.cjs
├── .prettierrc
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
└── README.md
```

---

## 🎨 Feature Ideas & User Stories

### 1. **Authentication Module**
- Login page with email/password
- Registration page with validation
- Protected routes (redirect to login if not authenticated)
- Store JWT token in localStorage/sessionStorage
- Auto-logout on token expiration
- Password visibility toggle

### 2. **Dashboard Page**
- **Summary Cards:** Total income, total expenses, net balance (current month)
- **Quick Stats:** Month-over-month comparison
- **Recent Transactions:** Last 5-10 transactions
- **Category Breakdown:** Pie chart showing expense by category
- **Quick Action Buttons:** Add Income, Add Expense

### 3. **Transactions Management**
- **Transactions Table/List:**
  - Display all transactions with pagination or infinite scroll
  - Columns: Date, Type (Income/Expense), Category, Amount, Actions
  - Color-coded badges for income (green) and expense (red)
- **Add/Edit Transaction Form:**
  - Modal or side panel
  - Type selector (Income/Expense)
  - Category dropdown (or autocomplete)
  - Amount input (with currency symbol)
  - Date picker
  - Form validation
- **Delete Transaction:** Confirmation modal
- **Filtering & Search:**
  - Filter by type (income/expense)
  - Filter by category
  - Filter by date range
  - Search by amount or category

### 4. **Analytics & Reports Page**
- **Category Analytics:**
  - Bar chart or pie chart showing spending by category
  - Date range selector
  - Total and percentage per category
- **Monthly Trends:**
  - Line chart showing income vs. expense over months
  - Year selector
  - Highlight months with highest/lowest spending
- **Spending Patterns:**
  - Average daily/weekly/monthly spending
  - Top spending categories

### 5. **Settings/Profile Page** (Future Enhancement)
- Update user profile
- Change password
- Manage categories
- Theme toggle (dark/light mode)
- Currency preferences

### 6. **Responsive Design**
- Mobile-first approach
- Hamburger menu for mobile
- Touch-friendly buttons and inputs
- Adaptive charts for small screens

---

## 🔑 Key Features to Implement

### Phase 1: Core Functionality
1. ✅ Authentication (Login/Register/Logout)
2. ✅ Protected routes with authentication check
3. ✅ Dashboard with summary cards
4. ✅ Transaction CRUD operations
5. ✅ Basic filtering and search

### Phase 2: Enhanced Features
1. ✅ Analytics page with charts (Recharts/Chart.js)
2. ✅ Monthly trends visualization
3. ✅ Category-wise breakdown
4. ✅ Date range filters
5. ✅ Export transactions (CSV/PDF)

### Phase 3: Polish & UX
1. ✅ Loading states and skeletons
2. ✅ Error handling with toast notifications
3. ✅ Form validation with helpful messages
4. ✅ Smooth transitions and animations
5. ✅ Dark mode support
6. ✅ Responsive design for all screen sizes

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn or pnpm

### Installation Steps

1. **Initialize Vite Project:**
   ```bash
   npm create vite@latest frontend -- --template react-ts
   cd frontend
   npm install
   ```

2. **Install Core Dependencies:**
   ```bash
   # Redux & RTK Query
   npm install @reduxjs/toolkit react-redux
   
   # Router
   npm install react-router-dom
   
   # HTTP Client
   npm install axios
   
   # UI & Styling
   npm install tailwindcss postcss autoprefixer
   npx tailwindcss init -p
   
   # Forms & Validation
   npm install react-hook-form zod @hookform/resolvers
   
   # Charts
   npm install recharts
   
   # Date Handling
   npm install date-fns
   
   # Icons
   npm install lucide-react
   
   # Notifications
   npm install sonner
   
   # Utilities
   npm install clsx
   ```

3. **Install Dev Dependencies:**
   ```bash
   npm install -D eslint prettier eslint-config-prettier eslint-plugin-react-hooks @types/node
   ```

4. **Configure Tailwind CSS:**
   Update `tailwind.config.js`:
   ```js
   export default {
     content: [
       "./index.html",
       "./src/**/*.{js,ts,jsx,tsx}",
     ],
     theme: {
       extend: {},
     },
     plugins: [],
   }
   ```

5. **Create Environment Variables:**
   Create `.env` file:
   ```env
   VITE_API_BASE_URL=http://localhost:3000/api/v1
   ```

6. **Start Development Server:**
   ```bash
   npm run dev
   ```

---

## 🔐 Authentication Flow

1. User submits login credentials
2. Frontend sends POST to `/api/v1/login`
3. Backend returns JWT token
4. Store token in localStorage
5. Include token in Authorization header for protected requests:
   ```
   Authorization: Bearer <token>
   ```
6. On 401 response, clear token and redirect to login

---

## 📡 API Integration with RTK Query

Example RTK Query setup:

```typescript
// src/features/transactions/transactionsApi.ts
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const transactionsApi = createApi({
  reducerPath: 'transactionsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_BASE_URL,
    prepareHeaders: (headers) => {
      const token = localStorage.getItem('token');
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Transactions'],
  endpoints: (builder) => ({
    getTransactions: builder.query({
      query: () => '/transactions',
      providesTags: ['Transactions'],
    }),
    addTransaction: builder.mutation({
      query: (transaction) => ({
        url: '/transactions',
        method: 'POST',
        body: transaction,
      }),
      invalidatesTags: ['Transactions'],
    }),
    // ... more endpoints
  }),
});
```

---

## 🎨 Design Guidelines

### Color Scheme Suggestion
- **Primary:** Blue/Teal for actions and headers
- **Success/Income:** Green shades
- **Danger/Expense:** Red/Orange shades
- **Neutral:** Gray scale for backgrounds and text
- **Background:** Light gray or white (light mode)

### Typography
- Use system fonts or Google Fonts (Inter, Poppins, Roboto)
- Clear hierarchy: h1, h2, h3, body text

### Component Design
- Consistent spacing (use Tailwind's spacing scale)
- Rounded corners for modern look
- Subtle shadows for cards
- Hover states for interactive elements
- Focus states for accessibility

---

## 🧪 Testing Strategy

- **Unit Tests:** Test utility functions, hooks
- **Component Tests:** Test individual components with React Testing Library
- **Integration Tests:** Test Redux slices and API integration
- **E2E Tests:** Consider Playwright or Cypress for critical user flows

---

## 📦 Build & Deployment

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

Deploy to:
- **Vercel** (recommended for Vite projects)
- **Netlify**
- **AWS S3 + CloudFront**
- **GitHub Pages**

---

## 🔮 Future Enhancements

- **Recurring Transactions:** Set up automatic recurring income/expenses
- **Budget Goals:** Set monthly budget limits per category
- **Notifications:** Alert when approaching budget limits
- **Multi-currency Support:** Handle different currencies
- **Data Export:** Export reports as PDF or CSV
- **Receipt Upload:** Attach receipt images to transactions
- **Tags:** Add custom tags to transactions
- **Search with Elasticsearch:** Advanced search capabilities
- **PWA:** Make it a Progressive Web App for offline support

---

## 📚 Resources

- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [RTK Query](https://redux-toolkit.js.org/rtk-query/overview)
- [Tailwind CSS](https://tailwindcss.com/)
- [React Router](https://reactrouter.com/)
- [Vite](https://vitejs.dev/)

---

## 👨‍💻 Development Notes

- Follow React best practices (hooks, functional components)
- Use TypeScript strictly - avoid `any` types
- Keep components small and focused (Single Responsibility)
- Use custom hooks to extract reusable logic
- Implement proper error boundaries
- Add loading states for better UX
- Make API calls through RTK Query for caching benefits
- Use environment variables for configuration
- Write meaningful commit messages

---

## 🤝 Contributing

When contributing:
1. Create a feature branch
2. Follow the existing code style
3. Write tests for new features
4. Update documentation as needed
5. Submit a pull request

---

## 📄 License

[Your License Here]

---

**Happy Coding! 🚀**
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
