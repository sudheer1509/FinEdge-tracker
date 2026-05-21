# FinEdge Frontend - Step-by-Step Implementation Plan

This guide provides a detailed, beginner-friendly roadmap for building the FinEdge expense tracker frontend. Follow each step sequentially to build a solid understanding of React, TypeScript, and modern frontend development.

---

## 📋 Table of Contents

1. [Project Setup](#phase-1-project-setup)
2. [Basic Configuration](#phase-2-basic-configuration)
3. [Project Structure](#phase-3-project-structure)
4. [Utilities & Types](#phase-4-utilities--types)
5. [Redux Store Setup](#phase-5-redux-store-setup)
6. [Authentication](#phase-6-authentication)
7. [Routing](#phase-7-routing--navigation)
8. [Common Components](#phase-8-common-components)
9. [Layout Components](#phase-9-layout-components)
10. [Dashboard](#phase-10-dashboard-page)
11. [Transactions](#phase-11-transactions-management)
12. [Analytics](#phase-12-analytics--reports)
13. [Enhancements](#phase-13-polish--enhancements)

---

## Phase 1: Project Setup

### Step 1.1: Initialize Vite Project

**What you'll do:** Create a new React + TypeScript project using Vite.

**Commands to run:**
```bash
# Navigate to the finEdge directory
cd d:\Projects\zz\react\finEdge

# Create Vite project (choose React + TypeScript template)
npm create vite@latest frontend -- --template react-ts

# Navigate to frontend folder
cd frontend

# Install dependencies
npm install
```

**What happens:** Vite creates a basic React + TypeScript project with hot module replacement (HMR).

---

### Step 1.2: Install Core Dependencies

**What you'll do:** Install all necessary packages for the project.

**Commands to run:**
```bash
# Redux & State Management
npm install @reduxjs/toolkit react-redux

# Routing
npm install react-router-dom

# HTTP Client
npm install axios

# Forms & Validation
npm install react-hook-form zod @hookform/resolvers

# Date Handling
npm install date-fns

# Icons
npm install lucide-react

# Notifications
npm install sonner

# Utilities
npm install clsx
```

**What each does:**
- `@reduxjs/toolkit` + `react-redux`: State management
- `react-router-dom`: Navigation between pages
- `axios`: Making HTTP requests to backend
- `react-hook-form`: Handling forms efficiently
- `zod`: Schema validation
- `date-fns`: Date formatting utilities
- `lucide-react`: Icon components
- `sonner`: Toast notifications
- `clsx`: Conditional CSS class names

---

### Step 1.3: Install Tailwind CSS

**Commands to run:**
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

**What happens:** Installs Tailwind CSS and creates config files.

---

### Step 1.4: Install Chart Library

**Command to run:**
```bash
npm install recharts
```

**What it does:** Provides React components for creating charts and graphs.

---

### Step 1.5: Install Dev Dependencies

**Command to run:**
```bash
npm install -D @types/node
```

**What it does:** Adds TypeScript types for Node.js modules.

---

## Phase 2: Basic Configuration

### Step 2.1: Configure Tailwind CSS

**File to edit:** `tailwind.config.js`

**Replace entire content with:**
```js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
      },
    },
  },
  plugins: [],
}
```

**What it does:** Configures Tailwind to scan your React files and adds a custom primary color palette.

---

### Step 2.2: Configure Global CSS

**File to edit:** `src/index.css`

**Replace entire content with:**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-gray-50 text-gray-900;
  }
}

@layer components {
  .btn-primary {
    @apply bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors;
  }
  
  .btn-secondary {
    @apply bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors;
  }
  
  .input-field {
    @apply w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500;
  }
  
  .card {
    @apply bg-white rounded-lg shadow-md p-6;
  }
}
```

**What it does:** Imports Tailwind directives and creates reusable CSS classes for buttons, inputs, and cards.

---

### Step 2.3: Configure Vite Path Aliases

**File to edit:** `vite.config.ts`

**Replace entire content with:**
```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
      '@features': path.resolve(__dirname, './src/features'),
      '@pages': path.resolve(__dirname, './src/pages'),
      '@hooks': path.resolve(__dirname, './src/hooks'),
      '@utils': path.resolve(__dirname, './src/utils'),
      '@types': path.resolve(__dirname, './src/types'),
      '@services': path.resolve(__dirname, './src/services'),
      '@store': path.resolve(__dirname, './src/store'),
    },
  },
})
```

**What it does:** Allows you to use `@` imports instead of relative paths (e.g., `@components/Button` instead of `../../components/Button`).

---

### Step 2.4: Update TypeScript Config

**File to edit:** `tsconfig.json`

**Add to `compilerOptions` object:**
```json
{
  "compilerOptions": {
    // ... existing options
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"],
      "@components/*": ["./src/components/*"],
      "@features/*": ["./src/features/*"],
      "@pages/*": ["./src/pages/*"],
      "@hooks/*": ["./src/hooks/*"],
      "@utils/*": ["./src/utils/*"],
      "@types/*": ["./src/types/*"],
      "@services/*": ["./src/services/*"],
      "@store/*": ["./src/store/*"]
    }
  }
}
```

**What it does:** Makes TypeScript understand the path aliases.

---

### Step 2.5: Create Environment Variables

**File to create:** `.env`

**Content:**
```env
VITE_API_BASE_URL=http://localhost:3000/api/v1
```

**File to create:** `.env.example`

**Content:**
```env
VITE_API_BASE_URL=http://localhost:3000/api/v1
```

**What it does:** Stores configuration (like API URL) that can change between environments.

---

## Phase 3: Project Structure

### Step 3.1: Create Folder Structure

**Commands to run:**
```bash
# In the frontend folder
mkdir -p src/components/common
mkdir -p src/components/layout
mkdir -p src/components/features/auth
mkdir -p src/components/features/transactions
mkdir -p src/components/features/dashboard
mkdir -p src/components/features/analytics
mkdir -p src/features/auth
mkdir -p src/features/transactions
mkdir -p src/features/summary
mkdir -p src/hooks
mkdir -p src/layouts
mkdir -p src/pages
mkdir -p src/store
mkdir -p src/types
mkdir -p src/utils
mkdir -p src/services
```

**What it does:** Creates folders for organized code structure.

---

## Phase 4: Utilities & Types

### Step 4.1: Create TypeScript Types

**File to create:** `src/types/user.types.ts`

**Content:**
```typescript
export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}
```

**What it does:** Defines TypeScript types for user-related data.

---

**File to create:** `src/types/transaction.types.ts`

**Content:**
```typescript
export type TransactionType = 'income' | 'expense';

export interface Transaction {
  _id: string;
  type: TransactionType;
  category: string;
  amount: number;
  date: string;
}

export interface CreateTransactionRequest {
  type: TransactionType;
  category: string;
  amount: number;
  date?: string;
}

export interface UpdateTransactionRequest extends Partial<CreateTransactionRequest> {}

export interface TransactionFilters {
  type?: TransactionType;
  category?: string;
  startDate?: string;
  endDate?: string;
}
```

**What it does:** Defines types for transaction data.

---

**File to create:** `src/types/summary.types.ts`

**Content:**
```typescript
export interface MonthlySummary {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  month: number;
  year: number;
}

export interface CategoryAnalytics {
  category: string;
  total: number;
  count: number;
  percentage: number;
}

export interface MonthlyTrend {
  month: string;
  income: number;
  expense: number;
  balance: number;
}
```

**What it does:** Defines types for summary and analytics data.

---

### Step 4.2: Create Utility Functions

**File to create:** `src/utils/constants.ts`

**Content:**
```typescript
export const EXPENSE_CATEGORIES = [
  'Food',
  'Transportation',
  'Shopping',
  'Entertainment',
  'Healthcare',
  'Bills',
  'Education',
  'Other',
] as const;

export const INCOME_CATEGORIES = [
  'Salary',
  'Business',
  'Investment',
  'Gift',
  'Other',
] as const;

export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
] as const;
```

**What it does:** Defines constants used throughout the app.

---

**File to create:** `src/utils/formatCurrency.ts`

**Content:**
```typescript
export const formatCurrency = (amount: number, currency: string = 'USD'): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount);
};

export const formatNumber = (amount: number): string => {
  return new Intl.NumberFormat('en-US').format(amount);
};
```

**What it does:** Formats numbers as currency (e.g., 1000 → $1,000.00).

---

**File to create:** `src/utils/formatDate.ts`

**Content:**
```typescript
import { format, parseISO } from 'date-fns';

export const formatDate = (date: string | Date, pattern: string = 'MMM dd, yyyy'): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, pattern);
};

