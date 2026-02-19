import { getCompanySettings } from "@/api/companies";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

interface CompanyState {
  companySettings: any | null;
  loading: boolean;
  error: string | null;
}

const initialState: CompanyState = {
  companySettings: null,
  loading: false,
  error: null,
};

export const fetchCompanySettings = createAsyncThunk(
  "company/fetchCompanySettings",
  async (_, { rejectWithValue }) => {
    try {
      const response: any = await getCompanySettings();

      if (response.data && response.data.id !== null) {
        return response.data;
      }
    } catch (error: any) {
      return rejectWithValue(
        error.message || "Failed to fetch company settings"
      );
    }
  }
);

const companySlice = createSlice({
  name: "company",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCompanySettings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCompanySettings.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.companySettings = action.payload;
      })
      .addCase(fetchCompanySettings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.companySettings = null;
      });
  },
});

export default companySlice.reducer;
