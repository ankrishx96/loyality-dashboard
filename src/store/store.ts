import { configureStore } from "@reduxjs/toolkit";
import { userReducer } from "@/store/features/user/userSlice";
import companyReducer from "@/store/features/company/companySlice";

export const store = configureStore({
  reducer: {
    user: userReducer,
    company: companyReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
