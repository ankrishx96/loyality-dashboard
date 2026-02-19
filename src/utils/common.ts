import { useCompany } from "@/store/features/company/useCompany";
import dayjs from "dayjs";

type ValueType = "number" | "string" | "object" | "currency";

const formatNumber = (value: number): string => {
  if (!value) return "0";
  return new Intl.NumberFormat("en-IN").format(value);
};

const formatNumberWithUnit = (value: number): string => {
  if (value === 0) return "0";
  const absValue = Math.abs(value);
  const sign = value < 0 ? "-" : "";
  const units = [
    { value: 1e12, symbol: "T" },
    { value: 1e9, symbol: "B" },
    { value: 1e6, symbol: "M" },
    { value: 1e3, symbol: "K" },
  ];
  for (const unit of units) {
    if (absValue >= unit.value) {
      const divided = absValue / unit.value;
      const formatted =
        divided % 1 === 0 ? divided : divided.toFixed(1).replace(/\.0$/, "");
      return `${sign}${formatted}${unit.symbol}`;
    }
  }
  return sign + absValue.toString();
};

export { formatNumber, formatNumberWithUnit };
