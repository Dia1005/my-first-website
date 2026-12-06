export type ProjectType =
  | 'landing'
  | 'business'
  | 'corporate'
  | 'portfolio'
  | 'ecommerce'
  | 'redesign'
  | 'other';

export interface ContactRequest {
  name: string;
  contact: string;
  projectType?: ProjectType;
  message: string;
  budget?: string;
  consent: true;
}

export type ContactResponse =
  | { ok: true }
  | { ok: false; error: 'validation'; fields: Partial<Record<keyof ContactRequest, string>> }
  | { ok: false; error: 'rate_limited' | 'not_configured' | 'delivery_failed' | 'bad_request' };
