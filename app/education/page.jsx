import Navigation from '@/components/Navigation'
import EducationCard from '@/components/EducationCard'

export default function Education() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <section className="container mx-auto px-6 py-16 md:py-24 pt-24 relative">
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
        <div className="max-w-6xl mx-auto space-y-6">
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
    </div>
  )
}

