import { Link } from 'react-router-dom';

const WaveUnderline = ({ color = 'currentColor' }) => (
  <svg
    className="wave-svg"
    viewBox="0 0 160 8"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      className="wave-path"
      d="M0 4 Q 4 0, 8 4 T 16 4 T 24 4 T 32 4 T 40 4 T 48 4 T 56 4 T 64 4 T 72 4 T 80 4 T 88 4 T 96 4 T 104 4 T 112 4 T 120 4 T 128 4 T 136 4 T 144 4 T 152 4 T 160 4 T 168 4 T 176 4"
      fill="none"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

const WavyLink = ({
  to,
  href,
  download,
  external,
  children,
  className = '',
  waveColor = 'currentColor',
}) => {
  if (to) {
    return (
      <Link to={to} className={`wavy-link ${className}`}>
        <span>{children}</span>
        <WaveUnderline color={waveColor} />
      </Link>
    );
  }

  return (
    <a
      href={href}
      download={download}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={`wavy-link ${className}`}
    >
      <span>{children}</span>
      <WaveUnderline color={waveColor} />
    </a>
  );
};

export default WavyLink;
