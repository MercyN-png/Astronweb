import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import FloatingCTAs from '../components/layout/FloatingCTAs';
import AnimatedCard from '../components/ui/AnimatedCard';
import LogoCarousel from '../components/ui/LogoCarousel';

const About = () => {
  const teamMembers = [
    {
      name: 'Alex Johnson',
      role: 'CEO & Founder',
      description: '20+ years in IT solutions and business transformation',
      expertise: ['Strategic Planning', 'Business Development', 'IT Infrastructure'],
      image: null
    },
    {
      name: 'Sarah Chen',
      role: 'CTO',
      description: 'Expert in enterprise software architecture and cloud solutions',
      expertise: ['Cloud Computing', 'Software Architecture', 'Security'],
      image: null
    },
    {
      name: 'Mike Rodriguez',
      role: 'Head of Hardware Solutions',
      description: 'Specialized in hardware infrastructure and network solutions',
      expertise: ['Network Infrastructure', 'Hardware Deployment', 'System Integration'],
      image: null
    },
    {
      name: 'Emily Watson',
      role: 'ERP Solutions Director',
      description: 'Leading ERP implementations across multiple industries',
      expertise: ['ERP Systems', 'Process Optimization', 'Business Analytics'],
      image: null
    }
  ];

  const milestones = [
    {
      year: '2015',
      title: 'Company Founded',
      description: 'Started with a vision to revolutionize business technology solutions'
    },
    {
      year: '2017',
      title: 'First Major ERP Implementation',
      description: 'Successfully deployed ERP for manufacturing client with 500+ employees'
    },
    {
      year: '2019',
      title: 'Expanded to Hardware Solutions',
      description: 'Launched comprehensive hardware and infrastructure services'
    },
    {
      year: '2021',
      title: 'Reached 100+ Clients',
      description: 'Milestone of serving over 100 businesses across various industries'
    },
    {
      year: '2023',
      title: 'Industry Recognition',
      description: 'Awarded "Top IT Solutions Provider" by Tech Business Magazine'
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-200">
      <Navbar />
      
      {/* Header Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary-900 to-primary-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              About ASTRON Computers
            </h1>
            <p className="text-xl md:text-2xl text-primary-100 max-w-3xl mx-auto">
              Transforming businesses through innovative technology solutions since 2015
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Our Mission & Vision
              </h2>
              <div className="space-y-6">
                <AnimatedCard className="p-6 border-l-4 border-primary-500">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    Our Mission
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    To empower businesses with cutting-edge technology solutions that drive growth, 
                    enhance efficiency, and transform operations through innovative hardware, software, 
                    and ERP systems tailored to each client's unique needs.
                  </p>
                </AnimatedCard>
                
                <AnimatedCard className="p-6 border-l-4 border-accent-500">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    Our Vision
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    To be the leading technology partner for businesses seeking digital transformation, 
                    recognized for our expertise, innovation, and commitment to delivering exceptional 
                    value through comprehensive IT solutions.
                  </p>
                </AnimatedCard>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <AnimatedCard className="p-6 text-center">
                <div className="text-3xl font-bold text-primary-500 mb-2">500+</div>
                <div className="text-gray-600 dark:text-gray-400">Clients Served</div>
              </AnimatedCard>
              
              <AnimatedCard className="p-6 text-center">
                <div className="text-3xl font-bold text-accent-500 mb-2">8+</div>
                <div className="text-gray-600 dark:text-gray-400">Years Experience</div>
              </AnimatedCard>
              
              <AnimatedCard className="p-6 text-center">
                <div className="text-3xl font-bold text-primary-500 mb-2">24/7</div>
                <div className="text-gray-600 dark:text-gray-400">Support</div>
              </AnimatedCard>
              
              <AnimatedCard className="p-6 text-center">
                <div className="text-3xl font-bold text-accent-500 mb-2">99%</div>
                <div className="text-gray-600 dark:text-gray-400">Client Satisfaction</div>
              </AnimatedCard>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Meet Our Leadership Team
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Experienced professionals dedicated to driving your business success through technology innovation
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <AnimatedCard 
                key={member.name}
                animation="slide-up"
                delay={index * 100}
                className="text-center p-6 group hover:shadow-xl transition-all duration-300"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {member.name}
                </h3>
                <p className="text-primary-500 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  {member.description}
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {member.expertise.map(skill => (
                    <span 
                      key={skill}
                      className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded text-xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Milestones in our commitment to technological excellence and client success
            </p>
          </div>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-1 bg-primary-200 dark:bg-primary-800 h-full"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div 
                  key={milestone.year}
                  className={`flex flex-col md:flex-row items-start ${
                    index % 2 === 0 ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Content */}
                  <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'} mb-6 md:mb-0`}>
                    <AnimatedCard 
                      animation="slide-up"
                      delay={index * 150}
                      className="p-6"
                    >
                      <div className="flex items-center mb-4">
                        <div className="w-4 h-4 bg-primary-500 rounded-full mr-4"></div>
                        <div>
                          <span className="text-primary-500 font-bold text-lg">
                            {milestone.year}
                          </span>
                          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                            {milestone.title}
                          </h3>
                        </div>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400">
                        {milestone.description}
                      </p>
                    </AnimatedCard>
                  </div>

                  {/* Year Indicator */}
                  <div className="md:w-1/2 flex justify-start md:justify-center relative">
                    <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center text-white font-bold text-lg relative z-10 shadow-lg">
                      {milestone.year}
                    </div>
                  </div>

                  {/* Spacer for even items */}
                  <div className="md:w-1/2 hidden md:block"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-gray-600 dark:text-gray-400 text-lg font-medium mb-4">
              Trusted by industry leaders
            </p>
          </div>
          <LogoCarousel />
        </div>
      </section>

      <FloatingCTAs />
      <Footer />
    </div>
  );
};

export default About;