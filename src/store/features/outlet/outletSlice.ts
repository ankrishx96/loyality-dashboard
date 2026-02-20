import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { logoutUser } from "@/store/features/user/userSlice";

export interface OutletState {
  selectedOutletId: number | null;
}

const initialState: OutletState = {
  selectedOutletId: null,
};

const outletSlice = createSlice({
  name: "outlet",
  initialState,
  reducers: {
    setSelectedOutletId: (state, action: PayloadAction<number | null>) => {
      state.selectedOutletId = action.payload;
    },
    clearOutlet: (state) => {
      state.selectedOutletId = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(logoutUser.fulfilled, () => initialState);
  },
});

export const { setSelectedOutletId, clearOutlet } = outletSlice.actions;
export const outletReducer = outletSlice.reducer;
export default outletReducer;
