"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import SkillBadge from "@/components/ui/SkillBadge";

export interface ResumeRole {
  role: string;
  period: string;
  bullets: ReactNode[];
  tags?: string[];
  /** A project write-up about this role; shown as a button that opens it on the home page. */
  project?: { id: string; title: string };
}

interface ResumeRowProps {
  /** Anchor id so project pages can link straight to this row (e.g. /about#misa). */
  id?: string;
  /** Position in the list, used to stagger the reveal animation. */
  index: number;
  name: string;
  /** When set, the name links out (new tab) with a trailing arrow. */
  url?: string;
  /** Small line under the name: a location, or a link to the org's site. */
  meta?: ReactNode;
  roles: ResumeRole[];
}

// One row of the About page's resume-style sections (Experience, Leadership):
// org meta in a narrow left column, then each position stacked on the right
// with its period, numbered bullets and tag chips.
export default function ResumeRow({ id, index, name, url, meta, roles }: ResumeRowProps) {
  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ x: 4 }}
      className="scroll-mt-24 grid md:grid-cols-[200px_1fr] gap-6 md:gap-12 py-10 border-t border-border last:border-b transition-colors duration-200 group"
    >
      {/* Left col — org meta, shown once even if there are multiple positions */}
      <div className="flex flex-col gap-1.5">
        {url ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-inter text-sm text-text-primary font-medium hover:text-highlight transition-colors duration-200"
          >
            {name}
            {"\u00A0"}
            <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <span className="font-inter text-sm text-text-primary font-medium">{name}</span>
        )}
        {meta}
      </div>

      {/* Right col — one block per position, no divider between them */}
      <div className="flex flex-col gap-9">
        {roles.map((r, j) => (
          <div key={j}>
            <h3
              className="font-grotesk font-semibold text-text-primary transition-colors duration-200"
              style={{ fontSize: "clamp(1rem, 1.5vw, 1.15rem)" }}
            >
              {r.role}
            </h3>
            <span className="font-mono text-xs text-text-secondary tracking-wide block whitespace-pre-line mt-1.5 mb-5">
              {r.period}
            </span>
            <ul className="flex flex-col gap-4">
              {r.bullets.map((bullet, k) => (
                <li key={k} className="flex gap-3 font-inter text-sm text-text-secondary leading-relaxed">
                  <span
                    aria-hidden="true"
                    className="mt-[0.6rem] h-1.5 w-1.5 rounded-full bg-highlight opacity-70 flex-shrink-0"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            {r.tags && r.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-5">
                {r.tags.map((tag) => (
                  <SkillBadge key={tag} label={tag} />
                ))}
              </div>
            )}
            {r.project && (
              <Link
                href={`/?project=${r.project.id}`}
                className="inline-flex items-center gap-1.5 mt-5 px-3 py-1.5 rounded-sm border border-border font-mono text-xs text-text-secondary hover:text-highlight hover:border-highlight transition-colors duration-200"
                style={{ background: "var(--bg-secondary)" }}
              >
                Read about {r.project.title}
                <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
