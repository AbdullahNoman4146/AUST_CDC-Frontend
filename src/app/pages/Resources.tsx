import { motion } from 'motion/react';
import { FileText, Video, BookOpen, ExternalLink, Download, Search, Sparkles } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

export function Resources() {
  const resumeTemplates = [
    { name: 'Modern Professional', type: 'DOCX', downloads: 1250 },
    { name: 'Tech Industry', type: 'PDF', downloads: 980 },
    { name: 'Creative Designer', type: 'DOCX', downloads: 756 },
    { name: 'Fresh Graduate', type: 'PDF', downloads: 1450 },
    { name: 'Minimalist', type: 'DOCX', downloads: 892 },
    { name: 'Executive Level', type: 'PDF', downloads: 623 },
  ];

  const careerGuides = [
    {
      title: 'Complete Guide to Software Engineering Careers',
      description: 'Everything you need to know about starting and advancing your career in software development.',
      category: 'Technology',
      pages: 45,
    },
    {
      title: 'Breaking into Data Science',
      description: 'A comprehensive roadmap for aspiring data scientists and analysts.',
      category: 'Technology',
      pages: 38,
    },
    {
      title: 'Finance & Banking Career Path',
      description: 'Navigate your way through various roles in the finance industry.',
      category: 'Finance',
      pages: 52,
    },
    {
      title: 'Engineering Project Management',
      description: 'Learn how to transition from engineering to project management roles.',
      category: 'Engineering',
      pages: 41,
    },
    {
      title: 'Entrepreneurship Starter Guide',
      description: 'Essential steps to launch and grow your own startup.',
      category: 'Business',
      pages: 48,
    },
    {
      title: 'Digital Marketing Careers',
      description: 'Explore opportunities in SEO, content marketing, social media, and analytics.',
      category: 'Marketing',
      pages: 35,
    },
  ];

  const videoTutorials = [
    {
      title: 'Mastering the STAR Method for Interviews',
      duration: '12:45',
      views: 3250,
    },
    {
      title: 'LinkedIn Networking Strategies',
      duration: '18:20',
      views: 2840,
    },
    {
      title: 'Salary Negotiation Tips',
      duration: '15:30',
      views: 4120,
    },
    {
      title: 'Building Your Personal Brand',
      duration: '22:15',
      views: 2650,
    },
  ];

  const interviewResources = [
    {
      title: 'Top 50 Behavioral Interview Questions',
      description: 'Common questions with example answers and tips.',
      type: 'PDF Guide',
    },
    {
      title: 'Technical Interview Prep Checklist',
      description: 'Complete preparation guide for coding interviews.',
      type: 'Checklist',
    },
    {
      title: 'Case Study Interview Framework',
      description: 'Structured approach to solving business cases.',
      type: 'Framework',
    },
    {
      title: 'Virtual Interview Best Practices',
      description: 'Stand out in remote interview settings.',
      type: 'Guide',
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
            <div className="inline-flex items-center space-x-2 glass px-4 py-2 rounded-full mb-6">
              <Sparkles className="text-[#252460]" size={20} />
              <span className="text-sm text-[#252460]">Free Career Resources</span>
            </div>
            <h1 className="text-5xl lg:text-6xl mb-6 text-[#252460]">
              Career Development <span className="text-[#252460]">Resources</span>
            </h1>
            <p className="text-xl text-[#252460]">
              Access our comprehensive library of templates, guides, and tutorials to boost your career
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl mx-auto mt-8"
          >
            <div className="relative glass-card p-2 rounded-lg">
              <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                placeholder="Search resources..."
                className="pl-12 bg-transparent border-0 text-[#252460] placeholder:text-[#252460]/70"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Resources Tabs */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="templates" className="w-full">
            <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-4 glass-card mb-12">
              <TabsTrigger value="templates" className="text-[#252460] data-[state=active]:bg-[#252460] data-[state=active]:text-white">
                Templates
              </TabsTrigger>
              <TabsTrigger value="guides" className="text-[#252460] data-[state=active]:bg-[#252460] data-[state=active]:text-white">
                Guides
              </TabsTrigger>
              <TabsTrigger value="videos" className="text-[#252460] data-[state=active]:bg-[#252460] data-[state=active]:text-white">
                Videos
              </TabsTrigger>
              <TabsTrigger value="interview" className="text-[#252460] data-[state=active]:bg-[#252460] data-[state=active]:text-white">
                Interview
              </TabsTrigger>
            </TabsList>

            {/* Resume Templates */}
            <TabsContent value="templates">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-3xl mb-8 text-center text-[#252460]">
                  Resume <span className="text-[#252460]">Templates</span>
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {resumeTemplates.map((template, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      whileHover={{ y: -5 }}
                    >
                      <Card className="p-6 glass-card border border-[#252460]/20 hover:border-[#252460]/50 transition-all duration-300 h-full flex flex-col justify-between">
                        <div>
                          <div className="w-12 h-12 bg-[#252460] rounded-lg flex items-center justify-center mb-4">
                            <FileText className="text-white" size={24} />
                          </div>
                          <h3 className="text-xl mb-2 text-[#252460]">{template.name}</h3>
                          <div className="flex items-center justify-between mb-4">
                            <Badge className="bg-gray-200 text-[#252460] border-0">
                              {template.type}
                            </Badge>
                            <span className="text-sm text-[#252460]/80">{template.downloads} downloads</span>
                          </div>
                        </div>
                        <Button className="w-full bg-[#252460] hover:bg-[#252460]/90 text-white">
                          <Download size={16} className="mr-2" />
                          Download
                        </Button>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </TabsContent>

            {/* Career Guides */}
            <TabsContent value="guides">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-3xl mb-8 text-center text-[#252460]">
                  Career <span className="text-[#252460]">Guides</span>
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {careerGuides.map((guide, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      whileHover={{ y: -5 }}
                    >
                      <Card className="p-6 glass-card border border-[#252460]/20 hover:border-[#252460]/50 transition-all duration-300 h-full flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between mb-4">
                            <div className="w-12 h-12 bg-[#252460] rounded-lg flex items-center justify-center">
                              <BookOpen className="text-white" size={24} />
                            </div>
                            <Badge className="bg-[#252460] text-white border-0">
                              {guide.category}
                            </Badge>
                          </div>
                          <h3 className="text-xl mb-2 text-[#252460]">{guide.title}</h3>
                          <p className="text-[#252460]/80 mb-4">{guide.description}</p>
                          <p className="text-sm text-[#252460]/70">{guide.pages} pages</p>
                        </div>
                        <Button variant="outline" className="w-full mt-4 border-[#252460] text-[#252460] hover:bg-[#252460]/10">
                          <ExternalLink size={16} className="mr-2" />
                          Read Guide
                        </Button>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </TabsContent>

            {/* Video Tutorials */}
            <TabsContent value="videos">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-3xl mb-8 text-center text-[#252460]">
                  Video <span className="text-[#252460]">Tutorials</span>
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {videoTutorials.map((video, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      whileHover={{ y: -5 }}
                    >
                      <Card className="p-6 glass-card border border-[#252460]/20 hover:border-[#252460]/50 transition-all duration-300">
                        <div className="flex items-start space-x-4">
                          <div className="w-16 h-16 bg-[#252460] rounded-lg flex items-center justify-center flex-shrink-0">
                            <Video className="text-white" size={28} />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-lg mb-2 text-[#252460]">{video.title}</h3>
                            <div className="flex items-center space-x-4 text-sm text-[#252460]/80">
                              <span>{video.duration}</span>
                              <span>•</span>
                              <span>{video.views.toLocaleString()} views</span>
                            </div>
                          </div>
                        </div>
                        <Button variant="outline" className="w-full mt-4 border-[#252460] text-[#252460] hover:bg-[#252460]/10">
                          Watch Now
                        </Button>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </TabsContent>

            {/* Interview Resources */}
            <TabsContent value="interview">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-3xl mb-8 text-center text-[#252460]">
                  Interview <span className="text-[#252460]">Preparation</span>
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {interviewResources.map((resource, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      whileHover={{ y: -5 }}
                    >
                      <Card className="p-6 glass-card border border-[#252460]/20 hover:border-[#252460]/50 transition-all duration-300 h-full flex flex-col justify-between">
                        <div>
                          <Badge className="mb-3 bg-[#252460] text-white border-0">
                            {resource.type}
                          </Badge>
                          <h3 className="text-xl mb-2 text-[#252460]">{resource.title}</h3>
                          <p className="text-[#252460]/80">{resource.description}</p>
                        </div>
                        <Button className="w-full mt-4 bg-[#252460] hover:bg-[#252460]/90 text-white">
                          <Download size={16} className="mr-2" />
                          Download
                        </Button>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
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
              Need More <span className="text-[#252460]">Help?</span>
            </h2>
            <p className="text-xl text-[#252460] mb-8">
              Our mentors are here to provide personalized guidance for your career journey
            </p>
            <Button size="lg" className="bg-[#252460] hover:bg-[#252460]/90 text-white">
              Book a Mentorship Session
              <ExternalLink className="ml-2" size={20} />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
