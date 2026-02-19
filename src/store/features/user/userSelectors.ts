import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../../../store/store";

// Basic selectors
export const selectUser = (state: RootState) => state.user.user;
export const selectUserLoading = (state: RootState) => state.user.loading;
export const selectUserError = (state: RootState) => state.user.error;

