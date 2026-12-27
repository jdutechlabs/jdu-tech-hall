// src/lib/pi.ts
// Wrapper for window.Pi (version 2.0, sandbox true) with safe helpers

type PiAuthResult = {
  user: { username: string };
  authenticated: boolean;
};

const piReady = !!window.Pi;

export const pi = {
  /**
   * Authenticate the user with Pi.
   * Returns true if successful, false if Pi SDK not loaded or auth fails.
   */
  async authenticate(): Promise<boolean> {
    if (!piReady) {
      console.warn('Pi SDK not loaded');
      return false;
    }
    try {
      // Assuming Pi.authenticate returns a promise that resolves on success
      await window.Pi.authenticate({ version: '2.0', sandbox: true });
      return true;
    } catch (error) {
      console.error('Pi authentication failed:', error);
      return false;
    }
  },

  /**
   * Create a payment.
   * @param amount - amount in the specified currency (Pi uses its own internal units)
   * @param currency - currency code, e.g., 'USD', 'NGN', 'PI'
   * @returns payment info or null if failed
   */
  async createPayment(amount: number, currency: string): Promise<any | null> {
    if (!piReady) {
      console.warn('Pi SDK not loaded, cannot create payment');
      return null;
    }
    try {
      const payment = await window.Pi.createPayment({
        amount,
        currency,
        // Additional options can be added here as needed
      });
      return payment;
    } catch (error) {
      console.error('Pi payment creation failed:', error);
      return null;
    }
  },

  /**
   * Get the Pi instance (for advanced usage) or null if not ready.
   */
  getPi(): any {
    return piReady ? window.Pi : null;
  },
};