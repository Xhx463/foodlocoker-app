// API服务模块
const API_BASE_URL = 'http://localhost:3001';

class ApiService {
  // 通用请求方法
  async request(endpoint, options = {}) {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API request error:', error);
      throw error;
    }
  }

  // 获取柜机列表
  async getCabinets(filters = {}) {
    const queryParams = new URLSearchParams(filters).toString();
    const endpoint = `/api/cabinets${queryParams ? `?${queryParams}` : ''}`;
    return this.request(endpoint);
  }

  // 获取格口列表
  async getLattices(cabinetId) {
    return this.request(`/api/lattices?cabinetId=${cabinetId}`);
  }

  // 获取订单列表
  async getOrders(filters = {}) {
    const queryParams = new URLSearchParams(filters).toString();
    const endpoint = `/api/orders${queryParams ? `?${queryParams}` : ''}`;
    return this.request(endpoint);
  }

  // 获取快递订单
  async getParcelOrders(filters = {}) {
    const queryParams = new URLSearchParams(filters).toString();
    const endpoint = `/api/parcel-orders${queryParams ? `?${queryParams}` : ''}`;
    return this.request(endpoint);
  }

  // 存餐
  async storeFood(cabinetId, userPhone, deliveryPhone) {
    return this.request('/api/store-food', {
      method: 'POST',
      body: JSON.stringify({ cabinetId, userPhone, deliveryPhone }),
    });
  }

  // 取餐
  async fetchFood(accessCode) {
    return this.request('/api/fetch-food', {
      method: 'POST',
      body: JSON.stringify({ accessCode }),
    });
  }

  // 远程开门
  async remoteOpenDoor(latticeId) {
    return this.request('/api/remote-open-door', {
      method: 'POST',
      body: JSON.stringify({ latticeId }),
    });
  }

  // 锁定格口
  async lockLattice(latticeId) {
    return this.request('/api/lock-lattice', {
      method: 'POST',
      body: JSON.stringify({ latticeId }),
    });
  }

  // 清理格口状态
  async clearLatticeStatus(latticeId) {
    return this.request('/api/clear-lattice-status', {
      method: 'POST',
      body: JSON.stringify({ latticeId }),
    });
  }

  // 寄快递
  async sendParcel(cabinetId, senderName, senderPhone, recipientName, recipientPhone, parcelInfo) {
    return this.request('/api/send-parcel', {
      method: 'POST',
      body: JSON.stringify({ cabinetId, senderName, senderPhone, recipientName, recipientPhone, parcelInfo }),
    });
  }

  // 快递员存件
  async courierStore(cabinetId, recipientName, recipientPhone, courierPhone, parcelInfo) {
    return this.request('/api/courier-store', {
      method: 'POST',
      body: JSON.stringify({ cabinetId, recipientName, recipientPhone, courierPhone, parcelInfo }),
    });
  }

  // 取快递
  async fetchParcel(accessCode) {
    return this.request('/api/fetch-parcel', {
      method: 'POST',
      body: JSON.stringify({ accessCode }),
    });
  }
}

export default new ApiService();