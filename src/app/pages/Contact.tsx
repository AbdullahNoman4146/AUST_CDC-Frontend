import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, Send, Clock, MessageSquare } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';

export function Contact() {
  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      details: 'cdc@aust.edu',
      link: 'mailto:cdc@aust.edu',
    },
    {
      icon: Phone,
      title: 'Phone',
      details: '+880-1234-567890',
      link: 'tel:+8801234567890',
    },
    {
      icon: MapPin,
      title: 'Address',
      details: 'Ahsanullah University of Science and Technology, 141-142 Love Road, Tejgaon, Dhaka-1208, Bangladesh',
      link: '#',
    },
  ];

  const socialLinks = [
    { icon: Facebook, name: 'Facebook', link: '#' },
    { icon: Twitter, name: 'Twitter', link: '#' },
    { icon: Linkedin, name: 'LinkedIn', link: '#' },
    { icon: Instagram, name: 'Instagram', link: '#' },
  ];

  const officeHours = [
    { day: 'Saturday - Wednesday', hours: '10:00 AM - 5:00 PM' },
    { day: 'Thursday', hours: '10:00 AM - 3:00 PM' },
    { day: 'Friday', hours: 'Closed' },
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
              Get in <span className="text-[#252460]">Touch</span>
            </h1>
            <p className="text-xl text-[#252460]">
              Have questions or want to join our community? We'd love to hear from you!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="p-6 glass-card border border-[#252460]/20 hover:border-[#252460]/50 transition-all duration-300 text-center h-full">
                    <div className="w-16 h-16 bg-[#252460] rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="text-white" size={28} />
                    </div>
                    <h3 className="text-xl mb-2 text-[#252460]">{info.title}</h3>
                    <a
                      href={info.link}
                      className="text-[#252460]/80 hover:text-[#252460] transition-colors"
                    >
                      {info.details}
                    </a>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Card className="p-8 glass-card border border-[#252460]/30">
                <div className="flex items-center space-x-2 mb-6">
                  <MessageSquare className="text-[#252460]" size={24} />
                  <h2 className="text-3xl text-[#252460]">Send us a Message</h2>
                </div>
                <form className="space-y-6">
                  <div>
                    <Label htmlFor="name" className="text-[#252460]">Full Name</Label>
                    <Input
                      id="name"
                      placeholder="Enter your name"
                      className="mt-2 glass border-[#252460]/30 text-[#252460] placeholder:text-[#252460]/70"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-[#252460]">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      className="mt-2 glass border-[#252460]/30 text-[#252460] placeholder:text-[#252460]/70"
                    />
                  </div>
                  <div>
                    <Label htmlFor="subject" className="text-[#252460]">Subject</Label>
                    <Input
                      id="subject"
                      placeholder="What is this regarding?"
                      className="mt-2 glass border-[#252460]/30 text-[#252460] placeholder:text-[#252460]/70"
                    />
                  </div>
                  <div>
                    <Label htmlFor="message" className="text-[#252460]">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us how we can help you..."
                      rows={5}
                      className="mt-2 glass border-[#252460]/30 text-[#252460] placeholder:text-[#252460]/70"
                    />
                  </div>
                  <Button className="w-full bg-[#252460] hover:bg-[#252460]/90 text-white">
                    <Send size={18} className="mr-2" />
                    Send Message
                  </Button>
                </form>
              </Card>
            </motion.div>

            {/* Office Hours & Social */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              {/* Office Hours */}
              <Card className="p-8 glass-card border border-[#252460]/30">
                <div className="flex items-center space-x-2 mb-6">
                  <Clock className="text-[#252460]" size={24} />
                  <h2 className="text-3xl text-[#252460]">Office Hours</h2>
                </div>
                <div className="space-y-4">
                  {officeHours.map((schedule, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center p-4 glass rounded-lg border border-[#252460]/20"
                    >
                      <span className="text-[#252460] font-medium">{schedule.day}</span>
                      <span className="text-[#252460]/80">{schedule.hours}</span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Social Media */}
              <Card className="p-8 glass-card border border-[#252460]/30">
                <h2 className="text-3xl mb-6 text-[#252460]">Follow Us</h2>
                <p className="text-[#252460]/80 mb-6">
                  Stay connected with us on social media for updates on events, resources, and opportunities.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {socialLinks.map((social, index) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={index}
                        href={social.link}
                        className="flex items-center space-x-3 p-4 glass-card border border-[#252460]/20 hover:border-[#252460]/50 rounded-lg transition-all duration-300 group"
                      >
                        <div className="w-10 h-10 bg-[#252460] rounded-full flex items-center justify-center transition-all duration-300">
                          <Icon className="text-white" size={20} />
                        </div>
                        <span className="text-[#252460] font-medium">{social.name}</span>
                      </a>
                    );
                  })}
                </div>
              </Card>

              {/* Quick Note */}
              <Card className="p-6 glass-card border border-[#252460]/30 bg-[#252460]/10">
                <p className="text-[#252460] text-sm">
                  <strong className="text-[#252460]">Note:</strong> For urgent matters, please email us directly at{' '}
                  <a href="mailto:cdc@aust.edu" className="text-[#252460] hover:underline">
                    cdc@aust.edu
                  </a>
                  . We typically respond within 24-48 hours.
                </p>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl mb-8 text-center text-[#252460]">
              Visit <span className="text-[#252460]">Our Campus</span>
            </h2>
            <Card className="overflow-hidden glass-card border border-[#252460]/30">
              <div className="w-full h-96 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="mx-auto mb-4 text-[#252460]" size={48} />
                  <p className="text-[#252460] text-lg">
                    Ahsanullah University of Science and Technology
                  </p>
                  <p className="text-[#252460]/80">
                    141-142 Love Road, Tejgaon, Dhaka-1208
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
