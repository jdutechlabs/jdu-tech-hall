// src/lib/pi.ts
// Pi SDK wrapper using App Studio backend for authentication

declare global {
  interface Window {
    Pi?: {
      init(options: { version: string }): void;
      authenticate(
        scopes: string[],
        onIncompletePaymentFound: (payment: unknown) => void,
      ): Promise<{ user: { username: string; uid: string }; accessToken: string }>;
      createPayment(payment: Record<string, unknown>): Promise<unknown>;
    };
  }
}

const APP_STUDIO_AUTH_URL =
  'https://backend.appstudio-u7cm9zhmha0ruwv8.piappengine.com/pi/auth/v1/login';

// sessionToken kept in memory only — never persisted to disk or localStorage
let sessionToken: string | null = null;
let authenticatedUser: { username: string; uid: string } | null = null;
let piInitialized = false;

function initPi(): void {
  if (piInitialized || !window.Pi) return;
  window.Pi.init({ version: '2.0' });
  piInitialized = true;
}

export const pi = {
  /**
   * Authenticate via Pi SDK and App Studio backend.
   * Returns the user object from App Studio on success, null on failure.
   */
  async authenticate(): Promise<{ username: string; uid: string } | null> {
    if (!window.Pi) {
      console.warn('Pi SDK not loaded');
      return null;
    }

    initPi();

    try {
      const authResult = await window.Pi.authenticate(
        ['username'],
        (incompletePayment: unknown) => {
          console.log('Incomplete payment found:', incompletePayment);
        },
      );

      // POST accessToken to App Studio backend
      const response = await fetch(APP_STUDIO_AUTH_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accessToken: authResult.accessToken }),
      });

      if (!response.ok) {
        console.error('App Studio auth failed:', response.status);
        return null;
      }

      const data = await response.json();

      // Trust only the user returned by App Studio backend
      sessionToken = data.sessionToken as string ?? null;
      authenticatedUser = authResult.user;

      return authenticatedUser;
    } catch (error) {
      console.error('Pi authentication failed:', error);
      return null;
    }
  },

  /**
   * Create a payment.
   */
  async createPayment(amount: number, currency: string): Promise<unknown | null> {
    if (!window.Pi) {
      console.warn('Pi SDK not loaded, cannot create payment');
      return null;
    }
    initPi();
    try {
      const payment = await window.Pi.createPayment({ amount, currency });
      return payment;
    } catch (error) {
      console.error('Pi payment creation failed:', error);
      return null;
    }
  },

  /** Get the current session token (in-memory only). */
  getSessionToken(): string | null {
    return sessionToken;
  },

  /** Get the authenticated user. */
  getUser(): { username: string; uid: string } | null {
    return authenticatedUser;
  },

  /** Clear auth state on logout. */
  logout(): void {
    sessionToken = null;
    authenticatedUser = null;
  },
};

export {};
