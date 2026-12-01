"use client"

import { useState } from "react"
import { Building2, ChevronDown, Code2, GraduationCap } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import type { PortfolioContent, SkillItem } from "@/data/portfolio"

const skillLevels: SkillItem["level"][] = ["Project", "Professional", "Academic"]
const skillLevelIcons = {
  Project: Code2,
  Professional: Building2,
  Academic: GraduationCap,
} satisfies Record<SkillItem["level"], typeof Code2>

export function SkillsSection({ content }: { content: PortfolioContent }) {
  const [openSkill, setOpenSkill] = useState<string | null>(null)
  const skills = content.skills
  return (
    <section id="skills" className="content-section observed-section">
      <SectionHeading kicker={skills.kicker} title={skills.title} />
      <div className="skill-legend" aria-label={skills.legendLabel}>
        <p>{skills.legendLabel}</p>
        <div>{skillLevels.map((level) => { const Icon = skillLevelIcons[level]; return (
          <span key={level} className={`skill-level skill-level-${level.toLowerCase()}`}><Icon aria-hidden="true" />{content.skillLevelLabels[level]}</span>
        ) })}</div>
      </div>
      <div className="skill-groups">{skills.groups.map((group) => (
        <article className="skill-group" key={group.title}>
          <header><h3>{group.title}</h3></header>
          <div className="skill-items">{group.items.map((skill) => { const key = `${group.title}-${skill.name}`; const isOpen = openSkill === key; const LevelIcon = skillLevelIcons[skill.level]; const levelLabel = content.skillLevelLabels[skill.level]; return (
            <button key={skill.name} type="button" className={isOpen ? "skill-item is-open" : "skill-item"} onClick={() => setOpenSkill(isOpen ? null : key)} aria-expanded={isOpen}>
              <span className="skill-main"><strong>{skill.name}</strong><span className={`skill-level-marker skill-level-${skill.level.toLowerCase()}`} aria-label={levelLabel}><LevelIcon aria-hidden="true" /><span className="skill-level-tooltip">{levelLabel}</span></span></span><span className="skill-detail">{skill.detail}</span><ChevronDown aria-hidden="true" />
            </button>
          ) })}</div>
        </article>
      ))}</div>
      <div className="engineering-experience"><h3>{skills.engineeringTitle}</h3><div>{skills.engineering.map((item) => <span key={item}>{item}</span>)}</div></div>
    </section>
  )
}
