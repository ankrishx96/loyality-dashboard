export interface ProgressWithMarkerProps {
  current: number;
  max: number;
}

export const ProgressWithMarker: React.FC<ProgressWithMarkerProps> = ({
  current,
  max,
}) => {
  const safeMax = max || 1;
  const percent = Math.max(0, Math.min(100, (current / safeMax) * 100));

  return (
    <div className="space-y-1">
      <span className="text-xs font-semibold text-[#6B7280]">Progress</span>
      <div className="relative mt-2 w-full">
        {/* Value + arrow above bar */}
        <div
          className="absolute flex flex-col items-center"
          style={{
            left: `${percent}%`,
            transform: "translateX(-50%)",
            top: -25,
          }}
        >
          <span className="text-xs font-light text-[#181818]">{current}</span>
          <svg
            width="7"
            height="5"
            viewBox="0 0 7 5"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3.45335 4.61751C3.25573 4.91701 2.8163 4.91701 2.61867 4.61751L0.0835218 0.775371C-0.135824 0.442942 0.102586 -6.06139e-07 0.500859 -5.71321e-07L5.57116 -1.28061e-07C5.96944 -9.32429e-08 6.20785 0.442943 5.9885 0.775371L3.45335 4.61751Z"
              fill="#181818"
            />
          </svg>
        </div>
        {/* Bar track + fill + circle at end */}
        <div className="relative h-3 w-full rounded-full bg-[#E5E7EB]">
          <div
            className="h-full rounded-full bg-linear-to-r from-[#82ABFF] to-[#0D50D8]"
            style={{ width: `${percent}%` }}
          />
          {/* White circle with blue border at end of progress */}
          <div
            className="absolute top-1.5 size-4 rounded-full border-3 border-[#0B59F9] bg-white"
            style={{
              left: `${percent}%`,
              transform: "translate(-50%, -50%)",
            }}
          />
        </div>
      </div>
      <div className="flex justify-between text-[10px] text-slate-400">
        <span>0</span>
        <span>{max}</span>
      </div>
    </div>
  );
};
