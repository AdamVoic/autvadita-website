import { SITE_CONFIG } from '../data/siteConfig';
import { BookingFormData, BookingSubmissionResult } from '../types';

/**
 * Backend-ready appointment submission adapter.
 *
 * When ready for production on Cloudflare Pages Functions or Supabase:
 * 1. Implement POST /api/appointment (server-side validation + email/CRM dispatch).
 * 2. Set SITE_CONFIG.bookingBackendConnected = true.
 * 3. No API keys are ever exposed in frontend code.
 *
 * Without a backend, the client prepares an email draft locally.
 */
export async function submitAppointmentRequest(
  data: BookingFormData
): Promise<BookingSubmissionResult> {
  if (SITE_CONFIG.bookingBackendConnected) {
    const response = await fetch('/api/appointment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return (await response.json()) as BookingSubmissionResult;
  }

  return {
    mode: 'draft',
    referenceId: '',
    submittedAt: new Date().toISOString(),
    data,
  };
}
