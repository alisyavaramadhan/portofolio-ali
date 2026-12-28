import Link from "next/link";
import type { ReactNode } from "react";
import type { WorkFrame } from "@/lib/schema";

export type ProjectFrameTone = "soft" | "strong" | "accent";
export type ProjectFrameRatio = "photo" | "canvas" | "auto";

export type ProjectFrameDetails = {
  frame?: WorkFrame;
  title: string;
  stack: string[];
  index?: number;
  total?: number;
};

type Props = {
  children: ReactNode;
  tone?: ProjectFrameTone;
  ratio?: ProjectFrameRatio;
  interactive?: boolean;
  href?: string;
  decorative?: boolean;
  className?: string;
  label?: string;
  details?: ProjectFrameDetails;
};

function projectNumber(details?: ProjectFrameDetails) {
  if (
    !details ||
    typeof details.index !== "number" ||
    typeof details.total !== "number" ||
    details.total < 1
  ) {
    return "";
  }
  const current = String(details.index + 1).padStart(2, "0");
  const total = String(details.total).padStart(2, "0");
  return `PROJECT ${current} / ${total}`;
}

export default function ProjectFrame({
  children,
  tone = "soft",
  ratio = "photo",
  interactive = false,
  href,
  decorative = false,
  className,
  label,
  details,
}: Props) {
  const classes = ["project-frame", className].filter(Boolean).join(" ");
  const chrome = details
    ? {
        kicker: details.frame?.kicker?.trim() || projectNumber(details),
        meta:
          details.frame?.meta?.trim() ||
          details.stack.join(" / ").toUpperCase(),
        title: details.frame?.title?.trim() || details.title.trim(),
        label: details.frame?.label?.trim() || "",
      }
    : null;

  const content = chrome ? (
    <>
      <span className="project-frame__head">
        {chrome.kicker ? (
          <span className="project-frame__kicker">
            <span className="project-frame__mark" aria-hidden="true" />
            <span className="project-frame__kicker-text">{chrome.kicker}</span>
          </span>
        ) : (
          <span />
        )}
        {chrome.meta ? (
          <span className="project-frame__meta">{chrome.meta}</span>
        ) : null}
      </span>
      <span className="project-frame__stage">
        <span className="project-frame__shot">{children}</span>
      </span>
      {chrome.title || chrome.label ? (
        <span className="project-frame__foot">
          {chrome.title ? (
            <span className="project-frame__title">{chrome.title}</span>
          ) : null}
          {chrome.label ? (
            <span className="project-frame__label">{chrome.label}</span>
          ) : null}
        </span>
      ) : null}
    </>
  ) : (
    children
  );

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        data-tone={tone}
        data-ratio={ratio}
        data-chrome={chrome ? "true" : undefined}
        data-interactive={interactive ? "true" : undefined}
        tabIndex={decorative ? -1 : undefined}
        aria-hidden={decorative ? true : undefined}
        aria-label={decorative ? undefined : label}
      >
        {content}
      </Link>
    );
  }

  return (
    <div
      className={classes}
      data-tone={tone}
      data-ratio={ratio}
      data-chrome={chrome ? "true" : undefined}
      data-interactive={interactive ? "true" : undefined}
    >
      {content}
    </div>
  );
}
