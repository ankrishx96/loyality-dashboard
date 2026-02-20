import { logoutApi } from "@/api/auth";
import { clearAuth, redirectToLogin } from "@/service/auth";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { FaUser } from "./types";

interface UserState {
  user: FaUser | null;
  loading: boolean;
  error: string | null;
}

const initialState: UserState = {
  user: null,
  loading: false,
  error: null,
};

export const logoutUser = createAsyncThunk("user/logoutUser", async () => {
  try {
    await logoutApi();
  } catch (err) {
  } finally {
    clearAuth();
    redirectToLogin();
  }
});

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<FaUser | null>) => {
      state.user = action.payload;
      state.error = null;
      state.loading = false;
    },
    clearUser: (state) => {
      state.user = null;
      state.error = null;
      state.loading = false;
    },
  },
});

export const { setUser, clearUser } = userSlice.actions;
export const userReducer = userSlice.reducer;
export default userReducer;
