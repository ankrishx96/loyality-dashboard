import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { setSelectedOutletId as setSelectedOutletIdAction } from "./outletSlice";

export const useOutlet = () => {
  const dispatch = useAppDispatch();
  const selectedOutletId = useAppSelector(
    (state) => state.outlet.selectedOutletId
  );

  const setSelectedOutletId = useCallback(
    (outletId: number | null) => {
      dispatch(setSelectedOutletIdAction(outletId));
    },
    [dispatch]
  );

  return {
    selectedOutletId,
    setSelectedOutletId,
  };
};
