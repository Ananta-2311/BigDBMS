const API_BASE_URL = 'http://localhost:5001/api';

class ApiService {
  private baseUrl: string;

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Dashboard API
  async getMetrics() {
    return this.request('/dashboard/metrics');
  }

  async getTimeSeriesData() {
    return this.request('/dashboard/timeseries');
  }

  // Data Sources API
  async getDataSources() {
    return this.request('/datasources');
  }

  async createDataSource(data: any) {
    return this.request('/datasources', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateDataSource(id: string, data: any) {
    return this.request(`/datasources/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteDataSource(id: string) {
    return this.request(`/datasources/${id}`, {
      method: 'DELETE',
    });
  }

  // Jobs API
  async getJobs() {
    return this.request('/jobs');
  }

  async createJob(data: any) {
    return this.request('/jobs', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateJob(id: string, data: any) {
    return this.request(`/jobs/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteJob(id: string) {
    return this.request(`/jobs/${id}`, {
      method: 'DELETE',
    });
  }

  // Alerts API
  async getAlerts() {
    return this.request('/alerts');
  }

  async createAlert(data: any) {
    return this.request('/alerts', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateAlert(id: string, data: any) {
    return this.request(`/alerts/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // Analytics API
  async getRealtimeData() {
    return this.request('/analytics/realtime');
  }

  async getHistoricalData() {
    return this.request('/analytics/historical');
  }

  // Settings API
  async getSettings() {
    return this.request('/settings');
  }

  async updateSettings(data: any) {
    return this.request('/settings', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }
}

export const apiService = new ApiService();
export default apiService;

