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

const ONBOARDING_COMPLETE_KEY = "onboarding_complete";

export const onboardingStorage = {
  isOnboardingComplete(): boolean {
    return localStorageHelper.getItem(ONBOARDING_COMPLETE_KEY) === true;
  },

  setOnboardingComplete(): void {
    localStorageHelper.setItem(ONBOARDING_COMPLETE_KEY, true);
  },

  resetOnboarding(): void {
    localStorageHelper.removeItem(ONBOARDING_COMPLETE_KEY);
  },
};

export default localStorageHelper;
