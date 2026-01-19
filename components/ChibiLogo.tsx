'use client'

interface ChibiLogoProps {
  className?: string
  size?: number
}

export default function ChibiLogo({ className = '', size = 40 }: ChibiLogoProps) {
  // Generate unique pattern ID to avoid conflicts if multiple logos are rendered
  const patternId = `grid-${size}`
  
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Grid background (subtle) */}
      <defs>
        <pattern id={patternId} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E5E5E5" strokeWidth="0.5" opacity="0.3"/>
        </pattern>
      </defs>
      <rect width="200" height="200" fill={`url(#${patternId})`} />
      
      {/* Main pink M-shape - two peaks with rounded top corners, flat base with rounded bottom corners */}
      <path
        d="M 50 180 
           Q 50 180 50 175 
           L 50 60 
           Q 50 45 60 40 
           Q 65 38 70 40 
           Q 75 42 77 50 
           L 100 140 
           L 123 50 
           Q 125 42 130 40 
           Q 135 38 140 40 
           Q 150 45 150 60 
           L 150 175 
           Q 150 180 150 180 
           Z"
        fill="#FFB3D9"
        opacity="0.85"
      />
    </svg>
  )
}
