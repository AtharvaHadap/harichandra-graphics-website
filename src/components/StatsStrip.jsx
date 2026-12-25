import { StaggerGrid, StaggerItem } from './Reveal';
import { STATS } from '../data/siteData';

export function StatsStrip() {
  return (
    <section className="stats-strip" aria-label="Business highlights">
      <div className="container">
        <StaggerGrid className="stats-grid" stagger={0.07}>
          {STATS.map((stat, idx) => (
            <StaggerItem key={stat.label} className={`stat-card stat-${stat.accent}`}>
              <span className="stat-index">0{idx + 1}</span>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
