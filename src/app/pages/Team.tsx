import { motion } from 'motion/react';
import { Linkedin, Mail, Users2, Award, Target, Zap } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import presidentImage from 'figma:asset/b96255a46a67bb0b3635039f2db3555f9a07715d.png';
import generalSecretaryImage from 'figma:asset/aadfcde0ea301240fca85f05c3d28e6920c036ae.png';
import vicePresidentImage from 'figma:asset/bab0ec3cb5affb48d7a3738a827f0af46f65da04.png';
import jointSecretary1Image from 'figma:asset/c2df3feffcbab94d62e61befcd487b457c273e8a.png';
import jointSecretary2Image from 'figma:asset/8f64f9fe804fc4f4279b9b904c6bc84c33221e6c.png';
import organisingSecretaryImage from 'figma:asset/50c83ae66c2bb9bd7e691c671c5d7c6e92d2de60.png';
import directorPRImage from 'figma:asset/4e936220fbdd5d67cc8ba0a9621f607b1a6d0054.png';
import directorMarketingImage from 'figma:asset/8c22bd1629ff0f3de61e50fc0ec1c32e74761e05.png';
import directorInnovationImage from 'figma:asset/dc3c8d6f94eef7b3fb195eea7c7119946e006a6e.png';
import directorEventImage from 'figma:asset/0e0e9b5a57c8d009cdfea978de06cbb221836f67.png';
import directorHRImage from 'figma:asset/572e2a81d727c7f1c7b22bad3fb07a3803ddadd2.png';
import directorSponsorshipImage from 'figma:asset/b16a4935686ba294cb1a40af23e2fb3a90a53703.png';

