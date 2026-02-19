import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { fetchCompanySettings } from "./companySlice";

export const useCompany = () => {
  const dispatch = useAppDispatch();

  // Selectors
  const companySettings = useAppSelector(
    (state) => state.company.companySettings
  );
  const loading = useAppSelector((state) => state.company.loading);
  const error = useAppSelector((state) => state.company.error);

  // Actions
  const fetchCompany = useCallback(async () => {
    await dispatch(fetchCompanySettings());
  }, [dispatch]);

  return {
    // State
    companySettings,
    loading,
    error,

    // Actions
    fetchCompany,
  };
};
