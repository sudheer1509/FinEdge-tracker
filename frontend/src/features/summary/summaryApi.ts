import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type {
  MonthlySummary,
  CategoryAnalytics,
  MonthlyTrend,
} from '@/types/summary.types';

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
    getMonthlySummary: builder.query<MonthlySummary, { month?: number; year?: number }>({
      query: ({ month, year }) => ({
        url: '/summary',
        params: { month, year },
      }),
      providesTags: ['Summary'],
    }),
    getAnalytics: builder.query<CategoryAnalytics[], { category?: string; startDate?: string; endDate?: string }>({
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