export const formatDateForApi = (date: Date): string => {
  return format(date, 'yyyy-MM-dd');
};

export const getCurrentMonth = (): number => {
  return new Date().getMonth() + 1; // 1-12
};

export const getCurrentYear = (): number => {
  return new Date().getFullYear();
};
```

**What it does:** Provides date formatting utilities.

---

**File to create:** `src/utils/validation.ts`

**Content:**
```typescript
import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const transactionSchema = z.object({
  type: z.enum(['income', 'expense']),
  category: z.string().min(1, 'Category is required'),
  amount: z.number().positive('Amount must be positive'),
  date: z.string().optional(),
});
```

**What it does:** Defines validation schemas using Zod for forms.

---

## Phase 5: Redux Store Setup

### Step 5.1: Create API Service

**File to create:** `src/services/api.ts`

**Content:**
```typescript
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
```

**What it does:** Creates an Axios instance with automatic token handling and error interceptors.

---

### Step 5.2: Create Auth Slice

**File to create:** `src/features/auth/authSlice.ts`

**Content:**
```typescript
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User } from '@types/user.types';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

const initialState: AuthState = {
  user: null,
  token: localStorage.getItem('token'),
  isAuthenticated: !!localStorage.getItem('token'),
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ user: User; token: string }>
    ) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      localStorage.setItem('token', action.payload.token);
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      localStorage.removeItem('token');
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
```

**What it does:** Creates Redux slice for authentication state management.

---

### Step 5.3: Create Auth API (RTK Query)

**File to create:** `src/features/auth/authApi.ts`

**Content:**
```typescript
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  User,
} from '@types/user.types';

