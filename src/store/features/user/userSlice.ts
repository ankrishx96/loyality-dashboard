import { logoutApi } from "@/api/auth";
import { fetchUser } from "@/api/userApi";
import { clearAuth, redirectToLogin, setUserInfoCookie } from "@/service/auth";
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

export const fetchUserProfile = createAsyncThunk(
  "user/fetchUserProfile",
  async (_, { rejectWithValue }) => {
    try {
      const response: any = await fetchUser();
      setUserInfoCookie(response.data || {});
      if (response.data && response.data.id !== null) {
        return response.data;
      } else {
        clearAuth();
        redirectToLogin();
        return rejectWithValue("Failed to fetch user");
      }
    } catch (error: any) {
      clearAuth();
      redirectToLogin();
      return rejectWithValue(error.message || "Failed to fetch user");
    }
  }
);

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
      if (action.payload) {
        setUserInfoCookie(action.payload);
      }
    },
    clearUser: (state) => {
      state.user = null;
      state.error = null;
      clearAuth();
    },
    setUserError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
    },
    clearUserError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch user profile
      .addCase(fetchUserProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.user = action.payload;
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.user = null;
      })
      // Logout user
      .addCase(logoutUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.loading = false;
        state.user = null;
        state.error = null;
      });
  },
});

export const { setUser, clearUser, setUserError, clearUserError } =
  userSlice.actions;
export const userReducer = userSlice.reducer;
export default userReducer;
