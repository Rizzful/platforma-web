interface StuLogoProps {
  width?: number
  height?: number
}

export default function StuLogo({ width = 96, height = 28 }: StuLogoProps) {
  return (
    <svg width={width} height={height} viewBox="0 0 130 36" aria-label="STU">
      <g fill="#fff">
        <circle cx="4" cy="6" r="2" />
        <circle cx="14" cy="6" r="2" />
        <circle cx="24" cy="6" r="2" />
        <circle cx="4" cy="18" r="2" />
        <circle cx="14" cy="18" r="2" />
        <circle cx="24" cy="18" r="2" />
        <circle cx="4" cy="30" r="2" />
        <circle cx="14" cy="30" r="2" />
        <circle cx="24" cy="30" r="2" />
        <circle cx="36" cy="6" r="2" />
        <circle cx="36" cy="18" r="2" />
        <circle cx="36" cy="30" r="2" />
      </g>
      <text x="50" y="27" fontFamily="Manrope, sans-serif" fontWeight="800" fontSize="26" letterSpacing="1" fill="#fff">
        STU
      </text>
    </svg>
  )
}
