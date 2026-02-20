import { configureStore } from "@reduxjs/toolkit";
import { outletReducer } from "@/store/features/outlet/outletSlice";
import { userReducer } from "@/store/features/user/userSlice";

export const store = configureStore({
  reducer: {
    user: userReducer,
    outlet: outletReducer,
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
