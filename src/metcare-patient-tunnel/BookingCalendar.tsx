import { useEffect, useState } from 'react';
import type { PatientForm1Data } from './copy';
import { PATIENT_TUNNEL_STORAGE_KEYS } from './storageKeys';

/** METCARE booking calendar (GHL/LeadConnector widget). */
export const BOOKING_CALENDAR_URL =
  'https://api.myesthetictravel.com/widget/bookings/mon-rdv-en-soins-pr-et-post-op';
/** GHL embed script — enables auto-resize and the in-widget booking flow. */
const BOOKING_EMBED_SCRIPT_URL = 'https://api.myesthetictravel.com/js/form_embed.js';

/** Calendar URL pre-filled with the form 1 details, so the visitor doesn't type them twice. */
function bookingCalendarSrc() {
  const src = new URL(BOOKING_CALENDAR_URL);
  try {
    const raw = sessionStorage.getItem(PATIENT_TUNNEL_STORAGE_KEYS.form1);
    const form = raw ? (JSON.parse(raw) as Partial<PatientForm1Data>) : null;
    const phoneDigits = (form?.telephone ?? '').replace(/\D/g, '');
    const prefill: Record<string, string | undefined> = {
      first_name: form?.prenom?.trim(),
      last_name: form?.nom?.trim(),
      email: form?.email?.trim(),
      phone: phoneDigits ? `+${phoneDigits}` : undefined,
    };
    Object.entries(prefill).forEach(([key, value]) => {
      if (value) src.searchParams.set(key, value);
    });
  } catch {
    // No stored form: the calendar simply opens empty.
  }
  return src.toString();
}

/** The booking calendar, shown inline on the page (no click needed). */
export default function BookingCalendar({ title }: { title: string }) {
  const [src] = useState(bookingCalendarSrc);
  const [loaded, setLoaded] = useState(false);

  // Load the GHL embed script once (auto-resize + in-widget booking flow).
  useEffect(() => {
    if (!document.querySelector(`script[src="${BOOKING_EMBED_SCRIPT_URL}"]`)) {
      const script = document.createElement('script');
      script.src = BOOKING_EMBED_SCRIPT_URL;
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <div className="relative min-h-[680px] overflow-hidden rounded-[2rem] border border-cherry/10 bg-white">
      {loaded ? null : (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
          <span className="h-9 w-9 animate-spin rounded-full border-2 border-cherry/15 border-t-cherry" />
        </div>
      )}
      <iframe
        id="patient-tunnel-booking-iframe"
        src={src}
        title={title}
        onLoad={() => setLoaded(true)}
        className="block w-full border-0"
        style={{ minHeight: 680 }}
        scrolling="no"
      />
    </div>
  );
}
