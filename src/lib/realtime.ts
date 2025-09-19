'use client';

// Mock WebSocket service for real-time updates
// In a real application, this would connect to your backend WebSocket server

export interface RealTimeUpdate {
  type: 'new_order' | 'order_update' | 'new_customer' | 'product_update' | 'revenue_update';
  data: any;
  timestamp: Date;
}

type UpdateHandler = (update: RealTimeUpdate) => void;

class WebSocketService {
  private handlers: Map<string, UpdateHandler[]> = new Map();
  private connected = false;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectInterval = 3000;

  // Mock data for real-time simulation
  private mockData = {
    customers: ['Alice Johnson', 'Bob Smith', 'Carol Williams', 'David Brown', 'Eva Davis'],
    products: ['Premium Headphones', 'Smart Watch', 'Wireless Mouse', 'Bluetooth Speaker', 'Tablet Stand'],
    statuses: ['pending', 'processing', 'shipped', 'delivered'] as const,
    countries: ['United States', 'Canada', 'United Kingdom', 'Germany', 'France', 'Australia']
  };

  connect(): void {
    if (this.connected) return;

    try {
      // Simulate WebSocket connection
      console.log('🔗 Connecting to WebSocket...');
      
      // Simulate connection delay
      setTimeout(() => {
        this.connected = true;
        this.reconnectAttempts = 0;
        console.log('✅ WebSocket connected');
        
        // Start simulation of real-time updates
        this.startSimulation();
        
        // Emit connection event
        this.emit('connection', { type: 'new_order', data: { connected: true }, timestamp: new Date() } as RealTimeUpdate);
      }, 1000);
    } catch (error) {
      console.error('❌ WebSocket connection failed:', error);
      this.handleReconnect();
    }
  }

  disconnect(): void {
    if (!this.connected) return;

    this.connected = false;
    console.log('🔌 WebSocket disconnected');
    
    this.emit('disconnect', { type: 'new_order', data: { connected: false }, timestamp: new Date() } as RealTimeUpdate);
  }

  private handleReconnect(): void {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      console.error('🚫 Max reconnection attempts reached');
      return;
    }

    this.reconnectAttempts++;
    console.log(`🔄 Attempting to reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts})...`);
    
    setTimeout(() => {
      this.connect();
    }, this.reconnectInterval);
  }

  private startSimulation(): void {
    // Generate random updates every 5-15 seconds
    const scheduleNextUpdate = () => {
      const delay = Math.random() * 10000 + 5000; // 5-15 seconds
      setTimeout(() => {
        if (this.connected) {
          this.generateMockUpdate();
          scheduleNextUpdate();
        }
      }, delay);
    };

    scheduleNextUpdate();
  }

  private generateMockUpdate(): void {
    const updateTypes: RealTimeUpdate['type'][] = [
      'new_order', 'order_update', 'new_customer', 'product_update', 'revenue_update'
    ];
    
    const type = updateTypes[Math.floor(Math.random() * updateTypes.length)];
    let data: any;

    switch (type) {
      case 'new_order':
        data = {
          id: this.generateId(),
          orderNumber: `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
          customerName: this.getRandomItem(this.mockData.customers),
          total: Math.floor(Math.random() * 500) + 50,
          items: Math.floor(Math.random() * 3) + 1,
          country: this.getRandomItem(this.mockData.countries)
        };
        break;

      case 'order_update':
        data = {
          orderId: this.generateId(),
          orderNumber: `ORD-${Date.now() - Math.floor(Math.random() * 86400000)}-${Math.floor(Math.random() * 1000)}`,
          newStatus: this.getRandomItem(this.mockData.statuses),
          customerName: this.getRandomItem(this.mockData.customers)
        };
        break;

      case 'new_customer':
        data = {
          id: this.generateId(),
          name: this.getRandomItem(this.mockData.customers),
          email: `customer${Math.floor(Math.random() * 1000)}@example.com`,
          country: this.getRandomItem(this.mockData.countries)
        };
        break;

      case 'product_update':
        data = {
          productId: this.generateId(),
          name: this.getRandomItem(this.mockData.products),
          action: Math.random() > 0.5 ? 'stock_low' : 'stock_updated',
          stock: Math.floor(Math.random() * 100)
        };
        break;

      case 'revenue_update':
        data = {
          amount: Math.floor(Math.random() * 1000) + 100,
          country: this.getRandomItem(this.mockData.countries),
          period: 'last_hour'
        };
        break;
    }

    const update: RealTimeUpdate = {
      type,
      data,
      timestamp: new Date()
    };

    this.emit(type, update);
  }

  private generateId(): string {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
  }

  private getRandomItem<T>(array: readonly T[]): T {
    return array[Math.floor(Math.random() * array.length)];
  }

  on(event: string, handler: UpdateHandler): void {
    if (!this.handlers.has(event)) {
      this.handlers.set(event, []);
    }
    this.handlers.get(event)!.push(handler);
  }

  off(event: string, handler: UpdateHandler): void {
    const handlers = this.handlers.get(event);
    if (handlers) {
      const index = handlers.indexOf(handler);
      if (index > -1) {
        handlers.splice(index, 1);
      }
    }
  }

  private emit(event: string, update: RealTimeUpdate): void {
    const handlers = this.handlers.get(event);
    if (handlers) {
      handlers.forEach(handler => handler(update));
    }
  }

  isConnected(): boolean {
    return this.connected;
  }

  // Send a message (for future use with real WebSocket)
  send(message: any): void {
    if (!this.connected) {
      console.warn('⚠️  WebSocket is not connected. Cannot send message:', message);
      return;
    }
    
    // In a real implementation, this would send the message through the WebSocket
    console.log('📤 Sending message:', message);
  }
}

// Export singleton instance
export const webSocketService = new WebSocketService();

// Auto-connect when service is imported (optional)
if (typeof window !== 'undefined') {
  // Only connect in browser environment
  webSocketService.connect();
  
  // Clean up on page unload
  window.addEventListener('beforeunload', () => {
    webSocketService.disconnect();
  });
}