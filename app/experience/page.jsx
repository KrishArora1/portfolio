import Navigation from '@/components/Navigation'
import ExperienceCard from '@/components/ExperienceCard'

export default function Experience() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="container mx-auto px-6 py-16 md:py-24 pt-24 relative">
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
    </div>
  )
}

