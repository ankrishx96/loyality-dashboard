const localStorageHelper = {
  getItem(key: string) {
    try {
      const value = window.localStorage.getItem(key) || "";
      return JSON.parse(value);
    } catch (err) {
      return null;
    }
  },
  setItem(key: string, value: any) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {}
  },
  removeItem(key: string) {
    try {
      window.localStorage.removeItem(key);
    } catch (err) {}
  },
  clearAll() {
    try {
      window.localStorage.clear();
    } catch (err) {}
  },
};

export const tourStorage = {
  TOUR_COMPLETED_KEY: "tour_completed",

  hasCompletedTour(): boolean {
    return localStorageHelper.getItem(this.TOUR_COMPLETED_KEY) === true;
  },

  markTourCompleted(): void {
    localStorageHelper.setItem(this.TOUR_COMPLETED_KEY, true);
  },

  resetTourStatus(): void {
    localStorageHelper.removeItem(this.TOUR_COMPLETED_KEY);
  },
};

export default localStorageHelper;
