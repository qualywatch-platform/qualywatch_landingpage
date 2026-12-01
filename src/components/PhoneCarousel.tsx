"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { IPhone17Frame } from "@/components/IPhone17Frame";

export type CarouselPhone = {
  src: string;
  alt: string;
  label: string;
  statusBarBg?: string;
  statusBarText?: string;
};

type Labels = { region: string; previous: string; next: string; pause: string; play: string };

const AUTO_SPEED = 0.32; // phones per second
const SCROLL_SPEED = 0.0012; // phones per scrolled pixel

/** Signed distance from the front, wrapped to [-n/2, n/2). */
function offsetFromFront(index: number, position: number, n: number) {
  const raw = (((index - position + n / 2) % n) + n) % n;
  return raw - n / 2;
}

function placeOnRing(offset: number, n: number) {
  const angle = (offset * 180) / n;
  const rad = (angle * Math.PI) / 180;
  const x = Math.sin(rad).toFixed(4);
  const z = (Math.cos(rad) - 1).toFixed(4);
  const edge = n / 2 - Math.abs(offset);
  return {
    transform: `translate(-50%, 0) translate3d(calc(var(--ring) * ${x}), 0, calc(var(--ring) * ${z})) rotateY(${angle.toFixed(2)}deg)`,
    opacity: Math.min(1, Math.max(0, edge / 0.5)).toFixed(3),
    zIndex: String(100 - Math.round(Math.abs(offset) * 10)),
  };
}

/**
 * Phones standing on a ring that turns by itself, follows the page scroll and
 * can be dragged. Stops off screen, on pause and with reduced motion.
 */
export function PhoneCarousel({ phones, start = 0, labels }: { phones: CarouselPhone[]; start?: number; labels: Labels }) {
  const n = phones.length;
  const stageRef = useRef<HTMLDivElement | null>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const state = useRef({ position: start, velocity: 0, target: null as number | null, dragging: false, hovered: false, paused: false });
  const [paused, setPaused] = useState(false);

  const draw = useCallback(() => {
    itemsRef.current.forEach((node, i) => {
      if (!node) return;
      const s = placeOnRing(offsetFromFront(i, state.current.position, n), n);
      node.style.transform = s.transform;
      node.style.opacity = s.opacity;
      node.style.zIndex = s.zIndex;
    });
  }, [n]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const st = state.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = 0;
    let lastScroll = window.scrollY;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const scroll = window.scrollY;
      const scrolled = scroll - lastScroll;
      lastScroll = scroll;

      if (!st.dragging) {
        if (st.target !== null) {
          const gap = st.target - st.position;
          st.position += reduced.matches ? gap : gap * (1 - Math.exp(-8 * dt));
          if (Math.abs(st.target - st.position) < 0.002) {
            st.position = st.target;
            st.target = null;
          }
        } else if (!st.paused && !reduced.matches) {
          const cruise = st.hovered ? 0 : AUTO_SPEED;
          st.velocity += (cruise - st.velocity) * (1 - Math.exp(-3 * dt));
          st.position += st.velocity * dt + scrolled * SCROLL_SPEED;
        }
      }
      draw();
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !frame) {
        last = performance.now();
        lastScroll = window.scrollY;
        frame = requestAnimationFrame(tick);
      } else if (!entry.isIntersecting && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    });
    observer.observe(stage);
    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [draw]);

  // Drag: one phone's width moves the ring by about one phone
  const drag = useRef({ x: 0, time: 0 });
  const endDrag = () => {
    const st = state.current;
    if (!st.dragging) return;
    st.dragging = false;
    if (st.paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      st.target = Math.round(st.position);
      st.velocity = 0;
    }
  };

  const step = (direction: 1 | -1) => {
    const st = state.current;
    st.velocity = 0;
    st.target = Math.round(st.target ?? st.position) + direction;
  };

  const togglePause = () => {
    const next = !paused;
    state.current.paused = next;
    state.current.velocity = 0;
    if (next) state.current.target = Math.round(state.current.position);
    setPaused(next);
  };

  const control =
    "inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition-colors hover:border-ink/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange";

  return (
    <div role="group" aria-roledescription="carousel" aria-label={labels.region}>
      <div className="overflow-hidden">
        <div
          ref={stageRef}
          className="phone-ring relative mx-auto cursor-grab touch-pan-y select-none active:cursor-grabbing"
          onPointerEnter={(e) => { if (e.pointerType === "mouse") state.current.hovered = true; }}
          onPointerLeave={() => { state.current.hovered = false; }}
          onPointerDown={(e) => {
            if (e.button !== 0) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            state.current.dragging = true;
            state.current.target = null;
            state.current.velocity = 0;
            drag.current = { x: e.clientX, time: e.timeStamp };
          }}
          onPointerMove={(e) => {
            const st = state.current;
            if (!st.dragging) return;
            const moved = -(e.clientX - drag.current.x) / 300;
            const dt = Math.max(1, e.timeStamp - drag.current.time) / 1000;
            st.position += moved;
            st.velocity = Math.max(-5, Math.min(5, moved / dt));
            drag.current = { x: e.clientX, time: e.timeStamp };
          }}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onDragStart={(e) => e.preventDefault()}
        >
          {phones.map((phone, i) => {
            const s = placeOnRing(offsetFromFront(i, start, n), n);
            return (
              <div
                key={phone.src}
                ref={(node) => { itemsRef.current[i] = node; }}
                className="absolute left-1/2 top-6 [backface-visibility:hidden] will-change-transform"
                style={{ transform: s.transform, opacity: s.opacity, zIndex: s.zIndex }}
              >
                <IPhone17Frame src={phone.src} alt={phone.alt} statusBarBg={phone.statusBarBg} statusBarText={phone.statusBarText} className="w-[var(--phone)]" />
                <p className="mt-8 text-center text-base font-medium text-[#6E6E73]">{phone.label}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-2 flex justify-center gap-3">
        <button type="button" className={control} aria-label={labels.previous} onClick={() => step(-1)}>
          <ChevronLeft className="h-5 w-5" strokeWidth={1.8} aria-hidden />
        </button>
        <button type="button" className={`${control} motion-reduce:hidden`} aria-label={paused ? labels.play : labels.pause} onClick={togglePause}>
          {paused ? <Play className="h-4 w-4" strokeWidth={1.8} aria-hidden /> : <Pause className="h-4 w-4" strokeWidth={1.8} aria-hidden />}
        </button>
        <button type="button" className={control} aria-label={labels.next} onClick={() => step(1)}>
          <ChevronRight className="h-5 w-5" strokeWidth={1.8} aria-hidden />
        </button>
      </div>
    </div>
  );
}
