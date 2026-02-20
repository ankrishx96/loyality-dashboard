import { useCallback, useMemo } from "react";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import type { LoginOutlet } from "./types";
import { setSelectedOutletId as setSelectedOutletIdAction } from "../outlet/outletSlice";
import { logoutUser as logout, setUser } from "./userSlice";

export const useUser = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user.user);
  const selectedOutletId = useAppSelector(
    (state) => state.outlet.selectedOutletId
  );

  const setUserAction = useCallback(
    (user: any) => {
      dispatch(setUser(user));
      dispatch(setSelectedOutletIdAction(user?.outlets?.[0]?.outletId ?? null));
    },
    [dispatch]
  );

  const outlets = useMemo(() => user?.outlets ?? [], [user?.outlets]);

  const selectedOutlet = useMemo<LoginOutlet | null>(
    () => outlets.find((o) => o.outletId === selectedOutletId) ?? null,
    [outlets, selectedOutletId]
  );

  const setSelectedOutletId = useCallback(
    (outletId: number | null) => {
      dispatch(setSelectedOutletIdAction(outletId));
    },
    [dispatch]
  );

  const userInitials = useMemo(() => {
    if (!user?.name) return "";
    const names = user.name.split(" ");
    if (names.length === 1) return names[0].charAt(0).toUpperCase();
    return (
      names[0].charAt(0) + names[names.length - 1].charAt(0)
    ).toUpperCase();
  }, [user]);

  const logoutUser = useCallback(async () => {
    await dispatch(logout());
  }, [dispatch]);

  return {
    user,
    userInitials,
    setUserAction,
    logoutUser,
    outlets,
    selectedOutletId,
    selectedOutlet,
    setSelectedOutletId,
  };
};
