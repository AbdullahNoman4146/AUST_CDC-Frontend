import { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, Edit, Trash2, Mail, Linkedin, Facebook, Instagram } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import { Badge } from '../../components/ui/badge';
import { Select } from '../../components/ui/select';

interface TeamMember {
  id: string;
  name: string;
  position: 'executive' | 'director' | 'member';
  role: string;
  department?: string;
  image: string;
  description?: string;
  email?: string;
  linkedin?: string;
  facebook?: string;
  instagram?: string;
}

export function AdminTeam() {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<TeamMember | null>(null);
  const [filterPosition, setFilterPosition] = useState<string>('all');

  // Mock data
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    {
      id: '1',
      name: 'John Doe',
      position: 'executive',
      role: 'President',
      department: 'CSE',
      image: 'https://i.pravatar.cc/150?img=1',
      description: 'Leading the club with passion and dedication',
      email: 'john@austcdc.edu',
      linkedin: 'https://linkedin.com/in/johndoe',
    },
    {
      id: '2',
      name: 'Jane Smith',
      position: 'director',
      role: 'Events Director',
      department: 'EEE',
      image: 'https://i.pravatar.cc/150?img=2',
      email: 'jane@austcdc.edu',
    },
  ]);

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this team member?')) {
      setTeamMembers(teamMembers.filter(m => m.id !== id));
    }
  };

  const filteredMembers = filterPosition === 'all'
    ? teamMembers
    : teamMembers.filter(m => m.position === filterPosition);

  const getPositionLabel = (position: string) => {
    const labels = {
      executive: 'Executive Board',
      director: 'Director',
      member: 'Member',
    };
    return labels[position as keyof typeof labels] || position;
  };

  const getPositionColor = (position: string) => {
    const colors = {
      executive: 'bg-[#252460]',
      director: 'bg-purple-600',
      member: 'bg-blue-600',
    };
    return colors[position as keyof typeof colors] || 'bg-gray-600';
  };

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#252460] mb-2">Team Management</h1>
          <p className="text-[#252460]/70">Manage team members and their roles</p>
        </div>
        {!showForm && (
          <Button
            onClick={() => {
              setShowForm(true);
              setEditing(null);
            }}
            className="bg-[#252460] hover:bg-[#252460]/90 text-white"
          >
            <Plus size={20} className="mr-2" />
            Add Team Member
          </Button>
        )}
      </div>

      {/* Team Member Form */}
      {showForm && (
        <TeamMemberForm
          member={editing}
          onClose={() => {
            setShowForm(false);
            setEditing(null);
          }}
          onSave={(member) => {
            if (editing) {
              setTeamMembers(teamMembers.map(m => m.id === member.id ? member : m));
            } else {
              setTeamMembers([...teamMembers, { ...member, id: Date.now().toString() }]);
            }
            setShowForm(false);
            setEditing(null);
          }}
        />
      )}

      {/* Filter */}
      <div className="mb-6">
        <div className="flex gap-2">
          <Button
            variant={filterPosition === 'all' ? 'default' : 'outline'}
            onClick={() => setFilterPosition('all')}
            className={filterPosition === 'all' ? 'bg-[#252460] text-white' : 'border-[#252460] text-[#252460]'}
          >
            All Members
          </Button>
          <Button
            variant={filterPosition === 'executive' ? 'default' : 'outline'}
            onClick={() => setFilterPosition('executive')}
            className={filterPosition === 'executive' ? 'bg-[#252460] text-white' : 'border-[#252460] text-[#252460]'}
          >
            Executive Board
          </Button>
          <Button
            variant={filterPosition === 'director' ? 'default' : 'outline'}
            onClick={() => setFilterPosition('director')}
            className={filterPosition === 'director' ? 'bg-[#252460] text-white' : 'border-[#252460] text-[#252460]'}
          >
            Directors
          </Button>
          <Button
            variant={filterPosition === 'member' ? 'default' : 'outline'}
            onClick={() => setFilterPosition('member')}
            className={filterPosition === 'member' ? 'bg-[#252460] text-white' : 'border-[#252460] text-[#252460]'}
          >
            Members
          </Button>
        </div>
      </div>

      {/* Team Members Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMembers.map((member) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="p-6 border-2 border-[#252460]/20 hover:border-[#252460]/50 transition-all">
              {/* Profile Image */}
              <div className="flex justify-center mb-4">
                <div className="relative w-24 h-24 rounded-full overflow-hidden ring-4 ring-[#252460]/20">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Info */}
              <div className="text-center mb-4">
                <h3 className="text-lg font-semibold text-[#252460] mb-1">{member.name}</h3>
                <p className="text-sm text-[#252460]/80 mb-2">{member.role}</p>
                {member.department && (
                  <p className="text-xs text-[#252460]/60 mb-2">{member.department}</p>
                )}
                <Badge className={`${getPositionColor(member.position)} text-white`}>
                  {getPositionLabel(member.position)}
                </Badge>
              </div>

              {/* Description (Executive only) */}
              {member.description && (
                <p className="text-sm text-[#252460]/70 mb-4 text-center">
                  {member.description}
                </p>
              )}

              {/* Social Links */}
              {(member.email || member.linkedin || member.facebook || member.instagram) && (
                <div className="flex justify-center gap-2 mb-4">
                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      className="w-8 h-8 bg-[#252460]/10 rounded-full flex items-center justify-center hover:bg-[#252460] hover:text-white transition-all"
                    >
                      <Mail size={14} />
                    </a>
                  )}
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 bg-[#252460]/10 rounded-full flex items-center justify-center hover:bg-[#252460] hover:text-white transition-all"
                    >
                      <Linkedin size={14} />
                    </a>
                  )}
                  {member.facebook && (
                    <a
                      href={member.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 bg-[#252460]/10 rounded-full flex items-center justify-center hover:bg-[#252460] hover:text-white transition-all"
                    >
                      <Facebook size={14} />
                    </a>
                  )}
                  {member.instagram && (
                    <a
                      href={member.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 bg-[#252460]/10 rounded-full flex items-center justify-center hover:bg-[#252460] hover:text-white transition-all"
                    >
                      <Instagram size={14} />
                    </a>
                  )}
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setEditing(member);
                    setShowForm(true);
                  }}
                  className="flex-1 border-[#252460] text-[#252460]"
                >
                  <Edit size={16} className="mr-1" />
                  Edit
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleDelete(member.id)}
                  className="border-red-500 text-red-500 hover:bg-red-50"
                >
                  <Trash2 size={16} />
                </Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {filteredMembers.length === 0 && (
        <div className="text-center py-12">
          <p className="text-[#252460]/60">No team members found in this category.</p>
        </div>
      )}
    </div>
  );
}

