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
 * In demo mode, data is validated client-side and never transmitted.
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

  // Explicit demo mode preview — simulates brief processing without sending data anywhere
  await new Promise((resolve) => setTimeout(resolve, 420));

  const codeSuffix = String(Math.floor(1000 + Math.random() * 9000));
  return {
    mode: 'demo',
    referenceId: `DEMO-${codeSuffix}`,
    submittedAt: new Date().toISOString(),
    data,
  };
}
