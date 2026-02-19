import { store } from "./store";
import { fetchUserProfile, logoutUser } from "./features/user/userSlice";

export const storeUtils = {
  getCurrentUser: () => store.getState().user.user,

  isAuthenticated: () => store.getState().user.user?.id !== null,

  isLoading: () => store.getState().user.loading,

  getError: () => store.getState().user.error,

  fetchUser: () => store.dispatch(fetchUserProfile()),

  logout: () => store.dispatch(logoutUser()),
};
