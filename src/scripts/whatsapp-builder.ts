import { SITE } from '../data/site';

function sanitizeText(raw: string, maxLength: number): string {
  return raw
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function formatReadableDate(rawDate: string): string {
  const clean = sanitizeText(rawDate, 20);
  if (!clean) return 'To be decided';
  const parsed = new Date(`${clean}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return clean;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function initWhatsAppBuilder(): void {
  const form = document.getElementById('whatsapp-inquiry-form');
  if (!(form instanceof HTMLFormElement)) return;

  const serviceFormatInput = form.querySelector<HTMLInputElement>(
    'input[name="serviceFormat"]'
  );
  const servicePills = form.querySelectorAll<HTMLButtonElement>(
    '[data-service-pill]'
  );
  const eventTypeInput = form.querySelector<HTMLInputElement>(
    'input[name="eventType"]'
  );
  const eventPills = form.querySelectorAll<HTMLButtonElement>('[data-event-pill]');
  const guestInput = form.querySelector<HTMLInputElement>(
    'input[name="guestCount"]'
  );
  const guestPresets = form.querySelectorAll<HTMLButtonElement>('[data-guest-preset]');
  const dateInput = form.querySelector<HTMLInputElement>('input[name="eventDate"]');
  const notesInput = form.querySelector<HTMLTextAreaElement>(
    'textarea[name="customRequirements"]'
  );
  const previewBox = form.querySelector<HTMLElement>('[data-wa-preview]');
  const fallbackLink = form.querySelector<HTMLAnchorElement>('[data-wa-fallback]');
  const errorBox = form.querySelector<HTMLElement>('[data-wa-error]');

  // Set minimum date to today
  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  let selectedServiceFormat =
    sanitizeText(serviceFormatInput?.value || '', 40) || 'Live Stall Setup';
  let selectedEventType =
    sanitizeText(eventTypeInput?.value || '', 40) || 'Wedding';
  let selectedGuestLabel =
    sanitizeText(guestInput?.value || '', 32) || '50–100';

  const buildMessage = (): string => {
    const serviceFormat = sanitizeText(selectedServiceFormat, 40) || 'Live Stall Setup';
    const eventType = sanitizeText(selectedEventType, 40) || 'Event';
    const guests =
      sanitizeText(guestInput?.value || selectedGuestLabel || '50+', 32) || '50+';
    const dateVal = formatReadableDate(dateInput?.value || '');
    const customNotes = sanitizeText(notesInput?.value || '', 240);

    const lines = [
      'Hi Crunch & Munch Pune!',
      'I would like to enquire about an upcoming event:',
      '',
      `• Service Format: ${serviceFormat}`,
      `• Event Type: ${eventType}`,
      `• Estimated Guests: ${guests}`,
      `• Event Date: ${dateVal}`,
    ];

    if (customNotes) {
      lines.push(`• Custom Requirements: ${customNotes}`);
    }

    lines.push('', 'Please share custom menu options and availability.');
    return lines.join('\n');
  };

  const buildWhatsAppUrl = (): string => {
    const encoded = encodeURIComponent(buildMessage());
    return `${SITE.whatsappBaseUrl}?text=${encoded}`;
  };

  const syncPreview = () => {
    const url = buildWhatsAppUrl();
    if (previewBox) {
      previewBox.textContent = buildMessage();
    }
    if (fallbackLink) {
      fallbackLink.href = url;
    }
  };

  // Service Format pill selection
  servicePills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const value = pill.dataset.servicePill;
      if (!value) return;
      selectedServiceFormat = sanitizeText(value, 40);
      if (serviceFormatInput) serviceFormatInput.value = selectedServiceFormat;

      servicePills.forEach((btn) => {
        const isSelected = btn === pill;
        btn.setAttribute('aria-pressed', String(isSelected));
        btn.classList.toggle('is-active', isSelected);
      });
      syncPreview();
    });
  });

  // Event Type pill selection
  eventPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const value = pill.dataset.eventPill;
      if (!value) return;
      selectedEventType = sanitizeText(value, 40);
      if (eventTypeInput) eventTypeInput.value = selectedEventType;

      eventPills.forEach((btn) => {
        const isSelected = btn === pill;
        btn.setAttribute('aria-pressed', String(isSelected));
        btn.classList.toggle('is-active', isSelected);
      });
      syncPreview();
    });
  });

  // Guest count preset pills
  guestPresets.forEach((preset) => {
    preset.addEventListener('click', () => {
      const value = preset.dataset.guestPreset;
      if (!value) return;
      selectedGuestLabel = sanitizeText(value, 32);
      if (guestInput) guestInput.value = selectedGuestLabel;

      guestPresets.forEach((btn) => {
        const isSelected = btn === preset;
        btn.setAttribute('aria-pressed', String(isSelected));
        btn.classList.toggle('is-active', isSelected);
      });
      if (errorBox) errorBox.textContent = '';
      syncPreview();
    });
  });

  // Manual guest count input
  guestInput?.addEventListener('input', () => {
    const val = sanitizeText(guestInput.value, 32);
    selectedGuestLabel = val;
    guestPresets.forEach((btn) => {
      const matches = btn.dataset.guestPreset === val;
      btn.setAttribute('aria-pressed', String(matches));
      btn.classList.toggle('is-active', matches);
    });
    if (errorBox) errorBox.textContent = '';
    syncPreview();
  });

  dateInput?.addEventListener('change', () => {
    if (errorBox) errorBox.textContent = '';
    syncPreview();
  });

  notesInput?.addEventListener('input', syncPreview);

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const guests = sanitizeText(guestInput?.value || '', 32);
    if (!guests) {
      if (errorBox) {
        errorBox.textContent =
          'Please select a guest range or enter an estimated guest count.';
      }
      guestInput?.focus();
      return;
    }

    const url = buildWhatsAppUrl();
    const opened = window.open(url, '_blank', 'noopener,noreferrer');
    if (!opened && fallbackLink) {
      fallbackLink.hidden = false;
    }
  });

  syncPreview();
}
