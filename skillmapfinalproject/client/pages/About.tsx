import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Target, 
  Users, 
  Award, 
  Heart,
  Brain,
  Rocket,
  Globe,
  Lightbulb,
  TrendingUp,
  Star,
  CheckCircle
} from 'lucide-react';

export default function About() {
  const stats = [
    { value: '50K+', label: 'Career Roadmaps Created', icon: Target },
    { value: '95%', label: 'Success Rate', icon: TrendingUp },
    { value: '200+', label: 'Career Paths', icon: Rocket },
    { value: '30+', label: 'Industries Covered', icon: Globe }
  ];

  const team = [
    {
      name: 'Raj Sharma',
      role: 'CEO & Co-founder',
      bio: 'Former Head of Product at Google, passionate about democratizing career guidance.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
      linkedin: '#'
    },
    {
      name: 'Arjun Patel',
      role: 'CTO & Co-founder',
      bio: 'AI researcher with 10+ years experience in machine learning and career analytics.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
      linkedin: '#'
    },
    {
      name: 'Dr. Vikram Gupta',
      role: 'Head of Career Science',
      bio: 'Industrial psychologist specializing in career development and workforce trends.',
      image: 'https://images.unsplash.com/photo-1600486913747-55e5470d6f40?w=400&h=400&fit=crop&crop=face',
      linkedin: '#'
    },
    {
      name: 'Rohit Singh',
      role: 'Head of Engineering',
      bio: 'Full-stack engineer focused on building scalable AI-powered platforms.',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face',
      linkedin: '#'
    }
  ];

  const values = [
    {
      icon: Heart,
      title: 'Human-Centered',
      description: 'We believe technology should serve people, not the other way around.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Constantly pushing boundaries to create better career experiences.'
    },
    {
      icon: CheckCircle,
      title: 'Integrity',
      description: 'Transparent, honest guidance that truly serves our users best interests.'
    },
    {
      icon: Globe,
      title: 'Accessibility',
      description: 'Making quality career guidance available to everyone, everywhere.'
    }
  ];

  const timeline = [
    {
      year: '2022',
      title: 'Founded',
      description: 'Skillmap AI was born from a vision to democratize career guidance.'
    },
    {
      year: '2023',
      title: 'AI Launch',
      description: 'Released our first AI-powered career roadmap generator.'
    },
    {
      year: '2024',
      title: 'Growth',
      description: 'Reached 50,000+ users and expanded to 30+ industries.'
    },
    {
      year: 'Future',
      title: 'Global Impact',
      description: 'Building the worlds most comprehensive career guidance platform.'
    }
  ];

  return (
    <div className="pt-8 pb-16">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <div className="p-4 bg-gradient-to-r from-brand-600 to-teal-400 rounded-3xl shadow-lg">
              <Brain className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6">
            About <span className="bg-gradient-to-r from-brand-600 to-teal-400 bg-clip-text text-transparent">
              Skillmap AI
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            We're on a mission to democratize career guidance and help everyone discover their path to professional success through the power of artificial intelligence.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="py-8">
                <div className="flex items-center justify-center mb-4">
                  <div className="p-3 bg-gradient-to-r from-brand-600 to-teal-400 rounded-2xl">
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Mission */}
        <div className="mb-20">
          <Card className="shadow-2xl border-0 bg-gradient-to-r from-brand-50 to-teal-50">
            <CardContent className="p-12 text-center">
              <Target className="h-16 w-16 text-brand-600 mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed">
                To bridge the gap between talent and opportunity by providing personalized, 
                AI-driven career guidance that adapts to each individual's unique background, 
                interests, and goals. We believe everyone deserves access to expert career 
                advice that helps them unlock their full potential.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Values */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center shadow-lg border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-shadow">
                <CardContent className="py-8">
                  <div className="flex items-center justify-center mb-4">
                    <div className="p-3 bg-gradient-to-r from-brand-600 to-teal-400 rounded-2xl">
                      <value.icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Journey</h2>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-1 h-full bg-gradient-to-b from-brand-600 to-teal-400 rounded-full"></div>
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-gradient-to-r from-brand-600 to-teal-400 rounded-full border-4 border-white shadow-lg"></div>
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                    <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
                      <CardContent className="p-6">
                        <Badge variant="secondary" className="mb-3 bg-brand-50 text-brand-700">
                          {item.year}
                        </Badge>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                        <p className="text-gray-600">{item.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="shadow-lg border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-shadow group">
                <CardContent className="p-6 text-center">
                  <div className="relative mb-6">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-24 h-24 rounded-full mx-auto object-cover group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-brand-600/20 to-teal-400/20 group-hover:opacity-100 opacity-0 transition-opacity"></div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-brand-600 font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Card className="shadow-2xl border-0 bg-gradient-to-r from-brand-600 to-teal-400">
            <CardContent className="py-12 px-8">
              <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Your Journey?</h2>
              <p className="text-brand-100 text-lg mb-8 max-w-2xl mx-auto">
                Join thousands of professionals who have transformed their careers with Skillmap AI
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-white text-brand-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
                  Create Your Roadmap
                </button>
                <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors">
                  Learn More
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
