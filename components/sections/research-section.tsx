import { ScanFace } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import type { PortfolioContent } from "@/data/portfolio"

export function ResearchSection({ content }: { content: PortfolioContent }) {
  const research = content.research
  return (
    <section id="research" className="content-section observed-section">
      <SectionHeading kicker={research.kicker} title={research.title} />
      <div className="research-layout">
        <div className="research-visual" aria-hidden="true"><ScanFace /><span>{research.status}</span></div>
        <div className="research-copy">
          <p className="large-copy">{research.summary}</p>
          <div className="research-scope-grid">{research.scopes.map((scope) => (
            <section key={scope.title}>
              <h3>{scope.title}</h3>
              <ul>{scope.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
          ))}</div>
        </div>
      </div>
    </section>
  )
}
