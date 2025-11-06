import { Platform } from 'react-native';

// API Configuration
// =================
// For Android Emulator: Use 'http://10.0.2.2:5000/api'
// For iOS Simulator: Use 'http://localhost:5000/api'
// For Physical Device: Use your computer's IP address (found via ipconfig)
// 
// Your detected IP addresses:
// - 10.250.81.26 (likely your main network)
// - 192.168.56.1 (VirtualBox/Hyper-V)
// - 192.168.137.1 (Mobile hotspot)
//
// IMPORTANT: If testing on a physical device, change the URL below to use your IP!

const getApiUrl = () => {
  if (!__DEV__) {
    return 'https://your-production-api.com/api';
  }

  // For Android emulator
  if (Platform.OS === 'android') {
    // Uncomment the line below if testing on Android emulator
    return 'http://10.0.2.2:5000/api';
    
    // Uncomment the line below if testing on physical Android device
    // return 'http://10.250.81.26:5000/api';
  }

  // For iOS
  // Uncomment the line below if testing on iOS simulator
 // return 'http://localhost:5000/api';
  
  // Uncomment the line below if testing on physical iOS device
   return 'http://10.250.81.26:5000/api';
};

const API_BASE_URL = getApiUrl();

class ApiService {
  private token: string | null = null;

  setToken(token: string | null) {
    this.token = token;
    if (token) {
      // Store token in AsyncStorage or secure storage
    }
  }

  private async request(endpoint: string, options: RequestInit = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string> || {}),
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    try {
      console.log('API Request:', { url, method: options.method || 'GET' });
      
      const response = await fetch(url, {
        ...options,
        headers,
      });

      console.log('API Response:', { url, status: response.status, ok: response.ok });

      let data;
      try {
        const text = await response.text();
        if (text) {
          data = JSON.parse(text);
        } else {
          data = {};
        }
      } catch (e) {
        // If response is not JSON, use the text
        console.error('Failed to parse JSON response:', e);
        throw new Error(`Invalid response from server (status ${response.status})`);
      }

      if (!response.ok) {
        const errorMessage = data.message || data.error || data.errors?.[0]?.msg || `Request failed with status ${response.status}`;
        console.error('API Error Response:', {
          url,
          status: response.status,
          statusText: response.statusText,
          data
        });
        throw new Error(errorMessage);
      }

      return data;
    } catch (error: any) {
      // Better error handling for network issues
      const errorMsg = error?.message || error?.toString() || 'Unknown error';
      const errorName = error?.name || 'Error';
      
      if (errorMsg.includes('Network request failed') || 
          errorMsg.includes('Failed to fetch') || 
          errorName === 'TypeError' ||
          errorMsg.includes('NetworkError')) {
        console.error('Network Error:', {
          url,
          error: errorMsg,
          name: errorName,
          message: error?.message
        });
        throw new Error('Cannot connect to server. Please make sure the backend is running and check your network connection.');
      }
      
      // Log the full error for debugging
      console.error('API Error Details:', {
        url,
        error: errorMsg,
        name: errorName,
        message: error?.message,
        stack: error?.stack
      });
      
      throw new Error(errorMsg || 'Network error');
    }
  }

  // Auth endpoints
  async register(userData: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    password: string;
  }) {
    const response = await this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    if (response.token) {
      this.setToken(response.token);
    }
    return response;
  }

  async login(email: string, password: string) {
    const response = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (response.token) {
      this.setToken(response.token);
    }
    return response;
  }

  async getCurrentUser() {
    return this.request('/auth/me');
  }

  // Mobile Money endpoints
  async linkMobileMoney(network: string, number: string) {
    return this.request('/mobile-money/link', {
      method: 'POST',
      body: JSON.stringify({ network, number }),
    });
  }

  async getMobileMoneyStatus() {
    return this.request('/mobile-money/status');
  }

  // Card endpoints
  async createCard(brand: 'visa' | 'mastercard') {
    return this.request('/cards/create', {
      method: 'POST',
      body: JSON.stringify({ brand }),
    });
  }

  async getCards() {
    return this.request('/cards');
  }

  async getCard(cardId: string) {
    return this.request(`/cards/${cardId}`);
  }

  async topUpCard(cardId: string, amount: number) {
    return this.request(`/cards/${cardId}/topup`, {
      method: 'POST',
      body: JSON.stringify({ amount }),
    });
  }

  async freezeCard(cardId: string) {
    return this.request(`/cards/${cardId}/freeze`, {
      method: 'PATCH',
    });
  }

  async deleteCard(cardId: string) {
    return this.request(`/cards/${cardId}`, {
      method: 'DELETE',
    });
  }

  // Transaction endpoints
  async getTransactions(params?: { page?: number; limit?: number; type?: string; status?: string }) {
    const query = new URLSearchParams();
    if (params?.page) query.append('page', params.page.toString());
    if (params?.limit) query.append('limit', params.limit.toString());
    if (params?.type) query.append('type', params.type);
    if (params?.status) query.append('status', params.status);
    
    const queryString = query.toString();
    return this.request(`/transactions${queryString ? `?${queryString}` : ''}`);
  }

  async getTransaction(transactionId: string) {
    return this.request(`/transactions/${transactionId}`);
  }

  // Wallet endpoints
  async getWalletBalance() {
    return this.request('/wallet/balance');
  }

  async getWalletAnalytics(period: 'day' | 'week' | 'month' | 'year' = 'week') {
    return this.request(`/wallet/analytics?period=${period}`);
  }

  // User endpoints
  async getUserProfile() {
    return this.request('/users/profile');
  }

  async updateUserProfile(data: {
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
  }) {
    return this.request('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async submitKYC(data: {
    idType: string;
    idNumber: string;
    dateOfBirth: string;
    address: string;
  }) {
    return this.request('/users/kyc', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }
}

export const api = new ApiService();

