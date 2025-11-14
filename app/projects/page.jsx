import Navigation from '@/components/Navigation'
import ProjectCard from '@/components/ProjectCard'
import { projects } from '@/data/projects'

export default function Projects() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="container mx-auto px-6 py-16 md:py-24 pt-24 pb-16 relative">
        {/* Tech corner decorations */}
        <div className="absolute top-20 left-10 w-20 h-20 border-t-2 border-l-2 border-accent-primary/30" />
        <div className="absolute top-20 right-10 w-20 h-20 border-t-2 border-r-2 border-accent-primary/30" />
        <div className="absolute bottom-20 left-10 w-20 h-20 border-b-2 border-l-2 border-accent-primary/30" />
        <div className="absolute bottom-20 right-10 w-20 h-20 border-b-2 border-r-2 border-accent-primary/30" />
        
        <div className="mb-12 text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-4 text-glow text-accent-primary">
            Projects
          </h2>
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-accent-secondary" />
            <div className="w-2 h-2 bg-accent-secondary rounded-full animate-pulse" />
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-accent-secondary" />
          </div>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </section>
    </div>
  )
}