// Team Member Form Component
function TeamMemberForm({ member, onClose, onSave }: {
  member: TeamMember | null;
  onClose: () => void;
  onSave: (member: TeamMember) => void;
}) {
  const [formData, setFormData] = useState<TeamMember>(member || {
    id: '',
    name: '',
    position: 'member',
    role: '',
    department: '',
    image: '',
    description: '',
    email: '',
    linkedin: '',
    facebook: '',
    instagram: '',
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
            {member ? 'Edit' : 'Add New'} Team Member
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
            <label className="block text-sm font-medium text-[#252460] mb-2">Full Name *</label>
            <Input
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="John Doe"
              required
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#252460] mb-2">Position *</label>
              <select
                value={formData.position}
                onChange={(e) => setFormData({ ...formData, position: e.target.value as any })}
                className="w-full px-3 py-2 border border-[#252460]/30 rounded-md bg-[#f5f5f7] text-[#252460] focus:outline-none focus:ring-2 focus:ring-[#252460]/50"
                required
              >
                <option value="executive">Executive Board</option>
                <option value="director">Director</option>
                <option value="member">Member</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#252460] mb-2">Role/Title *</label>
              <Input
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                placeholder="President, Events Director, etc."
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#252460] mb-2">Department</label>
            <Input
              value={formData.department}
              onChange={(e) => setFormData({ ...formData, department: e.target.value })}
              placeholder="CSE, EEE, ME, etc."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#252460] mb-2">Profile Photo URL *</label>
            <Input
              type="url"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              placeholder="https://example.com/photo.jpg"
              required
            />
            {formData.image && (
              <div className="mt-2 flex justify-center">
                <img
                  src={formData.image}
                  alt="Preview"
                  className="w-24 h-24 rounded-full object-cover ring-2 ring-[#252460]/20"
                />
              </div>
            )}
          </div>

          {formData.position === 'executive' && (
            <div>
              <label className="block text-sm font-medium text-[#252460] mb-2">Description (Executive Only)</label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Brief bio or description for executive board members..."
                rows={3}
              />
            </div>
          )}

          <div className="border-t border-[#252460]/20 pt-4">
            <h3 className="text-lg font-semibold text-[#252460] mb-3">Contact & Social Media</h3>

            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-[#252460] mb-2">Email</label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@austcdc.edu"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#252460] mb-2">LinkedIn URL</label>
                <Input
                  type="url"
                  value={formData.linkedin}
                  onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                  placeholder="https://linkedin.com/in/johndoe"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#252460] mb-2">Facebook URL</label>
                <Input
                  type="url"
                  value={formData.facebook}
                  onChange={(e) => setFormData({ ...formData, facebook: e.target.value })}
                  placeholder="https://facebook.com/johndoe"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#252460] mb-2">Instagram URL</label>
                <Input
                  type="url"
                  value={formData.instagram}
                  onChange={(e) => setFormData({ ...formData, instagram: e.target.value })}
                  placeholder="https://instagram.com/johndoe"
                />
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="bg-[#252460] hover:bg-[#252460]/90 text-white px-8">
              {member ? 'Update Member' : 'Add Member'}
            </Button>
          </div>
        </form>
      </Card>
    </motion.div>
  );
}
