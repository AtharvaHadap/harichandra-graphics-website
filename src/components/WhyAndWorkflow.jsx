import { ArrowRight, Building2 } from 'lucide-react';
import { WHY_CHOOSE_US, WORKFLOW_STEPS, CLIENT_SECTORS } from '../data/siteData';
import { Reveal, StaggerGrid, StaggerItem } from './Reveal';

export function WhyAndWorkflow() {
  return (
    <>
      {/* Saturated Print Cobalt Band — high-credibility trust section */}
      <section className="section why-cobalt-section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div className="section-head-copy">
                <span className="eyebrow eyebrow-amber">Why Harichandra</span>
                <h2 className="section-title">Design, print and finish in one place</h2>
              </div>
              <a href="#contact" className="btn btn-outline-dark">
                <span>Request a Quote</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </Reveal>

          <StaggerGrid className="why-grid" stagger={0.06}>
            {WHY_CHOOSE_US.map((item) => (
              <StaggerItem key={item.title} className="why-card">
                <div className="why-card-badge">{item.code}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* How We Work — 4 Step Horizontal Drafting Process */}
      <section className="section section-paper workflow-section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div className="section-head-copy">
                <span className="eyebrow">How we work</span>
                <h2 className="section-title">From idea to finished job in four steps</h2>
              </div>
              <span className="reg-mark" aria-hidden="true">
                STEP 01 → 04
              </span>
            </div>
          </Reveal>

          <StaggerGrid className="workflow-grid" stagger={0.09}>
            {WORKFLOW_STEPS.map((step) => (
              <StaggerItem key={step.step} className="workflow-card">
                <div className="workflow-step-top">
                  <span className="workflow-num">{step.step}</span>
                  <span className="workflow-line" aria-hidden="true" />
                </div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </StaggerItem>
            ))}
          </StaggerGrid>

          {/* Clients / Sectors Served */}
          <Reveal delay={0.12}>
            <div className="clients-band">
              <div className="clients-head">
                <span className="eyebrow eyebrow-magenta">Our clients</span>
                <h3>Businesses we print for</h3>
                <p>
                  Local shops, factories in the MIDC belt, schools, clinics and event teams trust us
                  with their everyday printing and branding.
                </p>
              </div>
              <div className="clients-chips">
                {CLIENT_SECTORS.map((sector) => (
                  <span key={sector} className="client-chip">
                    <Building2 size={14} aria-hidden="true" />
                    {sector}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
