import { motion } from 'motion/react';
import { Calendar, MapPin, Clock, Users, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

export function Events() {
  const upcomingEvents = [
    {
      id: 1,
      title: 'Resume Building Workshop',
      description: 'Learn how to craft a compelling resume that stands out to recruiters. Get expert tips on formatting, content, and ATS optimization.',
      date: 'March 20, 2026',
      time: '2:00 PM - 4:00 PM',
      location: 'Seminar Hall A',
      category: 'Workshop',
      spots: 50,
      registered: 32,
      image: 'https://images.unsplash.com/photo-1661333886128-98466117d88b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHdvcmtzaG9wJTIwY29uZmVyZW5jZXxlbnwxfHx8fDE3NzMzNzI4NzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 2,
      title: 'Tech Career Fair 2026',
      description: 'Meet with representatives from leading tech companies. Explore internship and full-time opportunities in software development, data science, and more.',
      date: 'March 25, 2026',
      time: '10:00 AM - 5:00 PM',
      location: 'Main Campus Ground',
      category: 'Career Fair',
      spots: 300,
      registered: 187,
      image: 'https://images.unsplash.com/photo-1772724317613-f9a09ca9cfe4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXR3b3JraW5nJTIwZXZlbnQlMjBwcm9mZXNzaW9uYWxzfGVufDF8fHx8MTc3MzM2MDY3NXww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 3,
      title: 'Interview Preparation Session',
      description: 'Master the art of interviewing with mock interviews, behavioral question practice, and feedback from industry professionals.',
      date: 'March 28, 2026',
      time: '3:00 PM - 5:00 PM',
      location: 'Room 301',
      category: 'Workshop',
      spots: 40,
      registered: 28,
      image: 'https://images.unsplash.com/photo-1769740333462-9a63bfa914bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0ZWFtJTIwbWVldGluZyUyMG9mZmljZXxlbnwxfHx8fDE3NzMzMzkyODR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 4,
      title: 'LinkedIn Profile Optimization',
      description: 'Transform your LinkedIn profile into a powerful personal brand. Learn networking strategies and how to attract recruiters.',
      date: 'April 5, 2026',
      time: '4:00 PM - 6:00 PM',
      location: 'Computer Lab 2',
      category: 'Workshop',
      spots: 35,
      registered: 22,
      image: 'https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaW5rZWRpbiUyMHByb2ZpbGV8ZW58MXx8fHwxNzQyMjA2NDkzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  const pastEvents = [
    {
      id: 5,
      title: 'Annual Alumni Meetup 2025',
      description: 'Connected current students with successful alumni from various industries.',
      date: 'December 15, 2025',
      attendees: 150,
      category: 'Networking',
    },
    {
      id: 6,
      title: 'Mock Interview Marathon',
      description: 'Conducted 50+ mock interviews with industry professionals.',
      date: 'November 20, 2025',
      attendees: 80,
      category: 'Workshop',
    },
    {
      id: 7,
      title: 'Startup Career Panel',
      description: 'Panel discussion with founders and early employees of successful startups.',
      date: 'October 10, 2025',
      attendees: 120,
      category: 'Seminar',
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
              Upcoming <span className="text-[#252460]">Events</span>
            </h1>
            <p className="text-xl text-[#252460]">
              Join our workshops, career fairs, and networking events to accelerate your career journey
            </p>
          </motion.div>
        </div>
      </section>

      {/* Events Tabs */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="upcoming" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 glass-card mb-12">
              <TabsTrigger value="upcoming" className="text-[#252460] data-[state=active]:bg-[#252460] data-[state=active]:text-white">
                Upcoming Events
              </TabsTrigger>
              <TabsTrigger value="past" className="text-[#252460] data-[state=active]:bg-[#252460] data-[state=active]:text-white">
                Past Events
              </TabsTrigger>
            </TabsList>

            {/* Upcoming Events */}
            <TabsContent value="upcoming" className="space-y-8">
              {upcomingEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="glass-card border border-[#252460]/20 hover:border-[#252460]/50 transition-all duration-300 overflow-hidden">
                    <div className="grid md:grid-cols-3 gap-6 p-6">
                      <div className="relative h-48 md:h-full rounded-lg overflow-hidden">
                        <ImageWithFallback
                          src={event.image}
                          alt={event.title}
                          className="w-full h-full object-cover"
                        />
                        <Badge className="absolute top-3 left-3 bg-[#252460] text-white border-0">
                          {event.category}
                        </Badge>
                      </div>
                      
                      <div className="md:col-span-2 flex flex-col justify-between">
                        <div>
                          <h3 className="text-2xl mb-3 text-[#252460]">{event.title}</h3>
                          <p className="text-[#252460]/80 mb-4">{event.description}</p>
                          
                          <div className="grid sm:grid-cols-2 gap-3 mb-4">
                            <div className="flex items-center space-x-2 text-[#252460]">
                              <Calendar size={18} className="text-[#252460]" />
                              <span>{event.date}</span>
                            </div>
                            <div className="flex items-center space-x-2 text-[#252460]">
                              <Clock size={18} className="text-[#252460]" />
                              <span>{event.time}</span>
                            </div>
                            <div className="flex items-center space-x-2 text-[#252460]">
                              <MapPin size={18} className="text-[#252460]" />
                              <span>{event.location}</span>
                            </div>
                            <div className="flex items-center space-x-2 text-[#252460]">
                              <Users size={18} className="text-[#252460]" />
                              <span>{event.registered}/{event.spots} Registered</span>
                            </div>
                          </div>

                          {/* Progress Bar */}
                          <div className="mb-4">
                            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-[#252460] rounded-full transition-all duration-500"
                                style={{ width: `${(event.registered / event.spots) * 100}%` }}
                              />
                            </div>
                          </div>
                        </div>

                        <div>
                          <Button className="bg-[#252460] hover:bg-[#252460]/90 text-white">
                            Register Now
                            <ArrowRight className="ml-2" size={16} />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </TabsContent>

            {/* Past Events */}
            <TabsContent value="past" className="grid md:grid-cols-3 gap-6">
              {pastEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="p-6 h-full glass-card border border-[#252460]/20 hover:border-[#252460]/50 transition-all duration-300">
                    <Badge className="mb-3 bg-gray-200 text-[#252460] border-0">
                      {event.category}
                    </Badge>
                    <h3 className="text-xl mb-3 text-[#252460]">{event.title}</h3>
                    <p className="text-[#252460]/80 mb-4">{event.description}</p>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2 text-[#252460]">
                        <Calendar size={16} className="text-[#252460]" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-[#252460]">
                        <Users size={16} className="text-[#252460]" />
                        <span>{event.attendees} Attendees</span>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-card border border-[#252460]/30 p-12 rounded-2xl text-center"
          >
            <h2 className="text-4xl lg:text-5xl mb-6 text-[#252460]">
              Don't Miss Out on <span className="text-[#252460]">Future Events</span>
            </h2>
            <p className="text-xl text-[#252460] mb-8">
              Stay updated with our latest events and workshops by joining our community
            </p>
            <Button size="lg" className="bg-[#252460] hover:bg-[#252460]/90 text-white">
              Join Our Newsletter
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
