export default function SkillTag({ skill }) {
  return (
    <div className="group relative">
      <span className="inline-block px-4 py-2 rounded-lg border border-neonblue/30 bg-deepblue-50/50 text-neonblue-light font-medium hover:border-neonblue/60 hover:bg-neonblue/10 transition-all duration-300 cursor-default glow-hover">
        {skill}
      </span>
    </div>
  )
}

