import { auth } from '@/lib/firebase/config';

interface ApiRequestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  body?: any;
  headers?: Record<string, string>;
}

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public details?: any
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

async function apiRequest(endpoint: string, options: ApiRequestOptions = {}) {
  const { method = 'GET', body, headers = {} } = options;
  
  // Get Firebase auth token
  const user = auth.currentUser;
  if (user) {
    try {
      const token = await user.getIdToken();
      headers.Authorization = `Bearer ${token}`;
    } catch (error) {
      console.error('Failed to get auth token:', error);
      throw new ApiError('Authentication failed', 401);
    }
  }
  
  // Set content type for requests with body
  if (body && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  const config: RequestInit = {
    method,
    headers,
    ...(body && { body: JSON.stringify(body) }),
  };

  try {
    const response = await fetch(`/api${endpoint}`, config);
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ error: 'Request failed' }));
      throw new ApiError(
        errorData.error || 'Request failed',
        response.status,
        errorData.details
      );
    }

    // Handle empty responses
    if (response.status === 204 || response.headers.get('content-length') === '0') {
      return null;
    }

    return response.json();
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    
    console.error('API request failed:', error);
    throw new ApiError('Network error', 0);
  }
}

// Authentication API
export const authApi = {
  login: (idToken: string) => 
    apiRequest('/auth/login', { method: 'POST', body: { idToken } }),
  
  signup: (idToken: string, role: 'CLIENT' | 'FREELANCER', name?: string) => 
    apiRequest('/auth/signup', { method: 'POST', body: { idToken, role, name } }),
  
  signout: () => 
    apiRequest('/auth/signout', { method: 'POST' }),
  
  getMe: () => 
    apiRequest('/auth/me'),
};

// Users API
export const usersApi = {
  getAll: (params?: Record<string, string>) => {
    const queryString = params ? `?${new URLSearchParams(params)}` : '';
    return apiRequest(`/users${queryString}`);
  },
  
  getById: (id: string) => 
    apiRequest(`/users/${id}`),
  
  update: (id: string, data: any) => 
    apiRequest(`/users/${id}`, { method: 'PATCH', body: data }),
  
  deactivate: (id: string) => 
    apiRequest(`/users/${id}`, { method: 'DELETE' }),
};

// Jobs API
export const jobsApi = {
  getAll: (params?: Record<string, string>) => {
    const queryString = params ? `?${new URLSearchParams(params)}` : '';
    return apiRequest(`/jobs${queryString}`);
  },
  
  getById: (id: string) => 
    apiRequest(`/jobs/${id}`),
  
  create: (data: any) => 
    apiRequest('/jobs', { method: 'POST', body: data }),
  
  update: (id: string, data: any) => 
    apiRequest(`/jobs/${id}`, { method: 'PATCH', body: data }),
  
  delete: (id: string) => 
    apiRequest(`/jobs/${id}`, { method: 'DELETE' }),
};

// Bids API
export const bidsApi = {
  getAll: (params?: Record<string, string>) => {
    const queryString = params ? `?${new URLSearchParams(params)}` : '';
    return apiRequest(`/bids${queryString}`);
  },
  
  getById: (id: string) => 
    apiRequest(`/bids/${id}`),
  
  create: (data: any) => 
    apiRequest('/bids', { method: 'POST', body: data }),
  
  update: (id: string, data: any) => 
    apiRequest(`/bids/${id}`, { method: 'PATCH', body: data }),
  
  updateStatus: (id: string, status: 'ACCEPTED' | 'REJECTED' | 'WITHDRAWN', rejectionReason?: string) => 
    apiRequest(`/bids/${id}`, { 
      method: 'PATCH', 
      body: { status, rejection_reason: rejectionReason } 
    }),
  
  delete: (id: string) => 
    apiRequest(`/bids/${id}`, { method: 'DELETE' }),
};

// Payments API
export const paymentsApi = {
  getByContract: (contractId: string) => 
    apiRequest(`/payments?contract_id=${contractId}`),
  
  create: (data: { contract_id: string; amount: number; type: 'UPFRONT' | 'COMPLETION' | 'MILESTONE' }) => 
    apiRequest('/payments', { method: 'POST', body: data }),
};

// Utility functions for common API patterns
export const apiUtils = {
  // Build query string from object
  buildQueryString: (params: Record<string, any>): string => {
    const filteredParams = Object.entries(params)
      .filter(([_, value]) => value !== undefined && value !== null && value !== '')
      .reduce((acc, [key, value]) => ({ ...acc, [key]: String(value) }), {});
    
    return Object.keys(filteredParams).length > 0 
      ? `?${new URLSearchParams(filteredParams)}`
      : '';
  },

  // Handle paginated responses
  async getPaginated<T>(
    endpoint: string, 
    params: Record<string, any> = {}
  ): Promise<{ data: T[]; pagination: any }> {
    const response = await apiRequest(`${endpoint}${this.buildQueryString(params)}`);
    return {
      data: response[Object.keys(response).find(key => Array.isArray(response[key])) || 'data'],
      pagination: response.pagination,
    };
  },

  // Handle API errors with user-friendly messages
  handleError: (error: unknown): string => {
    if (error instanceof ApiError) {
      switch (error.status) {
        case 401:
          return 'Please log in to continue';
        case 403:
          return 'You do not have permission to perform this action';
        case 404:
          return 'The requested resource was not found';
        case 409:
          return 'This action conflicts with existing data';
        case 422:
          return 'Please check your input and try again';
        case 500:
          return 'Server error. Please try again later';
        default:
          return error.message || 'An unexpected error occurred';
      }
    }
    
    return 'Network error. Please check your connection and try again';
  },
};