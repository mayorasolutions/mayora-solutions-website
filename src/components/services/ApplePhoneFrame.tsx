import type { ReactNode } from "react";
import { Battery, Signal, Wifi } from "lucide-react";

interface ApplePhoneFrameProps {
  children: ReactNode;
  bottomBar?: ReactNode;
}

/**
 * ApplePhoneFrame
 * Renders a compact Apple-inspired mobile device silhouette proportioned to fit
 * comfortably above the fold on desktop/laptop screens without scrolling.
 */
export function ApplePhoneFrame({ children, bottomBar }: ApplePhoneFrameProps) {
  return (
    <div className="mx-auto w-full max-w-[335px] select-none rounded-[46px] bg-[#1D1D1F] p-[10px] shadow-[0_24px_60px_rgba(10,10,10,0.2)] ring-1 ring-black/20">
      {/* Inner Display Bezel */}
      <div className="relative flex h-[560px] flex-col overflow-hidden rounded-[37px] bg-[#F5F5F7] text-[#0A0A0A]">
        {/* Status Bar + Dynamic Island */}
        <div className="relative flex shrink-0 items-center justify-between bg-white/90 px-5 pb-1.5 pt-2.5 backdrop-blur-md">
          <span className="text-[11.5px] font-extrabold tracking-tight text-[#0A0A0A]">
            9:41
          </span>

          {/* Dynamic Island */}
          <div
            className="h-[21px] w-[86px] rounded-full bg-[#0A0A0A]"
            aria-hidden="true"
          />

          <div className="flex items-center gap-1.5 text-[#0A0A0A]">
            <Signal className="h-3 w-3" />
            <Wifi className="h-3 w-3" />
            <Battery className="h-3.5 w-3.5" />
          </div>
        </div>

        {/* Scrollable Mobile App Viewport */}
        <div className="flex-1 overflow-y-auto px-3.5 pb-3 pt-2.5">{children}</div>

        {/* Native Bottom Tab Bar + Home Gesture Indicator */}
        <div className="shrink-0 border-t border-black/[0.06] bg-white/92 px-3 pb-2 pt-1.5 backdrop-blur-xl">
          {bottomBar}
          <div className="mx-auto mt-2 h-1 w-24 rounded-full bg-black/20" />
        </div>
      </div>
    </div>
  );
}
