
import { BUSINESS } from '../data/siteData';
import fullLogo from '../assets/harichandra-logo.png';
import symbolLogo from '../assets/harichandra-symbol.png';

export function BrandMark({ size = 40 }) {
  return (
    <span
      className="brand-mark"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <img
        src={symbolLogo}
        alt=""
        width={size}
        height={size}
      />
    </span>
  );
}

export function BrandWordmark({ variant = 'light', size = 40 }) {
  return (
    <span className={`brand-lockup brand-${variant}`}>
      <img
        className="brand-full-logo"
        src={fullLogo}
        alt={BUSINESS.name}
        style={{ height: size * 1.8, width: 'auto' }}
      />
    </span>
  );
}