export const authApi = createApi({
  reducerPath: 'authApi',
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
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: (credentials) => ({
        url: '/login',
        method: 'POST',
        body: credentials,
      }),
    }),
    register: builder.mutation<LoginResponse, RegisterRequest>({
      query: (userData) => ({
        url: '/register',
        method: 'POST',
        body: userData,
      }),
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation } = authApi;
```

**What it does:** Creates RTK Query API for authentication endpoints.

---

### Step 5.4: Create Transactions API

**File to create:** `src/features/transactions/transactionsApi.ts`

**Content:**
```typescript
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import {
  Transaction,
  CreateTransactionRequest,
  UpdateTransactionRequest,
} from '@types/transaction.types';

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
  tagTypes: ['Transactions', 'Summary'],
  endpoints: (builder) => ({
    getTransactions: builder.query<Transaction[], void>({
      query: () => '/transactions',
      providesTags: ['Transactions'],
    }),
    getTransactionById: builder.query<Transaction, string>({
      query: (id) => `/transactions/${id}`,
    }),
    addTransaction: builder.mutation<Transaction, CreateTransactionRequest>({
      query: (transaction) => ({
        url: '/transactions',
        method: 'POST',
        body: transaction,
      }),
      invalidatesTags: ['Transactions', 'Summary'],
    }),
    updateTransaction: builder.mutation<
      Transaction,
      { id: string; data: UpdateTransactionRequest }
    >({
      query: ({ id, data }) => ({
        url: `/transactions/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['Transactions', 'Summary'],
    }),
    deleteTransaction: builder.mutation<void, string>({
      query: (id) => ({
        url: `/transactions/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Transactions', 'Summary'],
    }),
  }),
});

export const {
  useGetTransactionsQuery,
  useGetTransactionByIdQuery,
  useAddTransactionMutation,
  useUpdateTransactionMutation,
  useDeleteTransactionMutation,
} = transactionsApi;
```

**What it does:** Creates RTK Query API for transaction CRUD operations with automatic cache invalidation.

---

### Step 5.5: Create Summary API

**File to create:** `src/features/summary/summaryApi.ts`

**Content:**
```typescript
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import {
  MonthlySummary,
  CategoryAnalytics,
  MonthlyTrend,
} from '@types/summary.types';

export const summaryApi = createApi({
  reducerPath: 'summaryApi',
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
  tagTypes: ['Summary'],
  endpoints: (builder) => ({
    getMonthlySummary: builder.query<
      MonthlySummary,
      { month?: number; year?: number }
    >({
      query: ({ month, year }) => ({
        url: '/summary',
        params: { month, year },
      }),
      providesTags: ['Summary'],
    }),
    getAnalytics: builder.query<
      CategoryAnalytics[],
      { category?: string; startDate?: string; endDate?: string }
    >({
      query: (params) => ({
        url: '/summary/analytics',
        params,
      }),
      providesTags: ['Summary'],
    }),
    getMonthlyTrends: builder.query<MonthlyTrend[], { year?: number }>({
      query: ({ year }) => ({
        url: '/summary/trends',
        params: { year },
      }),
      providesTags: ['Summary'],
    }),
  }),
});

export const {
  useGetMonthlySummaryQuery,
  useGetAnalyticsQuery,
  useGetMonthlyTrendsQuery,
} = summaryApi;
```

**What it does:** Creates RTK Query API for summary and analytics endpoints.

---

### Step 5.6: Configure Redux Store

**File to create:** `src/store/store.ts`

**Content:**
```typescript
import { configureStore } from '@reduxjs/toolkit';
import authReducer from '@features/auth/authSlice';
import { authApi } from '@features/auth/authApi';
import { transactionsApi } from '@features/transactions/transactionsApi';
import { summaryApi } from '@features/summary/summaryApi';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [authApi.reducerPath]: authApi.reducer,
    [transactionsApi.reducerPath]: transactionsApi.reducer,
    [summaryApi.reducerPath]: summaryApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authApi.middleware,
      transactionsApi.middleware,
      summaryApi.middleware
    ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

**What it does:** Configures the Redux store with all reducers and RTK Query APIs.

---

**File to create:** `src/store/hooks.ts`

**Content:**
```typescript
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

**What it does:** Creates typed Redux hooks for TypeScript.

---

## Phase 6: Authentication

### Step 6.1: Create Custom Auth Hook

**File to create:** `src/hooks/useAuth.ts`

**Content:**
```typescript
import { useAppSelector, useAppDispatch } from '@store/hooks';
import { logout } from '@features/auth/authSlice';
import { useNavigate } from 'react-router-dom';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return {
    user,
    isAuthenticated,
    logout: handleLogout,
  };
};
```

**What it does:** Provides easy access to auth state and logout functionality.

---

### Step 6.2: Create Login Form Component

**File to create:** `src/components/features/auth/LoginForm.tsx`

**Content:**
```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema } from '@utils/validation';
import { LoginRequest } from '@types/user.types';
import { useLoginMutation } from '@features/auth/authApi';
import { setCredentials } from '@features/auth/authSlice';
import { useAppDispatch } from '@store/hooks';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

