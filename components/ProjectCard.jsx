export default function ProjectCard({
  title,
  meta,
  description,
  highlights = [],
  techStack = [],
  githubUrl,
  demoUrl,
  videoUrl,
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
      
      <h3 className="text-2xl md:text-3xl font-bold text-accent-primary dark:text-accent-primary mb-4 transition-colors relative z-10">
        {title}
      </h3>
      
      {videoUrl && (
        <div className="mb-5 rounded-xl overflow-hidden border-2 border-accent-primary/20 dark:border-gray-700/20 group-hover:border-accent-primary/40 aspect-video relative z-10 shadow-lg">
          {videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be') ? (
            <iframe
              className="w-full h-full"
              src={videoUrl.includes('youtube.com/watch') 
                ? `https://www.youtube.com/embed/${videoUrl.split('v=')[1]?.split('&')[0]}`
                : videoUrl.includes('youtu.be')
                ? `https://www.youtube.com/embed/${videoUrl.split('/').pop()}`
                : videoUrl}
              title={`${title} Demo Video`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-bg-secondary to-bg-primary dark:from-gray-800 dark:to-gray-900 backdrop-blur-sm text-text-secondary dark:text-gray-400">
              <p className="text-base font-medium">Video placeholder - Add your demo video here</p>
            </div>
          )}
        </div>
      )}
      
      {description && (
        <p className="text-text-primary dark:text-gray-200 leading-relaxed mb-4 text-base md:text-lg relative z-10">
          {description}
        </p>
      )}

      {highlights && highlights.length > 0 && (
        <ul className="space-y-2 mb-5 relative z-10">
          {highlights.map((item, index) => (
            <li key={index} className="flex items-start gap-3 text-text-primary dark:text-gray-200">
              <span className="text-accent-primary mt-1 text-xl font-bold">▹</span>
              <span className="leading-relaxed text-base md:text-lg">{item}</span>
            </li>
          ))}
        </ul>
      )}

      {techStack && techStack.length > 0 && (
        <div className="flex flex-wrap gap-3 mb-5 relative z-10">
          {techStack.map((tech, index) => (
            <span
              key={index}
              className="px-4 py-2 text-sm font-semibold rounded-full border border-accent-primary/30 bg-accent-primary/8 text-accent-primary hover:bg-accent-primary/15 hover:border-accent-primary/50 transition-all duration-200 backdrop-blur-sm"
            >
              {tech}
            </span>
          ))}
        </div>
      )}
      
      <div className="flex gap-4 mt-6 relative z-10">
        {githubUrl && (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl border-2 border-accent-primary/30 bg-accent-primary/8 text-accent-primary hover:bg-accent-primary/20 hover:text-accent-primary hover:border-accent-primary transition-all duration-300 text-base font-semibold backdrop-blur-sm glow-hover"
          >
            GitHub
          </a>
        )}
        {demoUrl && (
          <a
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl border-2 border-accent-secondary/30 bg-accent-secondary/8 text-accent-secondary hover:bg-accent-secondary/20 hover:text-accent-secondary hover:border-accent-secondary transition-all duration-300 text-base font-semibold backdrop-blur-sm glow-red-hover"
          >
            Live Demo
          </a>
        )}
      </div>
    </div>
  )
}

