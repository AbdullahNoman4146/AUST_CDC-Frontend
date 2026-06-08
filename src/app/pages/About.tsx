import { motion } from 'motion/react';
import { Target, Eye, Users, TrendingUp, Lightbulb, Heart, Award, Zap } from 'lucide-react';
import { Card } from '../components/ui/card';
import teamImage from 'figma:asset/a2b4677e7ad705a733c75294674a032fd05bfe57.png';

export function About() {
  const objectives = [
    'Provide career counseling and mentorship to AUST students',
    'Organize workshops, seminars, and training sessions on professional skills',
    'Facilitate networking opportunities with industry professionals and alumni',
    'Offer resources and tools for resume building, interview preparation, and job searching',
    'Host career fairs and recruitment events with top companies',
    'Create a supportive community for career development and professional growth',
  ];

  const values = [
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Embracing new ideas and creative approaches to career development',
    },
    {
      icon: Heart,
      title: 'Excellence',
      description: 'Striving for the highest standards in everything we do',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Working together to achieve common goals and support each other',
    },
    {
      icon: Zap,
      title: 'Impact',
      description: 'Making a meaningful difference in students\' career journeys',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl lg:text-6xl mb-6 text-[#252460]">About <span className="text-[#252460]">AUST CDC</span></h1>
            <p className="text-xl text-[#252460]">
              The premier student organization dedicated to empowering AUST students with the skills,
              knowledge, and connections they need to succeed in their careers.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Card className="p-8 h-full glass-card border-2 border-[#252460]/30 hover:border-[#252460] transition-all duration-300">
                <div className="w-16 h-16 bg-[#252460] rounded-2xl flex items-center justify-center mb-6">
                  <Target className="text-white" size={32} />
                </div>
                <h2 className="text-3xl mb-4 text-[#252460]">Our Mission</h2>
                <p className="text-[#252460]/80 text-lg">
                  To empower AUST students with the knowledge, skills, and connections needed to excel in their chosen careers. We strive to bridge the gap between academic learning and professional success through comprehensive career development programs, mentorship, and industry engagement.
                </p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Card className="p-8 h-full glass-card border-2 border-[#252460]/30 hover:border-[#252460] transition-all duration-300">
                <div className="w-16 h-16 bg-[#252460] rounded-2xl flex items-center justify-center mb-6">
                  <Eye className="text-white" size={32} />
                </div>
                <h2 className="text-3xl mb-4 text-[#252460]">Our Vision</h2>
                <p className="text-[#252460]/80 text-lg">
                  To be the leading career development club in Bangladesh, recognized for our commitment to student success and our innovative approach to career preparation. We envision a future where every AUST student is equipped with the tools and confidence to pursue their dream career.
                </p>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-card p-8 lg:p-12 rounded-2xl border border-[#252460]/30"
          >
            <h2 className="text-4xl mb-6 text-[#252460] text-center">Our <span className="text-[#252460]">Story</span></h2>
            <p className="text-[#252460]/80 text-lg mb-4">
              Founded in 2015, the AUST Career Development Club emerged from a simple observation: students needed more support in navigating their career paths. What started as a small group of passionate students has grown into one of the most active and impactful clubs on campus.
            </p>
            <p className="text-[#252460]/80 text-lg">
              Over the years, we've helped thousands of students land their dream jobs, provided countless hours of mentorship, and built a thriving community of professionals who continue to support each other long after graduation. Our commitment to excellence and innovation has made us a trusted partner for both students and industry leaders.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Objectives */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl lg:text-5xl mb-12 text-center text-[#252460]">Our <span className="text-[#252460]">Objectives</span></h2>
            <div className="space-y-4">
              {objectives.map((objective, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start space-x-4 glass-card p-6 rounded-xl hover:border-[#252460]/50 border border-[#252460]/20 transition-all duration-300"
                >
                  <div className="w-8 h-8 bg-[#252460] text-white rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span>{index + 1}</span>
                  </div>
                  <p className="text-[#252460]/80 text-lg flex-1">{objective}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl lg:text-5xl mb-4 text-center text-[#252460]">Core <span className="text-[#252460]">Values</span></h2>
            <p className="text-xl text-[#252460]/80 text-center max-w-2xl mx-auto mb-12">
              The principles that guide everything we do
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <Card className="p-6 text-center h-full glass-card border border-[#252460]/20 hover:border-[#252460]/50 transition-all duration-300 group">
                    <div className="w-16 h-16 bg-[#252460] rounded-2xl flex items-center justify-center mx-auto mb-4 transition-all duration-300">
                      <Icon className="text-white" size={32} />
                    </div>
                    <h3 className="text-xl mb-3 text-[#252460]">{value.title}</h3>
                    <p className="text-[#252460]/80">{value.description}</p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl lg:text-5xl mb-4 text-[#252460]">Our <span className="text-[#252460]">Impact</span></h2>
              <p className="text-xl text-[#252460]/80 max-w-2xl mx-auto">
                Making a real difference in students' career journeys
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-center glass-card p-8 rounded-2xl border border-[#252460]/30 hover:border-[#252460] transition-all duration-300"
              >
                <TrendingUp className="mx-auto mb-4 text-[#252460]" size={48} />
                <div className="text-5xl mb-2 text-[#252460]">2500+</div>
                <p className="text-[#252460]/80">Students Guided</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-center glass-card p-8 rounded-2xl border border-[#252460]/30 hover:border-[#252460] transition-all duration-300"
              >
                <Users className="mx-auto mb-4 text-[#252460]" size={48} />
                <div className="text-5xl mb-2 text-[#252460]">150+</div>
                <p className="text-[#252460]/80">Workshops Conducted</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-center glass-card p-8 rounded-2xl border border-[#252460]/30 hover:border-[#252460] transition-all duration-300"
              >
                <Award className="mx-auto mb-4 text-[#252460]" size={48} />
                <div className="text-5xl mb-2 text-[#252460]">1000+</div>
                <p className="text-[#252460]/80">Successful Placements</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team Philosophy Section - New */}
      <section className="py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            {/* Text Content */}
            <div className="order-2 lg:order-1">
              <h2 className="text-4xl lg:text-5xl mb-6 text-[#252460]">
                A Team <span className="text-[#252460]">United in Impact</span>
              </h2>
              <div className="space-y-4 text-[#252460]/80 text-lg leading-relaxed">
                <p>
                  A team driven by <strong className="text-[#252460]">purpose</strong>, connected by <strong className="text-[#252460]">collaboration</strong> and united in <strong className="text-[#252460]">impact</strong>. Through coordination and mutual trust, ideas are shaped into real outcomes.
                </p>
                <p>
                  Together, we create opportunities, empower futures and move forward with vision. At <strong className="text-[#252460]">AUSTCDC</strong>, challenges are anticipated, clarity guides adaptation and progress gains strength with every step.
                </p>
              </div>
            </div>

            {/* Team Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="order-1 lg:order-2 relative"
            >
              <div className="relative rounded-2xl overflow-hidden border-2 border-[#252460]/30 hover:border-[#252460]/60 transition-all duration-300">
                <img
                  src={teamImage}
                  alt="AUST CDC Team - Empowering Dreams & Fostering Growth"
                  className="w-full h-auto"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              </div>
              {/* Decorative Glow */}
              <div className="absolute -inset-4 bg-[#252460]/20 rounded-2xl blur-2xl -z-10" />
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}