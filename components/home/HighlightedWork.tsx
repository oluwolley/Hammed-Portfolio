"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { highlightedWork } from "@/content/home";
import { Panel, SectionLabel } from "@/components/home/Panel";
import { cn } from "@/lib/utils";

/** Cards visible before scrolling; the rest are reached with the vertical scroll bar. */
const VISIBLE = 3;

export function HighlightedWork() {
  const listRef = useRef<HTMLUListElement>(null);
  const [maxHeight, setMaxHeight] = useState<number | null>(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const measure = () => {
      const last = list.children[VISIBLE - 1] as HTMLElement | undefined;
      if (last) setMaxHeight(last.offsetTop + last.offsetHeight);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  return (
    <Panel id="work" ariaLabelledby="work-heading" className="h-full lg:flex-1">
      <SectionLabel id="work-heading">Highlighted Work</SectionLabel>

      <ul
        ref={listRef}
        /* Extends into the panel's right padding so the scroll bar sits at the panel edge, not over the cards */
        className="relative -mr-5 flex snap-y snap-mandatory flex-col overflow-y-auto pr-5 [scrollbar-width:thin] sm:-mr-6 sm:pr-6"
        style={maxHeight === null ? undefined : { maxHeight }}
      >
        {highlightedWork.map((item, index) => {
          const href = `/projects/${item.slug}`;

          return (
            <li
              key={item.slug}
              className={cn(
                "snap-start",
                // Extra cards stay out of layout until the scroll height is locked
                index >= VISIBLE && maxHeight === null && "hidden",
              )}
            >
              {index > 0 ? <div className="my-5 h-px w-full bg-border" /> : null}
              <Link
                href={href}
                className="group flex flex-col gap-3 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
              >
                <div
                  className="relative aspect-[17/9] w-full overflow-hidden rounded-lg border border-border"
                  style={{ backgroundColor: item.thumbBackground }}
                >
                  <Image
                    src={item.thumb.src}
                    alt={item.thumb.alt}
                    fill
                    unoptimized={item.thumbUnoptimized}
                    sizes="(min-width: 1440px) 400px, (min-width: 1024px) calc((100vw - 96px) / 3 - 48px), (min-width: 640px) calc(100vw - 96px), calc(100vw - 72px)"
                    quality={item.thumbBackground ? 90 : undefined}
                    className={cn(
                      "transition-transform duration-300 group-hover:scale-[1.02]",
                      item.thumbBackground ? "object-contain" : "object-cover",
                    )}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <p className="text-sm font-semibold text-foreground transition-colors group-hover:opacity-80">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-muted-foreground">Role: {item.role}</p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}
