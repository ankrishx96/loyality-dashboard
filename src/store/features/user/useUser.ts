import { useCallback, useMemo } from "react";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { fetchUserProfile, logoutUser as logout } from "./userSlice";

export const useUser = () => {
  const dispatch = useAppDispatch();

  // Selectors
  const user = useAppSelector((state) => state.user.user);

  const userInitials = useMemo(() => {
    if (!user?.name) return "";
    const names = user.name.split(" ");
    if (names.length === 1) return names[0].charAt(0).toUpperCase();
    return (
      names[0].charAt(0) + names[names.length - 1].charAt(0)
    ).toUpperCase();
  }, [user]);

  const isGlobalCompany = useMemo(() => user?.isGlobalCompany || false, [user]);

  const isAdminUser = useMemo(
    () => user && [0, 3].includes(Number(user.portalUserRole)),
    [user]
  );

  // Actions
  const fetchUser = useCallback(async () => {
    await dispatch(fetchUserProfile());
  }, [dispatch]);

  const logoutUser = useCallback(async () => {
    await dispatch(logout());
  }, [dispatch]);

  return {
    // State
    user,
    userInitials,
    isGlobalCompany,
    isAdminUser,
    // Actions
    fetchUser,
    logoutUser,
  };
};