export const LoginForm = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [login, { isLoading }] = useLoginMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginRequest>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginRequest) => {
    try {
      const result = await login(data).unwrap();
      dispatch(setCredentials(result));
      toast.success('Login successful!');
      navigate('/dashboard');
    } catch (error: any) {
      toast.error(error?.data?.message || 'Login failed');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label htmlFor="email" className="block text-sm font-medium mb-1">
          Email
        </label>
        <input
          {...register('email')}
          type="email"
          id="email"
          className="input-field"
          placeholder="you@example.com"
        />
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium mb-1">
          Password
        </label>
        <input
          {...register('password')}
          type="password"
          id="password"
          className="input-field"
          placeholder="••••••••"
        />
        {errors.password && (
          <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="btn-primary w-full"
      >
        {isLoading ? 'Logging in...' : 'Login'}
      </button>
    </form>
  );
};
```

**What it does:** Creates a login form with validation and API integration.

---

### Step 6.3: Create Register Form Component

**File to create:** `src/components/features/auth/RegisterForm.tsx`

**Content:**
```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema } from '@utils/validation';
import { RegisterRequest } from '@types/user.types';
import { useRegisterMutation } from '@features/auth/authApi';
import { setCredentials } from '@features/auth/authSlice';
import { useAppDispatch } from '@store/hooks';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

export const RegisterForm = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [register, { isLoading }] = useRegisterMutation();

  const {
    register: registerField,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterRequest>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterRequest) => {
    try {
      const result = await register(data).unwrap();
      dispatch(setCredentials(result));
      toast.success('Registration successful!');
      navigate('/dashboard');
    } catch (error: any) {
      toast.error(error?.data?.message || 'Registration failed');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium mb-1">
          Name
        </label>
        <input
          {...registerField('name')}
          type="text"
          id="name"
          className="input-field"
          placeholder="John Doe"
        />
        {errors.name && (
          <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium mb-1">
          Email
        </label>
        <input
          {...registerField('email')}
          type="email"
          id="email"
          className="input-field"
          placeholder="you@example.com"
        />
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium mb-1">
          Password
        </label>
        <input
          {...registerField('password')}
          type="password"
          id="password"
          className="input-field"
          placeholder="••••••••"
        />
        {errors.password && (
          <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="btn-primary w-full"
      >
        {isLoading ? 'Registering...' : 'Register'}
      </button>
    </form>
  );
};
```

**What it does:** Creates a registration form with validation.

---

## Phase 7: Routing & Navigation

### Step 7.1: Create Protected Route Component

**File to create:** `src/components/common/ProtectedRoute.tsx`

**Content:**
```typescript
import { Navigate } from 'react-router-dom';
import { useAppSelector } from '@store/hooks';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};
```

**What it does:** Redirects unauthenticated users to login page.

---

### Step 7.2: Create Router Configuration

**File to create:** `src/router.tsx`

**Content:**
```typescript
import { createBrowserRouter } from 'react-router-dom';
import { ProtectedRoute } from '@components/common/ProtectedRoute';
import LoginPage from '@pages/Login';
import RegisterPage from '@pages/Register';
import DashboardPage from '@pages/Dashboard';
import TransactionsPage from '@pages/Transactions';
import AnalyticsPage from '@pages/Analytics';
import NotFoundPage from '@pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/dashboard" replace />,
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/register',
    element: <RegisterPage />,
  },
  {
    path: '/dashboard',
    element: (
      <ProtectedRoute>
        <DashboardPage />
      </ProtectedRoute>
    ),
  },
  {
    path: '/transactions',
    element: (
      <ProtectedRoute>
        <TransactionsPage />
      </ProtectedRoute>
    ),
  },
  {
    path: '/analytics',
    element: (
      <ProtectedRoute>
        <AnalyticsPage />
      </ProtectedRoute>
    ),
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
]);
```

**What it does:** Defines all application routes with protection.

---

## Phase 8: Common Components

### Step 8.1: Create Button Component

**File to create:** `src/components/common/Button.tsx`

**Content:**
```typescript
import { ButtonHTMLAttributes } from 'react';
import clsx from 'clsx';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  className,
  disabled,
  ...props
}: ButtonProps) => {
  const baseStyles = 'rounded-lg font-medium transition-colors';
  
  const variants = {
    primary: 'bg-primary-600 text-white hover:bg-primary-700',
    secondary: 'bg-gray-200 text-gray-700 hover:bg-gray-300',
    danger: 'bg-red-600 text-white hover:bg-red-700',
  };
  
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <button
      className={clsx(
        baseStyles,
        variants[variant],
        sizes[size],
        (disabled || isLoading) && 'opacity-50 cursor-not-allowed',
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? 'Loading...' : children}
    </button>
  );
};
```

**What it does:** Creates a reusable button component with variants.

---

### Step 8.2: Create Card Component

**File to create:** `src/components/common/Card.tsx`

**Content:**
```typescript
import { ReactNode } from 'react';
import clsx from 'clsx';

