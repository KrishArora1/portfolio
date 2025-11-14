export default function EducationCard({
  school,
  degree,
  location,
  graduation,
  gpa,
  concentrations,
  minor,
  coursework,
  logo,
}) {
  return (
    <div className="group relative p-8 md:p-10 rounded-2xl border border-accent-primary/30 dark:border-gray-700/30 bg-bg-card/95 dark:bg-gray-800/95 backdrop-blur-md hover:border-accent-primary/50 dark:hover:border-accent-primary/50 card-shadow card-shadow-hover transition-all duration-300 overflow-hidden tech-border">
      {/* Tech corner indicators with subtle red */}
      <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-accent-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-accent-secondary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-accent-secondary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-accent-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Subtle gradient accent with subtle red hint */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-primary via-accent-secondary/50 to-accent-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Scan line effect */}
      <div className="absolute inset-0 scan-line opacity-0 group-hover:opacity-100" />
      
      <div className="flex gap-4 md:gap-6">
        {/* Logo on the left side */}
        {logo && (
          <div className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden border-2 border-accent-primary/20 group-hover:border-accent-primary/40 transition-colors shadow-sm">
            <img 
              src={logo} 
              alt={`${school} logo`}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        
        {/* Content on the right */}
        <div className="flex-1 space-y-4 min-w-0 overflow-hidden">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-lg md:text-xl font-bold text-accent-primary dark:text-accent-primary transition-colors">
              {school}
            </h3>
            {location && (
              <p className="text-lg md:text-xl text-text-secondary dark:text-gray-400 font-medium text-right flex-shrink-0">
                {location}
              </p>
            )}
          </div>

          <div className="flex items-start justify-between gap-4">
            <p className="text-lg md:text-xl text-accent-primary dark:text-accent-primary font-semibold">
              {degree}
            </p>
            {graduation && (
              <p className="text-lg md:text-xl text-text-secondary dark:text-gray-400 font-medium text-right flex-shrink-0">
                {graduation}
              </p>
            )}
          </div>

          <ul className="space-y-2 mt-4">
            {gpa && (
              <li className="flex items-start gap-3 text-text-primary dark:text-gray-200">
                <span className="text-accent-primary mt-1 text-xl font-bold">▹</span>
                <span className="leading-relaxed text-base md:text-lg break-words">{gpa}</span>
              </li>
            )}
            {concentrations && (
              <li className="flex items-start gap-3 text-text-primary dark:text-gray-200">
                <span className="text-accent-primary mt-1 text-xl font-bold">▹</span>
                <span className="leading-relaxed text-base md:text-lg break-words">
                  {Array.isArray(concentrations)
                    ? `Concentrations: ${concentrations.join(', ')}`
                    : concentrations}
                </span>
              </li>
            )}
            {minor && (
              <li className="flex items-start gap-3 text-text-primary dark:text-gray-200">
                <span className="text-accent-primary mt-1 text-xl font-bold">▹</span>
                <span className="leading-relaxed text-base md:text-lg break-words">
                  {Array.isArray(minor) ? `Minor: ${minor.join(', ')}` : minor}
                </span>
              </li>
            )}
            {coursework && coursework.length > 0 && (
              <li className="flex items-start gap-3 text-text-primary dark:text-gray-200">
                <span className="text-accent-primary mt-1 text-xl font-bold">▹</span>
                <span className="leading-relaxed text-base md:text-lg break-words">
                  {`Relevant Coursework: ${coursework.join(', ')}`}
                </span>
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  )
}

