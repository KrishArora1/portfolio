'use client'

export default function ExperienceCard({ company, role, dates, location, bullets, logo, cta }) {
  return (
    <div className="group relative p-8 md:p-10 rounded-2xl border border-accent-primary/30 dark:border-gray-700/30 bg-bg-card/95 dark:bg-gray-800/95 backdrop-blur-md hover:border-accent-primary/50 dark:hover:border-accent-primary/50 card-shadow card-shadow-hover transition-all duration-300 overflow-hidden tech-border">
      {/* Tech corner indicators with subtle red */}
      <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-accent-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-accent-secondary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-accent-secondary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-accent-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      
      {/* Subtle gradient accent with subtle red hint */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-primary via-accent-secondary/50 to-accent-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      
      {/* Scan line effect */}
      <div className="absolute inset-0 scan-line opacity-0 group-hover:opacity-100 pointer-events-none" />
      
      <div className="flex gap-4 md:gap-6 relative z-10">
        {/* Logo on the left side */}
        {logo && (
          <div className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden border-2 border-accent-primary/20 group-hover:border-accent-primary/40 transition-colors shadow-sm">
            <img 
              src={logo} 
              alt={`${company} logo`}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        
        {/* Content on the right */}
        <div className="flex-1 space-y-4 min-w-0 overflow-hidden">
          {/* Top row: Company name and location */}
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-lg md:text-xl font-bold text-accent-primary dark:text-accent-primary transition-colors">
              {company}
            </h3>
            {location && (
              <p className="text-lg md:text-xl text-text-secondary dark:text-gray-400 font-medium text-right flex-shrink-0">
                {location}
              </p>
            )}
          </div>
          
          {/* Second row: Role and dates */}
          <div className="flex items-start justify-between gap-4">
            <p className="text-lg md:text-xl text-accent-primary dark:text-accent-primary font-semibold">
              {role}
            </p>
            <p className="text-lg md:text-xl text-text-secondary dark:text-gray-400 font-medium text-right flex-shrink-0">
              {dates}
            </p>
          </div>
          {bullets && bullets.length > 0 && (
            <ul className="space-y-3 mt-4">
              {bullets.map((bullet, index) => (
                <li key={index} className="flex items-start gap-3 text-text-primary dark:text-gray-200">
                  <span className="text-accent-primary mt-1 text-xl font-bold flex-shrink-0">▹</span>
                  <span className="leading-relaxed text-base md:text-lg">{bullet}</span>
                </li>
              ))}
            </ul>
          )}
          {cta && cta.href && (
            <div className="pt-4 relative z-20">
              <a
                href={cta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent-secondary/40 bg-accent-secondary/5 text-sm font-semibold text-accent-secondary hover:bg-accent-secondary/10 hover:border-accent-secondary/60 transition-colors duration-300 cursor-pointer relative z-20"
                onClick={(e) => {
                  e.stopPropagation();
                  window.open(cta.href, '_blank', 'noopener,noreferrer');
                }}
              >
                <span>{cta.label ?? 'Learn More'}</span>
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 17 17 7M7 7h10v10" />
                </svg>
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