interface CardProps {
  children: ReactNode;
  className?: string;
  title?: string;
}

export const Card = ({ children, className, title }: CardProps) => {
  return (
    <div className={clsx('card', className)}>
      {title && <h3 className="text-lg font-semibold mb-4">{title}</h3>}
      {children}
    </div>
  );
};
```

**What it does:** Creates a reusable card container component.

---

### Step 8.3: Create Spinner Component

**File to create:** `src/components/common/Spinner.tsx`

**Content:**
```typescript
export const Spinner = ({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <div className="flex justify-center items-center">
      <div
        className={clsx(
          'animate-spin rounded-full border-4 border-gray-200 border-t-primary-600',
          sizes[size]
        )}
      />
    </div>
  );
};
```

**What it does:** Creates a loading spinner component.

---

### Step 8.4: Create Modal Component

**File to create:** `src/components/common/Modal.tsx`

**Content:**
```typescript
import { ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export const Modal = ({ isOpen, onClose, title, children }: ModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-lg shadow-xl max-w-md w-full mx-4 p-6 z-10">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">{title}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X size={24} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};
```

**What it does:** Creates a reusable modal/dialog component.

---

## Phase 9: Layout Components

### Step 9.1: Create Header Component

**File to create:** `src/components/layout/Header.tsx`

**Content:**
```typescript
import { useAuth } from '@hooks/useAuth';
import { LogOut, User } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/dashboard" className="text-2xl font-bold text-primary-600">
            FinEdge
          </Link>

          <nav className="hidden md:flex space-x-8">
            <Link to="/dashboard" className="text-gray-700 hover:text-primary-600">
              Dashboard
            </Link>
            <Link to="/transactions" className="text-gray-700 hover:text-primary-600">
              Transactions
            </Link>
            <Link to="/analytics" className="text-gray-700 hover:text-primary-600">
              Analytics
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <User size={20} />
              <span className="text-sm font-medium">{user?.name}</span>
            </div>
            <button
              onClick={logout}
              className="flex items-center space-x-1 text-gray-600 hover:text-red-600"
            >
              <LogOut size={20} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
```

**What it does:** Creates a header with navigation and logout button.

---

### Step 9.2: Create Dashboard Layout

**File to create:** `src/layouts/DashboardLayout.tsx`

**Content:**
```typescript
import { ReactNode } from 'react';
import { Header } from '@components/layout/Header';

interface DashboardLayoutProps {
  children: ReactNode;
}

export const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
};
```

**What it does:** Creates a layout wrapper for dashboard pages.

---

## Phase 10: Dashboard Page

### Step 10.1: Create Summary Card Component

**File to create:** `src/components/features/dashboard/SummaryCard.tsx`

**Content:**
```typescript
import { Card } from '@components/common/Card';
import { formatCurrency } from '@utils/formatCurrency';
import { LucideIcon } from 'lucide-react';
import clsx from 'clsx';

interface SummaryCardProps {
  title: string;
  amount: number;
  icon: LucideIcon;
  type: 'income' | 'expense' | 'balance';
}

export const SummaryCard = ({ title, amount, icon: Icon, type }: SummaryCardProps) => {
  const colors = {
    income: 'text-green-600 bg-green-100',
    expense: 'text-red-600 bg-red-100',
    balance: 'text-blue-600 bg-blue-100',
  };

  return (
    <Card>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{title}</p>
          <p className="text-2xl font-bold">{formatCurrency(amount)}</p>
        </div>
        <div className={clsx('p-3 rounded-full', colors[type])}>
          <Icon size={24} />
        </div>
      </div>
    </Card>
  );
};
```

**What it does:** Creates a summary card to display financial metrics.

---

### Step 10.2: Create Dashboard Page

**File to create:** `src/pages/Dashboard.tsx`

**Content:**
```typescript
import { DashboardLayout } from '@layouts/DashboardLayout';
import { SummaryCard } from '@components/features/dashboard/SummaryCard';
import { useGetMonthlySummaryQuery } from '@features/summary/summaryApi';
import { useGetTransactionsQuery } from '@features/transactions/transactionsApi';
import { Spinner } from '@components/common/Spinner';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { getCurrentMonth, getCurrentYear } from '@utils/formatDate';

