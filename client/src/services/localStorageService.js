const DRAFT_KEY = 'railway_booking_draft';
const BOOKINGS_KEY = 'railway_bookings';

export const localStorageService = {
  getDraft() {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  saveDraft(draft) {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  },

  clearDraft() {
    localStorage.removeItem(DRAFT_KEY);
  },

  getSavedBookings() {
    try {
      const raw = localStorage.getItem(BOOKINGS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  },

  addSavedBooking(booking) {
    const list = this.getSavedBookings();
    list.unshift({
      ...booking,
      savedAt: new Date().toISOString(),
    });
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(list.slice(0, 20)));
  },
};
