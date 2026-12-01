import Image from "next/image";

type IPhone17FrameProps = {
  src: string;
  alt: string;
  className?: string;
  /** Color behind the iOS status bar; the screenshot starts below it. */
  statusBarBg?: string;
  statusBarText?: string;
};

/**
 * iPhone 17 style frame (402 × 874 pt screen, thin bezel). Every measure is in
 * cqw, so the phone keeps its proportions whatever its width.
 */
export function IPhone17Frame({ src, alt, className = "", statusBarBg = "#FFFFFF", statusBarText = "#0B0B0C" }: IPhone17FrameProps) {
  return (
    <div className={`[container-type:inline-size] ${className}`}>
      <div className="relative">
        {/* Action button, volume, side button, camera control */}
        <span aria-hidden className="absolute -left-[0.8cqw] top-[16%] h-[3.6%] w-[1cqw] rounded-l-[0.6cqw] bg-[#3A3C40]" />
        <span aria-hidden className="absolute -left-[0.8cqw] top-[23%] h-[7%] w-[1cqw] rounded-l-[0.6cqw] bg-[#3A3C40]" />
        <span aria-hidden className="absolute -left-[0.8cqw] top-[32%] h-[7%] w-[1cqw] rounded-l-[0.6cqw] bg-[#3A3C40]" />
        <span aria-hidden className="absolute -right-[0.8cqw] top-[26%] h-[11%] w-[1cqw] rounded-r-[0.6cqw] bg-[#3A3C40]" />
        <span aria-hidden className="absolute -right-[0.4cqw] top-[61%] h-[8%] w-[0.6cqw] rounded-r-[0.4cqw] bg-[#2A2C2F]" />

        {/* Aluminium band */}
        <div
          className="rounded-[17.6cqw] p-[1cqw] shadow-[0_40px_70px_-30px_rgba(15,14,12,0.45),0_14px_28px_-14px_rgba(15,14,12,0.25)]"
          style={{ background: "linear-gradient(135deg, #6B6E73 0%, #2C2E31 30%, #55585D 65%, #26282B 100%)" }}
        >
          {/* Black bezel */}
          <div className="rounded-[16.6cqw] bg-[#050506] p-[2cqw]">
            {/* Screen */}
            <div className="relative flex aspect-[402/874] flex-col overflow-hidden rounded-[14.6cqw]" style={{ background: statusBarBg }}>
              <div className="h-[13.6cqw] shrink-0" />
              <div className="relative flex-1">
                <Image src={src} alt={alt} fill sizes="(min-width: 1280px) 330px, 300px" draggable={false} className="object-cover object-top" />
              </div>

              <div aria-hidden className="absolute inset-x-0 top-0 flex h-[13.6cqw] items-center justify-between pl-[10.5cqw] pr-[8cqw] pt-[1cqw] text-[4cqw] font-semibold" style={{ color: statusBarText }}>
                <span className="tabular-nums">9:41</span>
                <span className="flex items-center gap-[1.4cqw] [&>svg]:h-[2.9cqw] [&>svg]:w-auto">
                  <svg viewBox="0 0 17 11" fill="currentColor"><rect x="0" y="7" width="3" height="4" rx="0.8" /><rect x="4.5" y="5" width="3" height="6" rx="0.8" /><rect x="9" y="2.5" width="3" height="8.5" rx="0.8" /><rect x="13.5" y="0" width="3" height="11" rx="0.8" /></svg>
                  <svg viewBox="0 0 15 11" fill="currentColor"><path d="M7.5 2.2c2.1 0 4 .8 5.4 2.2l1.1-1.1A9.2 9.2 0 0 0 7.5.6 9.2 9.2 0 0 0 1 3.3l1.1 1.1a7.6 7.6 0 0 1 5.4-2.2Zm0 3.2c1.2 0 2.3.5 3.2 1.3l1.1-1.1a6.1 6.1 0 0 0-8.6 0l1.1 1.1c.9-.8 2-1.3 3.2-1.3Zm0 3.2c.4 0 .8.2 1.1.4L7.5 10.1 6.4 9c.3-.3.7-.4 1.1-.4Z" /></svg>
                  <svg viewBox="0 0 25 12" fill="none"><rect x="0.5" y="0.5" width="21" height="11" rx="3.2" stroke="currentColor" opacity="0.4" /><rect x="2" y="2" width="18" height="8" rx="2" fill="currentColor" /><path d="M23 4v4c.8-.3 1.3-1.1 1.3-2S23.8 4.3 23 4Z" fill="currentColor" opacity="0.4" /></svg>
                </span>
              </div>

              {/* Dynamic Island */}
              <div aria-hidden className="absolute left-1/2 top-[3.3cqw] h-[8cqw] w-[27cqw] -translate-x-1/2 rounded-full bg-[#050506]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
