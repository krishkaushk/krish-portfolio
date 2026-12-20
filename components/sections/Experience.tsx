"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionLabel from "@/components/ui/SectionLabel";
import ResumeRow from "@/components/ui/ResumeRow";
import { EXPERIENCE } from "@/data/portfolio";
import type { ExperienceItem } from "@/types";

interface CompanyGroup {
  company: string;
  location: string;
  url?: string;
  anchor?: string;
  roles: ExperienceItem[];
}

// Groups consecutive EXPERIENCE entries that share a company into one
// LinkedIn-style block — company/location shown once, with each position
// stacked underneath it instead of repeating the company and drawing a
// separator between what's really just one job with multiple roles.
function groupByCompany(items: ExperienceItem[]): CompanyGroup[] {
  const groups: CompanyGroup[] = [];
  for (const item of items) {
    const last = groups[groups.length - 1];
    if (last && last.company === item.company) {
      last.roles.push(item);
    } else {
      groups.push({ company: item.company, location: item.location, url: item.url, anchor: item.anchor, roles: [item] });
    }
  }
  return groups;
}

export default function Experience() {
  const groups = groupByCompany(EXPERIENCE);

  return (
    <SectionWrapper id="experience">
      <SectionLabel index="01" label="Experience" />

      <div className="flex flex-col">
        {groups.map((group, i) => (
          <ResumeRow
            key={group.company}
            id={group.anchor}
            index={i}
            name={group.company}
            url={group.url}
            meta={
              <span className="font-inter text-xs text-text-secondary opacity-60">
                {group.location}
              </span>
            }
            roles={group.roles}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
