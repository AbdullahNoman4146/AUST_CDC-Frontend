import { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, Edit, Trash2, Calendar, MapPin, Users, DollarSign, Link as LinkIcon, Image as ImageIcon } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Badge } from '../../components/ui/badge';

interface UpcomingEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  fee: string;
  spots: number;
  registered: number;
  category: string;
  registrationLink: string;
  image: string;
}

interface PastEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  description: string;
  attendees: number;
  photos: string[];
  summary: string;
}

export function AdminEvents() {
  const [activeTab, setActiveTab] = useState('upcoming');
  const [showUpcomingForm, setShowUpcomingForm] = useState(false);
  const [showPastForm, setShowPastForm] = useState(false);
  const [editingUpcoming, setEditingUpcoming] = useState<UpcomingEvent | null>(null);
  const [editingPast, setEditingPast] = useState<PastEvent | null>(null);

  // Mock data
  const [upcomingEvents, setUpcomingEvents] = useState<UpcomingEvent[]>([
    {
      id: '1',
      title: 'Resume Building Workshop',
      date: '2026-03-20',
      time: '2:00 PM - 4:00 PM',
      location: 'Seminar Hall A',
      description: 'Learn how to craft a compelling resume',
      fee: 'Free',
      spots: 50,
      registered: 32,
      category: 'Workshop',
      registrationLink: 'https://forms.google.com/...',
      image: 'https://example.com/image.jpg',
    },
  ]);

  const [pastEvents, setPastEvents] = useState<PastEvent[]>([
    {
      id: '1',
      title: 'Annual Alumni Meetup 2025',
      date: '2025-12-15',
      time: '10:00 AM - 5:00 PM',
      description: 'Connected current students with successful alumni',
      attendees: 150,
      photos: [],
      summary: 'Great networking event with 150 participants',
    },
  ]);

  const handleDeleteUpcoming = (id: string) => {
    if (confirm('Are you sure you want to delete this event?')) {
      setUpcomingEvents(upcomingEvents.filter(e => e.id !== id));
    }
  };

  const handleDeletePast = (id: string) => {
    if (confirm('Are you sure you want to delete this event?')) {
      setPastEvents(pastEvents.filter(e => e.id !== id));
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#252460] mb-2">Events Management</h1>
          <p className="text-[#252460]/70">Manage upcoming and past events</p>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2 mb-6">
          <TabsTrigger value="upcoming" className="text-[#252460] data-[state=active]:bg-[#252460] data-[state=active]:text-white">
            Upcoming Events
          </TabsTrigger>
          <TabsTrigger value="past" className="text-[#252460] data-[state=active]:bg-[#252460] data-[state=active]:text-white">
            Past Events
          </TabsTrigger>
        </TabsList>

        {/* Upcoming Events Tab */}
        <TabsContent value="upcoming">
          {/* Upcoming Event Form */}
          {showUpcomingForm && (
            <UpcomingEventForm
              event={editingUpcoming}
              onClose={() => {
                setShowUpcomingForm(false);
                setEditingUpcoming(null);
              }}
              onSave={(event) => {
                if (editingUpcoming) {
                  setUpcomingEvents(upcomingEvents.map(e => e.id === event.id ? event : e));
                } else {
                  setUpcomingEvents([...upcomingEvents, { ...event, id: Date.now().toString() }]);
                }
                setShowUpcomingForm(false);
                setEditingUpcoming(null);
              }}
            />
          )}

          {!showUpcomingForm && (
            <div className="mb-6">
              <Button
                onClick={() => {
                  setShowUpcomingForm(true);
                  setEditingUpcoming(null);
                }}
                className="bg-[#252460] hover:bg-[#252460]/90 text-white"
              >
                <Plus size={20} className="mr-2" />
                Add Upcoming Event
              </Button>
            </div>
          )}

          {/* Upcoming Events List */}
          <div className="space-y-4">
            {upcomingEvents.map((event) => (
              <Card key={event.id} className="p-6 border-2 border-[#252460]/20">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-semibold text-[#252460]">{event.title}</h3>
                      <Badge className="bg-[#252460] text-white">{event.category}</Badge>
                    </div>
                    <div className="grid md:grid-cols-2 gap-2 text-sm text-[#252460]/70 mb-3">
                      <div className="flex items-center gap-2">
                        <Calendar size={16} />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin size={16} />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users size={16} />
                        <span>{event.registered}/{event.spots} registered</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign size={16} />
                        <span>{event.fee}</span>
                      </div>
                    </div>
                    <p className="text-[#252460]/80 mb-2">{event.description}</p>
                    <div className="flex items-center gap-2 text-sm">
                      <LinkIcon size={14} />
                      <a href={event.registrationLink} target="_blank" rel="noopener noreferrer" className="text-[#252460] hover:underline">
                        Registration Form
                      </a>
                    </div>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setEditingUpcoming(event);
                        setShowUpcomingForm(true);
                      }}
                      className="border-[#252460] text-[#252460]"
                    >
                      <Edit size={16} />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDeleteUpcoming(event.id)}
                      className="border-red-500 text-red-500 hover:bg-red-50"
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Past Events Tab */}
        <TabsContent value="past">
          {/* Past Event Form */}
          {showPastForm && (
            <PastEventForm
              event={editingPast}
              onClose={() => {
                setShowPastForm(false);
                setEditingPast(null);
              }}
              onSave={(event) => {
                if (editingPast) {
                  setPastEvents(pastEvents.map(e => e.id === event.id ? event : e));
                } else {
                  setPastEvents([...pastEvents, { ...event, id: Date.now().toString() }]);
                }
                setShowPastForm(false);
                setEditingPast(null);
              }}
            />
          )}

          {!showPastForm && (
            <div className="mb-6">
              <Button
                onClick={() => {
                  setShowPastForm(true);
                  setEditingPast(null);
                }}
                className="bg-[#252460] hover:bg-[#252460]/90 text-white"
              >
                <Plus size={20} className="mr-2" />
                Add Past Event
              </Button>
            </div>
          )}

          {/* Past Events List */}
          <div className="space-y-4">
            {pastEvents.map((event) => (
              <Card key={event.id} className="p-6 border-2 border-[#252460]/20">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-[#252460] mb-2">{event.title}</h3>
                    <div className="grid md:grid-cols-2 gap-2 text-sm text-[#252460]/70 mb-3">
                      <div className="flex items-center gap-2">
                        <Calendar size={16} />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users size={16} />
                        <span>{event.attendees} attendees</span>
                      </div>
                    </div>
                    <p className="text-[#252460]/80 mb-2">{event.description}</p>
                    <p className="text-sm text-[#252460]/70">{event.summary}</p>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setEditingPast(event);
                        setShowPastForm(true);
                      }}
                      className="border-[#252460] text-[#252460]"
                    >
                      <Edit size={16} />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDeletePast(event.id)}
                      className="border-red-500 text-red-500 hover:bg-red-50"
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Upcoming Event Form Component
function UpcomingEventForm({ event, onClose, onSave }: {
  event: UpcomingEvent | null;
  onClose: () => void;
  onSave: (event: UpcomingEvent) => void;
}) {
  const [formData, setFormData] = useState<UpcomingEvent>(event || {
    id: '',
    title: '',
    date: '',
    time: '',
    location: '',
    description: '',
    fee: '',
    spots: 50,
    registered: 0,
    category: '',
    registrationLink: '',
    image: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mb-8"
    >
      <Card className="p-6 border-2 border-[#252460]/30 shadow-lg bg-white">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-[#252460]">
            {event ? 'Edit' : 'Create'} Upcoming Event
          </h2>
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            className="border-[#252460]/30 text-[#252460]"
            size="sm"
          >
            Cancel
          </Button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#252460] mb-2">Event Title *</label>
            <Input
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Resume Building Workshop"
              required
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#252460] mb-2">Date *</label>
              <Input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#252460] mb-2">Time *</label>
              <Input
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                placeholder="2:00 PM - 4:00 PM"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#252460] mb-2">Location *</label>
            <Input
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              placeholder="Seminar Hall A"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#252460] mb-2">Description *</label>
            <Textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Brief description of the event..."
              rows={3}
              required
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#252460] mb-2">Category *</label>
              <Input
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                placeholder="Workshop, Career Fair, etc."
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#252460] mb-2">Fee *</label>
              <Input
                value={formData.fee}
                onChange={(e) => setFormData({ ...formData, fee: e.target.value })}
                placeholder="Free or $10"
                required
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#252460] mb-2">Total Spots *</label>
              <Input
                type="number"
                value={formData.spots}
                onChange={(e) => setFormData({ ...formData, spots: parseInt(e.target.value) })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#252460] mb-2">Registered</label>
              <Input
                type="number"
                value={formData.registered}
                onChange={(e) => setFormData({ ...formData, registered: parseInt(e.target.value) })}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#252460] mb-2">Registration Form Link (Google Form) *</label>
            <Input
              type="url"
              value={formData.registrationLink}
              onChange={(e) => setFormData({ ...formData, registrationLink: e.target.value })}
              placeholder="https://forms.google.com/..."
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#252460] mb-2">Event Image URL</label>
            <Input
              type="url"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="bg-[#252460] hover:bg-[#252460]/90 text-white px-8">
              {event ? 'Update Event' : 'Post Event'}
            </Button>
          </div>
        </form>
      </Card>
    </motion.div>
  );
}

// Past Event Form Component
function PastEventForm({ event, onClose, onSave }: {
  event: PastEvent | null;
  onClose: () => void;
  onSave: (event: PastEvent) => void;
}) {
  const [formData, setFormData] = useState<PastEvent>(event || {
    id: '',
    title: '',
    date: '',
    time: '',
    description: '',
    attendees: 0,
    photos: [],
    summary: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mb-8"
    >
      <Card className="p-6 border-2 border-[#252460]/30 shadow-lg bg-white">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-[#252460]">
            {event ? 'Edit' : 'Document'} Past Event
          </h2>
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            className="border-[#252460]/30 text-[#252460]"
            size="sm"
          >
            Cancel
          </Button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#252460] mb-2">Event Title *</label>
            <Input
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Annual Alumni Meetup 2025"
              required
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#252460] mb-2">Date *</label>
              <Input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#252460] mb-2">Time *</label>
              <Input
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                placeholder="10:00 AM - 5:00 PM"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#252460] mb-2">Description *</label>
            <Textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="What happened at this event..."
              rows={3}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#252460] mb-2">Event Summary</label>
            <Textarea
              value={formData.summary}
              onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
              placeholder="Overall summary and highlights..."
              rows={4}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#252460] mb-2">Total Attendees *</label>
            <Input
              type="number"
              value={formData.attendees}
              onChange={(e) => setFormData({ ...formData, attendees: parseInt(e.target.value) })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#252460] mb-2">Event Photos (URLs, comma-separated)</label>
            <Textarea
              value={formData.photos.join(', ')}
              onChange={(e) => setFormData({ ...formData, photos: e.target.value.split(',').map(url => url.trim()) })}
              placeholder="https://example.com/photo1.jpg, https://example.com/photo2.jpg"
              rows={3}
            />
            <p className="text-xs text-[#252460]/60 mt-1">Add multiple photo URLs separated by commas</p>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="bg-[#252460] hover:bg-[#252460]/90 text-white px-8">
              {event ? 'Update Event' : 'Save Event'}
            </Button>
          </div>
        </form>
      </Card>
    </motion.div>
  );
}
