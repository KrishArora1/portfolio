'use client'

export default function AnimatedBG() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Subtle tech grid pattern - very light */}
      <div 
        className="absolute inset-0 opacity-[0.015] dark:opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(66, 133, 244, 0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(66, 133, 244, 0.15) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }}
      />
      
      {/* Animated gradient orbs - lighter blue only */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-accent-primary opacity-[0.12] dark:opacity-[0.15] rounded-full blur-3xl animate-blob" />
      <div className="absolute bottom-0 right-1/4 w-[700px] h-[700px] bg-accent-glow opacity-[0.1] dark:opacity-[0.12] rounded-full blur-3xl animate-blob-delayed" />
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-accent-glow opacity-[0.08] dark:opacity-[0.1] rounded-full blur-3xl animate-float" />
      
      {/* Floating tech particles - lighter blue only */}
      <div className="absolute top-20 left-10 w-3 h-3 bg-accent-primary rounded-full opacity-40 dark:opacity-50 animate-float shadow-lg" />
      <div className="absolute top-40 right-20 w-2.5 h-2.5 bg-accent-primary rounded-full opacity-35 dark:opacity-45 animate-float-delayed shadow-lg" />
      <div className="absolute bottom-32 left-1/3 w-3 h-3 bg-accent-glow rounded-full opacity-30 dark:opacity-40 animate-float shadow-lg" />
      <div className="absolute bottom-60 right-1/4 w-2.5 h-2.5 bg-accent-primary rounded-full opacity-40 dark:opacity-50 animate-float-delayed shadow-lg" />
      <div className="absolute top-1/2 right-1/3 w-2 h-2 bg-accent-primary rounded-full opacity-30 dark:opacity-40 animate-float shadow-lg" />
      <div className="absolute top-1/3 left-1/2 w-2 h-2 bg-accent-glow rounded-full opacity-25 dark:opacity-35 animate-float shadow-lg" />
      
      {/* Geometric shapes - lighter blue only */}
      <div className="absolute top-1/4 right-1/5 w-40 h-40 border-2 border-accent-primary/10 dark:border-accent-primary/15 rotate-45 animate-float" />
      <div className="absolute bottom-1/4 left-1/6 w-32 h-32 border-2 border-accent-primary/10 dark:border-accent-primary/15 rotate-12 animate-float-delayed" />
      <div className="absolute top-2/3 right-1/6 w-28 h-28 border-2 border-accent-glow/8 dark:border-accent-glow/12 -rotate-12 animate-float" />
    </div>
  )
}

