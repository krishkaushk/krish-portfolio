"use client";

import { Fragment } from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionLabel from "@/components/ui/SectionLabel";
import ResumeRow from "@/components/ui/ResumeRow";
import { LEADERSHIP } from "@/data/portfolio";
import type { LeadershipItem } from "@/types";

const linkProps = { target: "_blank", rel: "noopener noreferrer" } as const;

// Links the item's linkLabel wherever it shows up in a bullet (e.g. the
// "misasfu.com" mention in the MISA bullet), so the site gets clicked from
// the sentence that describes it, not only from the link in the left column.
function linkify(text: string, item: LeadershipItem) {
  const parts = text.split(item.linkLabel);
  if (parts.length === 1) return text;
  return parts.map((part, i) => (
    <Fragment key={i}>
      {part}
      {i < parts.length - 1 && (
        <a
          href={item.url}
          {...linkProps}
          className="text-highlight underline underline-offset-2 decoration-1 hover:opacity-80 transition-opacity"
        >
          {item.linkLabel}
        </a>
      )}
    </Fragment>
  ));
}

export default function Leadership() {
  return (
    <SectionWrapper id="leadership">
      <SectionLabel index="02" label="Leadership" />

      <div className="flex flex-col">
        {LEADERSHIP.map((item, i) => (
          <ResumeRow
            key={item.org}
            id={item.anchor}
            index={i}
            name={item.org}
            meta={
              <a
                href={item.url}
                {...linkProps}
                className="font-mono text-xs text-highlight hover:opacity-80 transition-opacity w-fit"
              >
                {item.linkLabel}
                {"\u00A0"}
                <span aria-hidden="true">↗</span>
              </a>
            }
            roles={[
              {
                role: item.role,
                period: item.period,
                bullets: item.bullets.map((b) => linkify(b, item)),
                tags: item.tags,
                project: item.project,
              },
            ]}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
