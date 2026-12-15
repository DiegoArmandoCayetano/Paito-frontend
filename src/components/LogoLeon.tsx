interface LogoLeonProps {
  size?: number;
}

export const LogoLeon = ({ size = 38 }: LogoLeonProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Logo León Paíto Eventos"
    >
      <polygon
        points="32,4 50,12 58,30 50,50 32,60 14,50 6,30 14,12"
        fill="#7B84CC"
      />
      <polygon
        points="32,10 46,16 52,30 46,45 32,53 18,45 12,30 18,16"
        fill="#B39DFF"
      />
      <polygon
        points="22,22 42,22 45,35 32,46 19,35"
        fill="#EDE8FF"
      />
      <polygon points="18,18 24,22 19,26" fill="#545A86" />
      <polygon points="46,18 40,22 45,26" fill="#545A86" />
      <circle cx="26" cy="30" r="2.2" fill="#545A86" />
      <circle cx="38" cy="30" r="2.2" fill="#545A86" />
      <polygon points="29,36 35,36 32,40" fill="#545A86" />
      <line x1="32" y1="40" x2="32" y2="43" stroke="#545A86" strokeWidth="2" />
    </svg>
  );
};
