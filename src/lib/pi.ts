declare global {
  interface Window {
    Pi?: {
      authenticate(options?: Record<string, unknown>): Promise<unknown>;
      createPayment(payment: Record<string, unknown>): Promise<unknown>;
      init(options: Record<string, unknown>): void;
    };
  }
}

const piReady = !!window.Pi;

export const pi = {
  async authenticate(): Promise<boolean> {
    if (!piReady || !window.Pi) {
      console.warn('Pi SDK not loaded');
      return false;
    }
    try {
      await window.Pi.authenticate({ version: '2.0', sandbox: true });
      return true;
    } catch (error) {
      console.error('Pi authentication failed:', error);
      return false;
    }
  },

  async createPayment(amount: number, currency: string): Promise<unknown | null> {
    if (!piReady || !window.Pi) {
      console.warn('Pi SDK not loaded, cannot create payment');
      return null;
    }
    try {
      const payment = await window.Pi.createPayment({ amount, currency });
      return payment;
    } catch (error) {
      console.error('Pi payment creation failed:', error);
      return null;
    }
  },

  getPi(): Window['Pi'] | null {
    return piReady ? window.Pi ?? null : null;
  },
};

export {};
