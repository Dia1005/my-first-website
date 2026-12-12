import "server-only";

export type CheckoutLineItem = {
  name: string;
  unitAmountMinor: number;
  quantity: number;
};

export type CreateSessionInput = {
  orderId: string;
  orderNumber: string;
  currency: string;
  email: string;
  items: CheckoutLineItem[];
  shipping: { label: string; amountMinor: number };
  successUrl: string;
  cancelUrl: string;
  /** Language of the hosted payment page, e.g. "en" or "ru". */
  locale?: string;
};

export type VerifiedPayment = {
  sessionId: string;
  paid: boolean;
  orderId: string | null;
  amountTotalMinor: number | null;
  currency: string | null;
};

/** Provider-agnostic payment interface. Swap the implementation, keep the app. */
export interface PaymentProvider {
  readonly configured: boolean;
  createCheckoutSession(input: CreateSessionInput): Promise<{ id: string; url: string }>;
  retrievePayment(sessionId: string): Promise<VerifiedPayment | null>;
  /** Returns the parsed event if the signature is valid, otherwise null. */
  verifyWebhook(rawBody: string, signatureHeader: string | null): { type: string; data: { object: Record<string, unknown> } } | null;
}

export { stripe as payments } from "./stripe";
