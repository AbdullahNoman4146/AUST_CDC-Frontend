import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ArrowRight, Calendar, Users, BookOpen, MapPin } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { useState, useEffect } from 'react';
import bannerImage from 'figma:asset/9a9abe4c5243765e9ac4980ea19a5df5ade80afb.png';

export function Home() {
  // Carousel state
  const [currentSlide, setCurrentSlide] = useState(0);

  const carouselImages = [
    {
      url: bannerImage,
      alt: 'AUST CDC - Empowering Dreams & Fostering Growth'
    },
    {
      url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&h=375&fit=crop',
      alt: 'Students collaborating'
    },
    {
      url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&h=375&fit=crop',
      alt: 'Career development workshop'
    }
  ];

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [carouselImages.length]);

  const recentEvents = [
    {
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=250&fit=crop',
      title: 'Annual Career Fair 2026',
      description: 'Connected 200+ students with top employers. Great networking opportunities!'
    },
    {
      image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400&h=250&fit=crop',
      title: 'Resume Workshop Success',
      description: 'Helped 150 students craft professional resumes with expert guidance.'
    },
    {
      image: 'https://images.unsplash.com/photo-1552581234-26160f608093?w=400&h=250&fit=crop',
      title: 'Alumni Networking Event',
      description: 'Inspiring sessions with successful AUST alumni from Fortune 500 companies.'
    }
  ];

  const upcomingEvents = [
    {
      date: '20',
      month: 'MAR',
      title: 'Resume Building Workshop',
      time: '2:00 PM - 4:00 PM',
      location: 'Seminar Hall A'
    },
    {
      date: '25',
      month: 'MAR',
      title: 'Tech Career Fair 2026',
      time: '10:00 AM - 5:00 PM',
      location: 'Main Campus Ground'
    },
    {
      date: '28',
      month: 'MAR',
      title: 'Interview Prep Session',
      time: '3:00 PM - 5:00 PM',
      location: 'Room 301'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* 1. HERO CAROUSEL SECTION */}
      <section className="relative w-full overflow-hidden bg-[#252460]/5">
        <div className="relative w-full" style={{ aspectRatio: '16/5' }}>
          {/* Carousel Images */}
          {carouselImages.map((image, index) => (
            <motion.div
              key={index}
              initial={false}
              animate={{
                opacity: currentSlide === index ? 1 : 0,
                scale: currentSlide === index ? 1 : 1.1
              }}
              transition={{ duration: 0.7, ease: 'easeInOut' }}
              className="absolute inset-0"
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
            </motion.div>
          ))}

          {/* Carousel Dots */}
          <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2 z-10">
            {carouselImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  currentSlide === index
                    ? 'bg-white w-8'
                    : 'bg-white/50 hover:bg-white/75'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Overlay Text */}
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <div className="text-center text-white px-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <div className="text-sm md:text-base font-medium tracking-widest mb-4 text-white/90 uppercase drop-shadow-md">
                  Ahsanullah University of Science & Technology
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-2 drop-shadow-lg">
                  Career Development Club
                </h1>
                <div className="w-24 h-1 bg-white/80 mx-auto mb-6"></div>
                <p className="text-lg md:text-xl font-light tracking-wide drop-shadow-md text-white/95">
                  Anticipate • Adapt • Accelerate
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WELCOME & INTRODUCTION SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-8">
              <div className="text-sm font-medium text-[#252460]/60 uppercase tracking-wider mb-3">About Us</div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#252460] mb-4">
                Welcome to <span className="font-bold">AUST CDC</span>
              </h2>
              <div className="w-20 h-1 bg-[#252460] mx-auto"></div>
            </div>
            <div className="space-y-4 text-lg text-[#252460]/80 leading-relaxed">
              <p>
                A dynamic, student-led organization at Ahsanullah University of Science and Technology,
                established in Spring 2021. We are dedicated to shaping capable, confident, and career-ready
                professionals through comprehensive career development programs.
              </p>
              <p>
                With a thriving community of 4,500+ members, we conduct career fairs, workshops, seminars,
                and webinars focusing on higher education, research opportunities, and employability skills.
              </p>
              <p>
                Join us in bridging the gap between academic learning and real-world industry expectations.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. RECENT EVENT HIGHLIGHTS */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="text-sm font-medium text-[#252460]/60 uppercase tracking-wider mb-3">Our Success Stories</div>
            <h2 className="text-3xl md:text-4xl font-semibold text-[#252460] mb-3">
              Recent <span className="font-bold text-[#252460]">Highlights</span>
            </h2>
            <p className="text-lg text-[#252460]/70 max-w-2xl mx-auto">
              Celebrating our latest achievements and successful events
            </p>
          </motion.div>

          {/* Floating Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {recentEvents.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <Card className="overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border-0">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-[#252460] mb-3">
                      {event.title}
                    </h3>
                    <p className="text-[#252460]/70 leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. UPCOMING EVENTS PREVIEW */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-block px-4 py-2 bg-[#252460]/10 rounded-full text-sm font-medium text-[#252460] mb-4">
              What's Next
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-[#252460] mb-3">
              Upcoming Events
            </h2>
            <p className="text-lg text-[#252460]/70 max-w-2xl mx-auto">
              Don't miss out on our upcoming workshops and sessions
            </p>
          </motion.div>

          {/* Event Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className="cursor-pointer"
              >
                <Card className="p-6 shadow-xl hover:shadow-2xl transition-all duration-300 border-0 bg-white">
                  <div className="flex gap-4">
                    {/* Date Badge */}
                    <div className="flex-shrink-0 w-16 h-16 bg-[#252460] rounded-lg flex flex-col items-center justify-center text-white shadow-lg">
                      <div className="text-2xl font-bold leading-none">{event.date}</div>
                      <div className="text-xs uppercase mt-1">{event.month}</div>
                    </div>

                    {/* Event Info */}
                    <div className="flex-1">
                      <h3 className="font-semibold text-[#252460] mb-2 text-lg">
                        {event.title}
                      </h3>
                      <div className="space-y-1 text-sm text-[#252460]/70">
                        <div className="flex items-center gap-2">
                          <Calendar size={14} />
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin size={14} />
                          <span>{event.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-center"
          >
            <Link to="/events">
              <Button
                size="lg"
                className="bg-[#252460] hover:bg-[#252460]/90 text-white px-8 py-6 text-lg shadow-xl"
              >
                View All Events
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 5. QUICK LINKS SECTION */}
      <section className="py-20 bg-[#252460]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-semibold text-white mb-3">
              Explore <span className="font-light">More</span>
            </h2>
            <p className="text-lg text-white/80">
              Quick access to everything you need
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Join Us */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
            >
              <Link to="/contact">
                <Card className="p-8 text-center cursor-pointer hover:shadow-2xl transition-all duration-300 border-0 bg-white">
                  <div className="w-16 h-16 bg-[#252460] rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="text-white" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-[#252460] mb-2">Join Us</h3>
                  <p className="text-[#252460]/70">Become part of our 4,500+ member community</p>
                </Card>
              </Link>
            </motion.div>

            {/* Events */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <Link to="/events">
                <Card className="p-8 text-center cursor-pointer hover:shadow-2xl transition-all duration-300 border-0 bg-white">
                  <div className="w-16 h-16 bg-[#252460] rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calendar className="text-white" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-[#252460] mb-2">Events</h3>
                  <p className="text-[#252460]/70">Explore workshops, career fairs, and seminars</p>
                </Card>
              </Link>
            </motion.div>

            {/* Resources */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ scale: 1.05 }}
            >
              <Link to="/resources">
                <Card className="p-8 text-center cursor-pointer hover:shadow-2xl transition-all duration-300 border-0 bg-white">
                  <div className="w-16 h-16 bg-[#252460] rounded-full flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="text-white" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-[#252460] mb-2">Resources</h3>
                  <p className="text-[#252460]/70">Access templates, guides, and career tools</p>
                </Card>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

    </div>
  );
}