const Dashboard = () => {
  const { data: summary, isLoading: summaryLoading } = useGetMonthlySummaryQuery({
    month: getCurrentMonth(),
    year: getCurrentYear(),
  });

  const { data: transactions, isLoading: transactionsLoading } =
    useGetTransactionsQuery();

  if (summaryLoading || transactionsLoading) {
    return (
      <DashboardLayout>
        <Spinner size="lg" />
      </DashboardLayout>
    );
  }

  const recentTransactions = transactions?.slice(0, 5) || [];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SummaryCard
            title="Total Income"
            amount={summary?.totalIncome || 0}
            icon={TrendingUp}
            type="income"
          />
          <SummaryCard
            title="Total Expenses"
            amount={summary?.totalExpense || 0}
            icon={TrendingDown}
            type="expense"
          />
          <SummaryCard
            title="Balance"
            amount={summary?.balance || 0}
            icon={Wallet}
            type="balance"
          />
        </div>

        {/* Recent Transactions */}
        <Card title="Recent Transactions">
          {recentTransactions.length === 0 ? (
            <p className="text-gray-500">No transactions yet</p>
          ) : (
            <div className="space-y-3">
              {recentTransactions.map((transaction) => (
                <div
                  key={transaction._id}
                  className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium">{transaction.category}</p>
                    <p className="text-sm text-gray-500">
                      {formatDate(transaction.date)}
                    </p>
                  </div>
                  <span
                    className={clsx(
                      'font-semibold',
                      transaction.type === 'income'
                        ? 'text-green-600'
                        : 'text-red-600'
                    )}
                  >
                    {transaction.type === 'income' ? '+' : '-'}
                    {formatCurrency(transaction.amount)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
```

**What it does:** Creates the main dashboard page with summary and recent transactions.

---

## Phase 11: Transactions Management

### Step 11.1: Create Transaction Form Component

**File to create:** `src/components/features/transactions/TransactionForm.tsx`

**Content:**
```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { transactionSchema } from '@utils/validation';
import { CreateTransactionRequest } from '@types/transaction.types';
import { useAddTransactionMutation } from '@features/transactions/transactionsApi';
import { toast } from 'sonner';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '@utils/constants';
import { formatDateForApi } from '@utils/formatDate';

interface TransactionFormProps {
  onSuccess: () => void;
}

export const TransactionForm = ({ onSuccess }: TransactionFormProps) => {
  const [addTransaction, { isLoading }] = useAddTransactionMutation();

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<CreateTransactionRequest>({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      type: 'expense',
      date: formatDateForApi(new Date()),
    },
  });

  const transactionType = watch('type');
  const categories =
    transactionType === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const onSubmit = async (data: CreateTransactionRequest) => {
    try {
      await addTransaction(data).unwrap();
      toast.success('Transaction added successfully!');
      reset();
      onSuccess();
    } catch (error: any) {
      toast.error(error?.data?.message || 'Failed to add transaction');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Type selector */}
      <div>
        <label className="block text-sm font-medium mb-1">Type</label>
        <div className="flex gap-4">
          <label className="flex items-center">
            <input
              {...register('type')}
              type="radio"
              value="income"
              className="mr-2"
            />
            Income
          </label>
          <label className="flex items-center">
            <input
              {...register('type')}
              type="radio"
              value="expense"
              className="mr-2"
            />
            Expense
          </label>
        </div>
        {errors.type && (
          <p className="text-red-500 text-sm mt-1">{errors.type.message}</p>
        )}
      </div>

      {/* Category */}
      <div>
        <label htmlFor="category" className="block text-sm font-medium mb-1">
          Category
        </label>
        <select {...register('category')} id="category" className="input-field">
          <option value="">Select category</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        {errors.category && (
          <p className="text-red-500 text-sm mt-1">{errors.category.message}</p>
        )}
      </div>

      {/* Amount */}
      <div>
        <label htmlFor="amount" className="block text-sm font-medium mb-1">
          Amount
        </label>
        <input
          {...register('amount', { valueAsNumber: true })}
          type="number"
          step="0.01"
          id="amount"
          className="input-field"
          placeholder="0.00"
        />
        {errors.amount && (
          <p className="text-red-500 text-sm mt-1">{errors.amount.message}</p>
        )}
      </div>

      {/* Date */}
      <div>
        <label htmlFor="date" className="block text-sm font-medium mb-1">
          Date
        </label>
        <input
          {...register('date')}
          type="date"
          id="date"
          className="input-field"
        />
        {errors.date && (
          <p className="text-red-500 text-sm mt-1">{errors.date.message}</p>
        )}
      </div>

      <button type="submit" disabled={isLoading} className="btn-primary w-full">
        {isLoading ? 'Adding...' : 'Add Transaction'}
      </button>
    </form>
  );
};
```

**What it does:** Creates a form to add income/expense transactions.

---

### Step 11.2: Create Transaction List Component

**File to create:** `src/components/features/transactions/TransactionList.tsx`

**Content:**
```typescript
import { Transaction } from '@types/transaction.types';
import { formatCurrency } from '@utils/formatCurrency';
import { formatDate } from '@utils/formatDate';
import { Trash2, Edit } from 'lucide-react';
import clsx from 'clsx';

interface TransactionListProps {
  transactions: Transaction[];
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: string) => void;
}

export const TransactionList = ({
  transactions,
  onEdit,
  onDelete,
}: TransactionListProps) => {
  if (transactions.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No transactions found</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Date
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Category
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Type
            </th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
              Amount
            </th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {transactions.map((transaction) => (
            <tr key={transaction._id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-sm">
                {formatDate(transaction.date)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                {transaction.category}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span
                  className={clsx(
                    'px-2 py-1 text-xs font-semibold rounded-full',
                    transaction.type === 'income'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  )}
                >
                  {transaction.type}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-semibold">
                <span
                  className={
                    transaction.type === 'income'
                      ? 'text-green-600'
                      : 'text-red-600'
                  }
                >
                  {transaction.type === 'income' ? '+' : '-'}
                  {formatCurrency(transaction.amount)}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                <button
                  onClick={() => onEdit(transaction)}
                  className="text-blue-600 hover:text-blue-800 mr-3"
                >
                  <Edit size={18} />
                </button>
                <button
                  onClick={() => onDelete(transaction._id)}
                  className="text-red-600 hover:text-red-800"
                >
                  <Trash2 size={18} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
```

**What it does:** Creates a table to display all transactions.

---

### Step 11.3: Create Transactions Page

**File to create:** `src/pages/Transactions.tsx`

**Content:**
```typescript
import { useState } from 'react';
import { DashboardLayout } from '@layouts/DashboardLayout';
import { Card } from '@components/common/Card';
import { Modal } from '@components/common/Modal';
import { Button } from '@components/common/Button';
import { TransactionForm } from '@components/features/transactions/TransactionForm';
import { TransactionList } from '@components/features/transactions/TransactionList';
import {
  useGetTransactionsQuery,
  useDeleteTransactionMutation,
} from '@features/transactions/transactionsApi';
import { Spinner } from '@components/common/Spinner';
import { Plus } from 'lucide-react';
import { toast } from 'sonner';
import { Transaction } from '@types/transaction.types';

const Transactions = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data: transactions, isLoading } = useGetTransactionsQuery();
  const [deleteTransaction] = useDeleteTransactionMutation();

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      try {
        await deleteTransaction(id).unwrap();
        toast.success('Transaction deleted successfully');
      } catch (error) {
        toast.error('Failed to delete transaction');
      }
    }
  };

  const handleEdit = (transaction: Transaction) => {
    // TODO: Implement edit functionality
    toast.info('Edit functionality coming soon!');
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <Spinner size="lg" />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Transactions</h1>
          <Button onClick={() => setIsModalOpen(true)}>
            <Plus size={20} className="mr-2" />
            Add Transaction
          </Button>
        </div>

        <Card>
          <TransactionList
            transactions={transactions || []}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </Card>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add Transaction"
      >
        <TransactionForm onSuccess={() => setIsModalOpen(false)} />
      </Modal>
    </DashboardLayout>
  );
};

export default Transactions;
```

**What it does:** Creates the transactions page with add/delete functionality.

---

## Phase 12: Analytics & Reports

### Step 12.1: Create Analytics Page

**File to create:** `src/pages/Analytics.tsx`

**Content:**
```typescript
import { DashboardLayout } from '@layouts/DashboardLayout';
import { Card } from '@components/common/Card';
import {
  useGetAnalyticsQuery,
  useGetMonthlyTrendsQuery,
} from '@features/summary/summaryApi';
import { Spinner } from '@components/common/Spinner';
import { getCurrentYear } from '@utils/formatDate';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';

const COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];

const Analytics = () => {
  const { data: analytics, isLoading: analyticsLoading } = useGetAnalyticsQuery({});
  const { data: trends, isLoading: trendsLoading } = useGetMonthlyTrendsQuery({
    year: getCurrentYear(),
  });

  if (analyticsLoading || trendsLoading) {
    return (
      <DashboardLayout>
        <Spinner size="lg" />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <h1 className="text-3xl font-bold">Analytics</h1>

        {/* Category Breakdown */}
        <Card title="Expense by Category">
          {analytics && analytics.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={analytics}
                  dataKey="total"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {analytics.map((entry, index) => (
                    <Cell key={entry.category} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-gray-500 text-center py-8">No data available</p>
          )}
        </Card>

        {/* Monthly Trends */}
        <Card title="Monthly Trends">
          {trends && trends.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="income"
                  stroke="#10b981"
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="expense"
                  stroke="#ef4444"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-gray-500 text-center py-8">No data available</p>
          )}
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Analytics;
```

**What it does:** Creates the analytics page with charts for visualization.

---

## Phase 13: Polish & Enhancements

### Step 13.1: Create Login & Register Pages

**File to create:** `src/pages/Login.tsx`

**Content:**
```typescript
import { LoginForm } from '@components/features/auth/LoginForm';
import { Link } from 'react-router-dom';

const Login = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center px-4">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-2">FinEdge</h1>
        <p className="text-gray-600 text-center mb-8">
          Track your finances with ease
        </p>

        <LoginForm />

        <p className="text-center mt-6 text-sm text-gray-600">
          Don't have an account?{' '}
          <Link to="/register" className="text-primary-600 font-medium hover:underline">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
```

**What it does:** Creates the login page.

---

**File to create:** `src/pages/Register.tsx`

**Content:**
```typescript
import { RegisterForm } from '@components/features/auth/RegisterForm';
import { Link } from 'react-router-dom';

const Register = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center px-4">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-2">Create Account</h1>
        <p className="text-gray-600 text-center mb-8">
          Start tracking your finances today
        </p>

        <RegisterForm />

        <p className="text-center mt-6 text-sm text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="text-primary-600 font-medium hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
```

**What it does:** Creates the register page.

---

**File to create:** `src/pages/NotFound.tsx`

**Content:**
```typescript
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
        <p className="text-xl text-gray-600 mb-8">Page not found</p>
        <Link to="/dashboard" className="btn-primary">
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
```

**What it does:** Creates a 404 error page.

---

### Step 13.2: Update Main App

**File to edit:** `src/App.tsx`

**Replace entire content with:**
```typescript
import { RouterProvider } from 'react-router-dom';
import { Toaster } from 'sonner';
import { router } from './router';

function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster position="top-right" richColors />
    </>
  );
}

export default App;
```

**What it does:** Sets up the router and toast notifications.

---

**File to edit:** `src/main.tsx`

**Replace entire content with:**
```typescript
import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from '@store/store';
import App from './App.tsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
```

**What it does:** Wraps the app with Redux Provider.

---

### Step 13.3: Final Testing

**Commands to run:**
```bash
# Start the development server
npm run dev

# The app should open at http://localhost:5173
```

**Testing Checklist:**
1. ✅ Register a new account
2. ✅ Login with credentials
3. ✅ View dashboard (should show $0 initially)
4. ✅ Add an income transaction
5. ✅ Add an expense transaction
6. ✅ View transactions page - see both transactions
7. ✅ Delete a transaction
8. ✅ View analytics page - see charts
9. ✅ Logout
10. ✅ Try accessing /dashboard without login (should redirect to login)

---

## 🎓 Learning Tips

### Key Concepts You'll Learn:

1. **React Hooks**: useState, useEffect, custom hooks
2. **TypeScript**: Interfaces, types, generics
3. **Redux Toolkit**: Slices, reducers, actions
4. **RTK Query**: Automatic caching, invalidation, refetching
5. **React Router**: Routing, protected routes, navigation
6. **React Hook Form**: Form handling, validation
7. **Tailwind CSS**: Utility-first CSS, responsive design

### Best Practices:

- Keep components small and focused
- Extract reusable logic into custom hooks
- Use TypeScript strictly (avoid `any`)
- Handle loading and error states
- Write meaningful component and variable names
- Comment complex logic

### Common Mistakes to Avoid:

- ❌ Forgetting to add `Authorization` header for protected routes
- ❌ Not handling loading states (leads to bad UX)
- ❌ Not validating forms before submission
- ❌ Not invalidating cache after mutations
- ❌ Using `any` type in TypeScript
- ❌ Not handling API errors properly

---

## 🚀 Next Steps After Completion

1. **Add Edit Functionality**: Implement transaction editing
2. **Add Filters**: Filter transactions by date, type, category
3. **Add Search**: Search transactions by category or amount
4. **Add Pagination**: Paginate transaction list
5. **Add Dark Mode**: Toggle between light/dark themes
6. **Add Export**: Export transactions as CSV/PDF
7. **Add Recurring Transactions**: Schedule automatic transactions
8. **Add Budget Goals**: Set and track monthly budgets
9. **Add Unit Tests**: Test components and Redux slices
10. **Deploy**: Deploy to Vercel or Netlify

---

## 📚 Additional Resources

- [React Docs](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Redux Toolkit Tutorial](https://redux-toolkit.js.org/tutorials/quick-start)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [React Hook Form Guide](https://react-hook-form.com/get-started)

---

**Good luck with your learning journey! Take it step by step, and don't hesitate to experiment and make mistakes - that's how you learn best! 🎯**
