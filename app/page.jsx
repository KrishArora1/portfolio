'use client'

import Navigation from '@/components/Navigation'
import TypingRoles from '@/components/TypingRoles'
import EducationCard from '@/components/EducationCard'
import ProjectCard from '@/components/ProjectCard'
import ExperienceCard from '@/components/ExperienceCard'
import Image from 'next/image'
import { useEffect } from 'react'
import profileImage from '@/../public/profile.png'
import { projects } from '@/data/projects'

export default function Home() {
  useEffect(() => {
    // Handle hash navigation on page load
    const hash = window.location.hash
    if (hash) {
      const element = document.getElementById(hash.substring(1))
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 100)
      }
    }
  }, [])

  const skillGroups = [
    {
      title: 'Languages',
      items: ['Python', 'Java', 'C', 'C++', 'JavaScript', 'TypeScript', 'SQL'],
    },
    {
      title: 'AI / ML',
      items: ['TensorFlow', 'PyTorch', 'BERT', 'Gemini 2.5', 'LangChain', 'scikit-learn'],
    },
    {
      title: 'Cloud & Infra',
      items: ['GCP', 'Google Cloud Run', 'Vertex AI', 'AWS', 'AWS S3', 'AWS EC2', 'Firebase', 'Docker', 'CI/CD'],
    },
    {
      title: 'Frameworks & Tools',
      items: ['React', 'Next.js', 'Flask', 'FastAPI', 'Node.js', 'TailwindCSS'],
    },
    {
      title: 'Databases',
      items: ['MySQL', 'PostgreSQL', 'MongoDB'],
    },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Intro Section */}
      <section id="home" className="container mx-auto px-6 py-24 md:py-32 lg:py-40 pt-24 relative min-h-screen flex items-center">
        {/* Tech corner decorations */}
        <div className="absolute top-20 left-10 w-20 h-20 border-t-2 border-l-2 border-accent-primary/30" />
        <div className="absolute top-20 right-10 w-20 h-20 border-t-2 border-r-2 border-accent-primary/30" />
        <div className="absolute bottom-20 left-10 w-20 h-20 border-b-2 border-l-2 border-accent-primary/30" />
        <div className="absolute bottom-20 right-10 w-20 h-20 border-b-2 border-r-2 border-accent-primary/30" />
        
        <div className="max-w-5xl mx-auto text-center relative">
          <div className="flex flex-col items-center gap-8 md:gap-10">
            {/* Profile Picture */}
            <div className="w-40 h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 rounded-full border-[3px] border-accent-primary/40 bg-bg-card backdrop-blur-md flex items-center justify-center shadow-lg glow relative overflow-hidden group transition-transform duration-300 hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/20 via-transparent to-accent-primary/15 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <Image 
                src={profileImage}
                alt="Krish" 
                fill
                className="object-cover rounded-full relative z-10"
              />
              <div className="absolute inset-0 scan-line" />
            </div>
            
            {/* Name and Role */}
            <div className="space-y-4 md:space-y-6">
              <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-glow leading-tight">
                <span className="text-accent-primary dark:text-accent-primary">
                  Hi, I'm Krish.
                </span>
              </h1>
              <div className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-medium text-text-primary dark:text-gray-100 leading-tight">
                <TypingRoles />
              </div>
              
              {/* Resume Button */}
              <div className="flex items-center justify-center">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-accent-primary/30 bg-accent-primary/8 text-accent-primary hover:bg-accent-primary/20 hover:border-accent-primary transition-all duration-300 text-base font-semibold backdrop-blur-sm"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  View Resume
                </a>
              </div>
              
              <div className="flex flex-wrap items-center justify-center gap-4 text-sm md:text-base text-text-secondary dark:text-gray-300">
                <a
                  href="mailto:arora.krish@gmail.com"
                  className="flex items-center gap-2 px-3 py-2 rounded-full border border-accent-primary/30 hover:border-accent-primary/60 hover:text-accent-primary transition-colors"
                >
                  <svg className="w-4 h-4 text-accent-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 6l8 6 8-6M4 6v12h16V6" />
                  </svg>
                  arora.krish@gmail.com
                </a>
                <a
                  href="tel:+16789755709"
                  className="flex items-center gap-2 px-3 py-2 rounded-full border border-accent-primary/30 hover:border-accent-primary/60 hover:text-accent-primary transition-colors"
                >
                  <svg className="w-4 h-4 text-accent-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h2l3 7-1.5 1.5a16 16 0 007 7L14 19l7 3v-2c0-1.1-.9-2-2-2a10 10 0 01-10-10c0-1.1.9-2 2-2h2l-3-3H5c-1.1 0-2 .9-2 2z" />
                  </svg>
                  (678) 975-5709
                </a>
                <a
                  href="https://www.linkedin.com/in/krisharora-csgt/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-2 rounded-full border border-accent-primary/30 hover:border-accent-primary/60 hover:text-accent-primary transition-colors"
                >
                  <svg className="w-4 h-4 text-accent-primary" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M4.98 3.5a2.25 2.25 0 11-.001 4.501A2.25 2.25 0 014.98 3.5zM3.5 9h3v11h-3zm5 0h2.9v1.5h.04c.4-.76 1.38-1.56 2.85-1.56 3.05 0 3.61 2 3.61 4.59V20h-3v-5.2c0-1.24-.02-2.83-1.73-2.83-1.73 0-1.99 1.35-1.99 2.74V20h-3z" />
                  </svg>
                  linkedin.com/in/krisharora-csgt
                </a>
                <a
                  href="https://github.com/KrishArora1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-2 rounded-full border border-accent-primary/30 hover:border-accent-primary/60 hover:text-accent-primary transition-colors"
                >
                  <svg className="w-4 h-4 text-accent-primary" viewBox="0 0 24 24" fill="currentColor">
                    <path fillRule="evenodd" d="M12 .5C5.648.5.5 5.648.5 12a11.5 11.5 0 007.864 10.938c.576.107.785-.244.785-.548 0-.271-.01-.99-.015-1.943-3.197.695-3.872-1.54-3.872-1.54-.524-1.333-1.281-1.689-1.281-1.689-1.047-.716.079-.702.079-.702 1.158.082 1.769 1.19 1.769 1.19 1.03 1.767 2.705 1.257 3.365.961.104-.747.403-1.257.732-1.546-2.553-.29-5.238-1.277-5.238-5.68 0-1.254.448-2.279 1.183-3.08-.119-.29-.513-1.458.112-3.04 0 0 .965-.309 3.163 1.176a10.924 10.924 0 015.758 0c2.197-1.485 3.162-1.176 3.162-1.176.626 1.582.232 2.75.114 3.04.737.801 1.182 1.826 1.182 3.08 0 4.414-2.689 5.387-5.254 5.672.415.358.785 1.066.785 2.148 0 1.552-.014 2.804-.014 3.185 0 .306.207.66.792.547A11.503 11.503 0 0023.5 12C23.5 5.648 18.352.5 12 .5z" clipRule="evenodd" />
                  </svg>
                  github.com/KrishArora1
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="container mx-auto px-6 py-16 md:py-24 relative">
        {/* Tech corner decorations */}
        <div className="absolute top-20 left-10 w-20 h-20 border-t-2 border-l-2 border-accent-primary/30" />
        <div className="absolute top-20 right-10 w-20 h-20 border-t-2 border-r-2 border-accent-primary/30" />
        
        <div className="mb-8 text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-4 text-glow text-accent-primary">
            Education
          </h2>
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-accent-secondary" />
            <div className="w-2 h-2 bg-accent-secondary rounded-full animate-pulse" />
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-accent-secondary" />
          </div>
        </div>
        <div className="max-w-7xl mx-auto space-y-6">
          <EducationCard
            school="Georgia Institute of Technology"
            degree="Bachelor of Science in Computer Science"
            location="Atlanta, GA"
            graduation="Expected Graduation: May 2027"
            gpa="GPA: 4.0/4.0"
            concentrations={['Artificial Intelligence', 'Information Internetworks']}
            minor="Minor: Mathematics"
            coursework={[
              'Data Structures and Algorithms',
              'Object-Oriented Programming',
              'Design and Analysis of Algorithms',
              'Computer Organization and Programming',
              'Systems and Networks',
              'Statistics and Applications',
              'Database Systems',
            ]}
            logo="/logos/gt.png"
          />
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="container mx-auto px-6 py-16 md:py-24 relative">
        {/* Tech corner decorations */}
        <div className="absolute top-20 left-10 w-20 h-20 border-t-2 border-l-2 border-accent-primary/30" />
        <div className="absolute top-20 right-10 w-20 h-20 border-t-2 border-r-2 border-accent-primary/30" />
        
        <div className="mb-8 text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-4 text-glow text-accent-primary">
            Experience
          </h2>
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-accent-secondary" />
            <div className="w-2 h-2 bg-accent-secondary rounded-full animate-pulse" />
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-accent-secondary" />
          </div>
        </div>
        <div className="max-w-7xl mx-auto space-y-6">
          <ExperienceCard
            company="Fiserv"
            role="Software Engineer Intern"
            dates="Jun. 2025 – Aug. 2025"
            location="Alpharetta, GA"
            bullets={[
              "Developed a portal in React, TypeScript, and Java to reduce SMB client onboarding time by 99% via end-to-end automation",
              "Eliminated 15+ critical security risks by refactoring platform architecture and deploying ML-based vulnerability scanning",
              "Migrated deployment from on-premises to Azure using Docker and CI/CD pipelines, improving scalability and reducing costs"
            ]}
            logo="/logos/fiserv.png"
          />
          <ExperienceCard
            company="Cognizant"
            role="Generative AI Intern"
            dates="May. 2025 – Jul. 2025"
            location="Atlanta, GA"
            bullets={[
              "Developed 3 GenAI solutions (chatbot, content generator, code assistant) using TensorFlow, PyTorch, and OpenAI APIs",
              "Improved text generation accuracy by 36% through fine-tuning BERT/GPT models using scheduled learning rate decay",
              "Conducted bias analysis on GAN image models, implementing fairness metrics that reduced demographic bias by 28%"
            ]}
            logo="/logos/cognizant.png"
          />
          <ExperienceCard
            company="Center for Simulational Physics"
            role="Machine Learning Researcher"
            dates="May 2023 – Dec. 2024"
            location="Athens, GA"
            bullets={[
              "Designed an artificial neural network to model XOR logic and explore convergence dynamics with custom backpropagation",
              "Simulated optimization patterns to identify convergence barriers in a 9-dimensional loss landscape, guiding network design",
              "Published findings in the Journal of Physics A: Mathematical and Theoretical with a 2.0 Impact Factor and 4.1 CiteScore"
            ]}
            logo="/logos/center.png"
            cta={{
              label: 'Read Publication (PDF)',
              href: 'https://iopscience.iop.org/article/10.1088/1751-8121/ad9dc6'
            }}
          />
          <ExperienceCard
            company="College of Computing - Georgia Institute of Technology"
            role="Undergraduate Teaching Assistant"
            dates="May. 2025 – Present"
            location="Atlanta, GA"
            bullets={[
              "Supported 800+ students per semester by teaching Python fundamentals such as data structures, control flow, and functions",
              "Conducted weekly office hours and recitation sessions to assist 50+ students with coding challenges and concept clarification",
              "Tracked student progress and provided personalized feedback, contributing to a 12% improvement in average exam scores"
            ]}
            logo="/logos/gt.png"
          />
          <ExperienceCard
            company="NextGen Coding Corporation - 501(c)(3) Nonprofit Organization"
            role="Founder"
            dates="Feb. 2023 – Present"
            location="Atlanta, GA"
            bullets={[
              "Led 20+ tech workshops and coding camps, empowering 750+ disadvantaged Atlanta students to improve digital literacy",
              "Partnered with Inspiredu and CGI, enabling 500+ students to gain hands-on experience with new and emerging technologies"
            ]}
            logo="/logos/nextgen.png"
          />
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="container mx-auto px-6 py-16 md:py-24 relative">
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

      {/* Skills Section */}
      <section id="skills" className="container mx-auto px-6 py-16 md:py-24 relative">
        {/* Tech corner decorations */}
        <div className="absolute top-20 left-10 w-20 h-20 border-t-2 border-l-2 border-accent-primary/30" />
        <div className="absolute top-20 right-10 w-20 h-20 border-t-2 border-r-2 border-accent-primary/30" />
        <div className="absolute bottom-20 left-10 w-20 h-20 border-b-2 border-l-2 border-accent-primary/30" />
        <div className="absolute bottom-20 right-10 w-20 h-20 border-b-2 border-r-2 border-accent-primary/30" />
        
        <div className="mb-8 text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-4 text-glow text-accent-primary">
            Technical Skills
          </h2>
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-accent-secondary" />
            <div className="w-2 h-2 bg-accent-secondary rounded-full animate-pulse" />
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-accent-secondary" />
          </div>
        </div>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="p-6 rounded-2xl border border-accent-primary/30 dark:border-gray-700/30 bg-bg-card/95 dark:bg-gray-800/95 backdrop-blur-md card-shadow"
            >
              <h3 className="text-2xl font-semibold text-accent-primary mb-4">{group.title}</h3>
              <div className="flex flex-wrap gap-3">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-full bg-accent-primary/10 text-accent-primary text-sm font-medium border border-accent-primary/30"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-bg-primary/90 dark:bg-gray-900/90 border-t border-accent-primary/20 dark:border-gray-700/30">
        <div className="container mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm md:text-base text-text-secondary dark:text-gray-400">
          <p>© {new Date().getFullYear()} Krish Arora. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="mailto:arora.krish@gmail.com" className="hover:text-accent-primary transition-colors">
              arora.krish@gmail.com
            </a>
            <span className="hidden md:block text-text-secondary/50">|</span>
            <a href="tel:+16789755709" className="hover:text-accent-primary transition-colors">
              (678) 975-5709
            </a>
            <span className="hidden md:block text-text-secondary/50">|</span>
            <a
              href="https://www.linkedin.com/in/krisharora-csgt/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent-primary transition-colors"
            >
              LinkedIn
            </a>
            <span className="hidden md:block text-text-secondary/50">|</span>
            <a
              href="https://github.com/KrishArora1"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent-primary transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

