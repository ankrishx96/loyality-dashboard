import localStorageHelper from "@/utils/localStorageHelper";
import { useCallback, useMemo } from "react";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import type { LoginOutlet } from "./types";
import { setSelectedOutletId as setSelectedOutletIdAction } from "../outlet/outletSlice";
import { logoutUser as logout, setUser } from "./userSlice";

const SELECTED_OUTLET_KEY = "fa_selected_outlet_id";

export const useUser = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user.user);
  const selectedOutletId = useAppSelector(
    (state) => state.outlet.selectedOutletId
  );

  const setUserAction = useCallback(
    (userData: any) => {
      dispatch(setUser(userData));
      const savedId = localStorageHelper.getItem(SELECTED_OUTLET_KEY);
      const outlets = userData?.outlets ?? [];
      const validId =
        savedId != null &&
        outlets.some((o: LoginOutlet) => o.outletId === Number(savedId))
          ? Number(savedId)
          : outlets[0]?.outletId ?? null;
      dispatch(setSelectedOutletIdAction(validId));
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
      if (outletId != null) {
        localStorageHelper.setItem(SELECTED_OUTLET_KEY, outletId);
      } else {
        localStorageHelper.removeItem(SELECTED_OUTLET_KEY);
      }
    },
    [dispatch]
  );

  const displayName = useMemo(
    () => selectedOutlet?.shopOwnerName ?? user?.name ?? "",
    [selectedOutlet?.shopOwnerName, user?.name]
  );

  const userInitials = useMemo(() => {
    if (!displayName) return "";
    const names = displayName.split(" ");
    if (names.length === 1) return names[0].charAt(0).toUpperCase();
    return (
      names[0].charAt(0) + names[names.length - 1].charAt(0)
    ).toUpperCase();
  }, [displayName]);

  const logoutUser = useCallback(async () => {
    await dispatch(logout());
  }, [dispatch]);

  return {
    user,
    displayName,
    userInitials,
    setUserAction,
    logoutUser,
    outlets,
    selectedOutletId,
    selectedOutlet,
    setSelectedOutletId,
  };
};
