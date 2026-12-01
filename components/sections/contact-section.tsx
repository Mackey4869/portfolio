import Image from "next/image"
import { ArrowUpRight, Code2, Mail } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { githubUrl, type PortfolioContent } from "@/data/portfolio"

export function ContactSection({ content }: { content: PortfolioContent }) {
  const section = content.contact
  return (
    <section id="contact" className="content-section contact-section observed-section">
      <Image className="contact-background" src="/images/portfolio-aso.jpg" alt="" fill sizes="(max-width: 1050px) 100vw, 80vw" />
      <SectionHeading kicker={section.kicker} title={section.title} />
      <div className="contact-links"><a href={githubUrl} target="_blank" rel="noreferrer" className="contact-card"><Code2 aria-hidden="true" /><span><small>{section.githubLabel}</small><strong>{section.githubHandle}</strong></span><ArrowUpRight aria-hidden="true" /></a><a href={`mailto:${section.email}`} className="contact-card"><Mail aria-hidden="true" /><span><small>{section.emailLabel}</small><strong>{section.email}</strong></span><ArrowUpRight aria-hidden="true" /></a></div>
    </section>
  )
}
