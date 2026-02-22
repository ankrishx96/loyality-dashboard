import { Button } from "@/components/ui/button";
import clsx from "clsx";
import { Calendar } from "lucide-react";

const typeOptions = [
  { label: "All", value: "all" },
  { label: "Earned", value: "earned" },
  { label: "Redeemed", value: "redeemed" },
];

const timeOptions = [
  { label: "This Week", value: "week" },
  { label: "This Month", value: "month" },
  { label: "All Time", value: "alltime" },
];

interface FiltersProps {
  filters: {
    overview: string;
    tab?: string;
  };
  setFilters: (filters: { overview: string; tab?: string }) => void;
}

export const Filters: React.FC<FiltersProps> = ({ filters, setFilters }) => {
  return (
    <div className="p-2 bg-white rounded-xl flex flex-col gap-2 drop-shadow-md w-full">
      <div className="flex gap-2 mb-1 border-b border-gray-200 pb-3">
        {typeOptions.map((opt) => (
          <Button
            key={opt.value}
            onClick={() => setFilters({ ...filters, overview: opt.value })}
            variant="ghost"
            className={clsx(
              "flex-1 font-semibold rounded-full px-5 py-2 text-sm",
              filters.overview === opt.value
                ? "bg-[#0D50D8] text-white"
                : "bg-[#F3F4F6] text-[#6B7280] hover:bg-[#EDEFF3]"
            )}
          >
            {opt.label}
          </Button>
        ))}
      </div>

      <div className="flex gap-2 items-center">
        <div className="flex items-center justify-center text-[#8E97A8]">
          <Calendar className="size-4 ml-2" strokeWidth={2} />
        </div>
        <div className="flex gap-2 flex-1">
          {timeOptions.map((opt) => (
            <Button
              key={opt.value}
              onClick={() => setFilters({ ...filters, tab: opt.value })}
              variant="ghost"
              className={clsx(
                "rounded-full px-3 h-7 text-[0.8rem] font-semibold",
                filters.tab === opt.value
                  ? "bg-white text-[#0D50D8] border border-[#E1E6F0] shadow-sm"
                  : "text-[#6B7280] bg-transparent hover:bg-[#F6F7FA]"
              )}
            >
              {opt.label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};
