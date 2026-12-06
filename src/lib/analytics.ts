/**
 * Analytics hook point (PROJECT.md §21). No provider is connected yet: events are only
 * dispatched as a DOM event so a tool can be plugged in later. Never pass form contents
 * or personal data here.
 */
export type AnalyticsEvent =
  | 'hero_cta_click'
  | 'telegram_click'
  | 'work_open'
  | 'project_open'
  | 'service_open'
  | 'contact_form_start'
  | 'contact_form_submit'
  | 'contact_form_success'
  | 'contact_form_error';

export function track(event: AnalyticsEvent, props: Record<string, string> = {}) {
  window.dispatchEvent(new CustomEvent('pekelna:analytics', { detail: { event, ...props } }));
}