export function Team() {
  const executives = [
    {
      name: 'Himel Datta Choudhury',
      position: 'President',
      department: 'Executive Panel',
      year: "Spring '25",
      bio: 'Leading the club with a vision to empower every student with career development opportunities.',
      email: 'president@austcdc.edu',
      linkedin: '#',
      image: presidentImage,
    },
    {
      name: 'Shah Amanath Syem',
      position: 'Vice President',
      department: 'Executive Panel',
      year: "Spring '25",
      bio: 'Supporting strategic initiatives and coordinating with various departments.',
      email: 'vp@austcdc.edu',
      linkedin: '#',
      image: vicePresidentImage,
    },
    {
      name: 'Fahid Inshad Safat',
      position: 'General Secretary',
      department: 'Executive Panel',
      year: "Spring '25",
      bio: 'Managing club operations, communications, and ensuring seamless coordination.',
      email: 'gs@austcdc.edu',
      linkedin: '#',
      image: generalSecretaryImage,
    },
    {
      name: 'Shahrin Nusrat Tasnim',
      position: 'Joint Secretary',
      department: 'Executive Panel',
      year: "Spring '25",
      bio: 'Assisting in club administration and coordinating events and activities.',
      email: 'jointsec1@austcdc.edu',
      linkedin: '#',
      image: jointSecretary1Image,
    },
    {
      name: 'Md Eyaman Islam',
      position: 'Joint Secretary',
      department: 'Executive Panel',
      year: "Spring '25",
      bio: 'Supporting organizational tasks and member communications.',
      email: 'jointsec2@austcdc.edu',
      linkedin: '#',
      image: jointSecretary2Image,
    },
    {
      name: 'Mahir Tanjim',
      position: 'Organising Secretary',
      department: 'Executive Panel',
      year: "Spring '25",
      bio: 'Coordinating and organizing all club events, workshops, and activities.',
      email: 'organising@austcdc.edu',
      linkedin: '#',
      image: organisingSecretaryImage,
    },
  ];

  const directors = [
    {
      name: 'Shatirtha Barua Bivore',
      position: 'Director',
      department: 'Public Relation & Communication',
      year: "Spring '25",
      bio: 'Managing public relations, communications, and club branding initiatives.',
      email: 'pr@austcdc.edu',
      linkedin: '#',
      image: directorPRImage,
    },
    {
      name: 'Mahir Mahmud',
      position: 'Director',
      department: 'Marketing & Branding',
      year: "Spring '25",
      bio: 'Leading marketing strategies and brand development for the club.',
      email: 'marketing@austcdc.edu',
      linkedin: '#',
      image: directorMarketingImage,
    },
    {
      name: 'Silvia Islam',
      position: 'Director',
      department: 'Innovation & Design',
      year: "Spring '25",
      bio: 'Driving creative innovation and design excellence across all club initiatives.',
      email: 'innovation@austcdc.edu',
      linkedin: '#',
      image: directorInnovationImage,
    },
    {
      name: 'Rafid Rayyan',
      position: 'Director',
      department: 'Event Management',
      year: "Spring '25",
      bio: 'Overseeing event planning, execution, and ensuring memorable experiences.',
      email: 'events@austcdc.edu',
      linkedin: '#',
      image: directorEventImage,
    },
    {
      name: 'Afsara Siddique',
      position: 'Director',
      department: 'HR & Administration',
      year: "Spring '25",
      bio: 'Managing human resources, team coordination, and administrative functions.',
      email: 'hr@austcdc.edu',
      linkedin: '#',
      image: directorHRImage,
    },
    {
      name: 'Tanzim Hasan',
      position: 'Director',
      department: 'Sponsorship & Collaboration',
      year: "Spring '25",
      bio: 'Building partnerships with sponsors and fostering strategic collaborations.',
      email: 'sponsorship@austcdc.edu',
      linkedin: '#',
      image: directorSponsorshipImage,
    },
  ];

  const departments = [
    {
      name: 'Events & Programs',
      head: 'Sarah Islam',
      members: 8,
      description: 'Organizing workshops, seminars, and career fairs throughout the year.',
      icon: Target,
    },
    {
      name: 'Marketing & Outreach',
      head: 'Kamal Hassan',
      members: 6,
      description: 'Managing social media, promotions, and member engagement.',
      icon: Zap,
    },
    {
      name: 'Resources & Content',
      head: 'Nusrat Jahan',
      members: 7,
      description: 'Creating and curating career development resources and materials.',
      icon: Award,
    },
    {
      name: 'Corporate Relations',
      head: 'Imran Hossain',
      members: 5,
      description: 'Building partnerships with companies and alumni networks.',
      icon: Users2,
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
            <h1 className="text-5xl lg:text-6xl mb-6 text-[#252460]">
              Meet Our <span className="text-[#252460]">Team</span>
            </h1>
            <p className="text-xl text-[#252460]">
              Dedicated students working together to empower the AUST community with career development resources and opportunities
            </p>
          </motion.div>
        </div>
      </section>

      {/* Executive Board */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl mb-4 text-center text-[#252460]">
              Executive <span className="text-[#252460]">Board</span>
            </h2>
            <p className="text-center text-[#252460]/80 mb-12 max-w-2xl mx-auto">
              Our leadership team guiding the club's vision and initiatives
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {executives.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <Card className="relative p-8 border border-gray-200 hover:border-[#252460] transition-all duration-300 h-full bg-white backdrop-blur-sm">
                  {/* Clean Profile Avatar - Top Center */}
                  <div className="flex justify-center mb-6">
                    <div className="relative w-32 h-32 rounded-full overflow-hidden ring-4 ring-[#252460]/20 hover:ring-[#252460]/40 transition-all duration-300">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover"
                        style={{ objectPosition: 'center center' }}
                      />
                    </div>
                  </div>

                  {/* Member Info - Strong Hierarchy */}
                  <div className="text-center space-y-2">
                    <h3 className="text-xl font-bold text-[#252460]">
                      {member.name}
                    </h3>
                    <p className="text-base font-semibold text-[#252460]">
                      {member.position}
                    </p>
                    <p className="text-sm text-[#252460]/80">
                      {member.department}
                    </p>
                    <p className="text-sm text-[#252460]/70">
                      {member.year}
                    </p>
                  </div>

                  {/* Short Description */}
                  <p className="text-sm text-[#252460]/80 text-center mt-4 leading-relaxed">
                    {member.bio}
                  </p>

                  {/* Contact Icons - Minimal & Clean */}
                  <div className="flex justify-center gap-3 mt-6">
                    <a
                      href={`mailto:${member.email}`}
                      className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-[#252460]/80 hover:border-[#252460] hover:text-[#252460] hover:bg-[#252460]/10 transition-all duration-300"
                    >
                      <Mail size={16} />
                    </a>
                    <a
                      href={member.linkedin}
                      className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-[#252460]/80 hover:border-[#252460] hover:text-[#252460] hover:bg-[#252460]/10 transition-all duration-300"
                    >
                      <Linkedin size={16} />
                    </a>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Directors */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl mb-4 text-center text-[#252460]">
              Our <span className="text-[#252460]">Directors</span>
            </h2>
            <p className="text-center text-[#252460]/80 mb-12 max-w-2xl mx-auto">
              Specialized leaders overseeing key areas of the club
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {directors.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <Card className="relative p-8 border border-gray-200 hover:border-[#252460] transition-all duration-300 h-full bg-white backdrop-blur-sm">
                  {/* Clean Profile Avatar - Top Center */}
                  <div className="flex justify-center mb-6">
                    <div className="relative w-32 h-32 rounded-full overflow-hidden ring-4 ring-[#252460]/20 hover:ring-[#252460]/40 transition-all duration-300">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover scale-110"
                        style={{ objectPosition: 'center 30%' }}
                      />
                    </div>
                  </div>

                  {/* Member Info - Strong Hierarchy */}
                  <div className="text-center space-y-2">
                    <h3 className="text-xl font-bold text-[#252460]">
                      {member.name}
                    </h3>
                    <p className="text-base font-semibold text-[#252460]">
                      {member.position}
                    </p>
                    <p className="text-sm text-[#252460]/80">
                      {member.department}
                    </p>
                    <p className="text-sm text-[#252460]/70">
                      {member.year}
                    </p>
                  </div>

                  {/* Short Description */}
                  <p className="text-sm text-[#252460]/80 text-center mt-4 leading-relaxed">
                    {member.bio}
                  </p>

                  {/* Contact Icons - Minimal & Clean */}
                  <div className="flex justify-center gap-3 mt-6">
                    <a
                      href={`mailto:${member.email}`}
                      className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-[#252460]/80 hover:border-[#252460] hover:text-[#252460] hover:bg-[#252460]/10 transition-all duration-300"
                    >
                      <Mail size={16} />
                    </a>
                    <a
                      href={member.linkedin}
                      className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-[#252460]/80 hover:border-[#252460] hover:text-[#252460] hover:bg-[#252460]/10 transition-all duration-300"
                    >
                      <Linkedin size={16} />
                    </a>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl mb-4 text-center text-[#252460]">
              Our <span className="text-[#252460]">Departments</span>
            </h2>
            <p className="text-center text-[#252460]/80 mb-12 max-w-2xl mx-auto">
              Specialized teams working on different aspects of career development
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {departments.map((dept, index) => {
              const Icon = dept.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <Card className="p-8 glass-card border border-[#252460]/20 hover:border-[#252460]/50 transition-all duration-300 h-full">
                    <div className="flex items-start space-x-4">
                      <div className="w-16 h-16 bg-[#252460] rounded-2xl flex items-center justify-center flex-shrink-0">
                        <Icon className="text-white" size={28} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl mb-2 text-[#252460]">{dept.name}</h3>
                        <p className="text-sm text-[#252460] mb-3">
                          Head: {dept.head} • {dept.members} Members
                        </p>
                        <p className="text-[#252460]/80">{dept.description}</p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Join Us CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-card border border-[#252460]/30 p-12 rounded-2xl text-center"
          >
            <Users2 className="mx-auto mb-6 text-[#252460]" size={64} />
            <h2 className="text-4xl lg:text-5xl mb-6 text-[#252460]">
              Want to <span className="text-[#252460]">Join Our Team?</span>
            </h2>
            <p className="text-xl text-[#252460] mb-8">
              We're always looking for passionate students to join our team and make a difference in the AUST community
            </p>
            <Button size="lg" className="bg-[#252460] hover:bg-[#252460]/90 text-white">
              Apply Now
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}