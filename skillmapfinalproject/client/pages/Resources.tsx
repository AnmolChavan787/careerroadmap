import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  BookOpen,
  Search,
  Calendar,
  Clock,
  User,
  TrendingUp,
  Target,
  Brain,
  Users,
  Lightbulb,
  ArrowRight,
  Filter,
  Download,
  Play,
  FileText,
  Video,
  Podcast
} from 'lucide-react';

export default function Resources() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Career Growth', 'Tech Skills', 'Leadership', 'Industry Insights', 'AI & Future'];

  const featuredArticles = [
    {
      id: 1,
      title: 'The Future of Work: How AI is Reshaping Careers in 2024',
      excerpt: 'Explore how artificial intelligence is transforming job markets and what skills will be most valuable in the coming years.',
      author: 'Dr. Sarah Chen',
      date: '2024-01-15',
      readTime: '8 min read',
      category: 'AI & Future',
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=400&fit=crop',
      featured: true,
      type: 'article',
      downloadable: false
    },
    {
      id: 2,
      title: 'Building a Tech Career Without a Computer Science Degree',
      excerpt: 'Practical strategies and alternative pathways for breaking into technology careers without traditional education.',
      author: 'Marcus Rodriguez',
      date: '2024-01-12',
      readTime: '12 min read',
      category: 'Tech Skills',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop',
      featured: true,
      type: 'guide',
      downloadable: false
    },
    {
      id: 3,
      title: 'Leadership Skills That Matter in Remote Work',
      excerpt: 'Essential leadership qualities for managing distributed teams and driving results in virtual environments.',
      author: 'Emily Watson',
      date: '2024-01-10',
      readTime: '6 min read',
      category: 'Leadership',
      image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=400&fit=crop',
      featured: false,
      type: 'article',
      downloadable: false
    }
  ];

  const resources = [
    {
      id: 4,
      title: 'Complete Career Transition Roadmap',
      excerpt: 'Step-by-step guide for successfully changing careers, including timelines, skills assessment, and networking strategies.',
      author: 'Career Team',
      date: '2024-01-08',
      readTime: '15 min read',
      category: 'Career Growth',
      image: 'https://images.unsplash.com/photo-1552581234-26160f608093?w=600&h=400&fit=crop',
      featured: false,
      type: 'guide',
      downloadable: true
    },
    {
      id: 5,
      title: 'Mastering the Art of Salary Negotiation',
      excerpt: 'Research-backed techniques for negotiating better compensation packages and advancing your career.',
      author: 'James Kim',
      date: '2024-01-05',
      readTime: '10 min read',
      category: 'Career Growth',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop',
      featured: false,
      type: 'article',
      downloadable: false
    },
    {
      id: 6,
      title: 'Industry Spotlight: Healthcare Technology Careers',
      excerpt: 'Deep dive into the fastest-growing sector combining healthcare and technology innovation.',
      author: 'Dr. Sarah Chen',
      date: '2024-01-03',
      readTime: '8 min read',
      category: 'Industry Insights',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop',
      featured: false,
      type: 'video',
      downloadable: false
    },
    {
      id: 7,
      title: 'Building Your Personal Brand in Tech',
      excerpt: 'Strategies for establishing thought leadership and growing your professional network in technology.',
      author: 'Marcus Rodriguez',
      date: '2024-01-01',
      readTime: '7 min read',
      category: 'Tech Skills',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
      featured: false,
      type: 'podcast',
      downloadable: false
    },
    {
      id: 8,
      title: 'Data Science Career Paths: From Beginner to Expert',
      excerpt: 'Comprehensive overview of data science roles, required skills, and career progression strategies.',
      author: 'Emily Watson',
      date: '2023-12-28',
      readTime: '20 min read',
      category: 'Tech Skills',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
      featured: false,
      type: 'guide',
      downloadable: true
    }
  ];

  const allContent = [...featuredArticles, ...resources];
  
  const filteredContent = allContent.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return <Video className="h-4 w-4" />;
      case 'podcast': return <Podcast className="h-4 w-4" />;
      case 'guide': return <BookOpen className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'video': return 'bg-red-100 text-red-700';
      case 'podcast': return 'bg-purple-100 text-purple-700';
      case 'guide': return 'bg-blue-100 text-blue-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="pt-8 pb-16">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="text-center">
          <div className="flex items-center justify-center mb-6">
            <div className="p-4 bg-gradient-to-r from-brand-600 to-teal-400 rounded-3xl shadow-lg">
              <BookOpen className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6">
            Career <span className="bg-gradient-to-r from-brand-600 to-teal-400 bg-clip-text text-transparent">
              Resources
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Expert insights, practical guides, and actionable advice to accelerate your career growth. 
            Learn from industry leaders and stay ahead of the curve.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search articles, guides, and resources..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 h-12 text-lg"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className={selectedCategory === category ? 
                      "bg-gradient-to-r from-brand-600 to-teal-400 hover:from-brand-700 hover:to-teal-500" : 
                      "hover:bg-brand-50 hover:border-brand-200"
                    }
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Content */}
      {selectedCategory === 'All' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Featured Content</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredArticles.slice(0, 2).map((article) => (
              <Card key={article.id} className="group shadow-xl border-0 bg-white/80 backdrop-blur-sm hover:shadow-2xl transition-shadow overflow-hidden">
                <div className="relative">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className={`${getTypeColor(article.type)} flex items-center gap-1`}>
                      {getTypeIcon(article.type)}
                      {article.type}
                    </Badge>
                  </div>
                  {article.downloadable && (
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-green-100 text-green-700">
                        <Download className="h-3 w-3 mr-1" />
                        Download
                      </Badge>
                    </div>
                  )}
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-1" />
                      {article.author}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {new Date(article.date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {article.readTime}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-brand-600 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{article.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="border-brand-200 text-brand-700">
                      {article.category}
                    </Badge>
                    <Button variant="ghost" className="text-brand-600 hover:bg-brand-50">
                      Read More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* All Content Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            {selectedCategory === 'All' ? 'Latest Resources' : `${selectedCategory} Resources`}
          </h2>
          <div className="text-sm text-gray-500">
            {filteredContent.length} resources found
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredContent.map((item) => (
            <Card key={item.id} className="group shadow-lg border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-shadow overflow-hidden">
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3">
                  <Badge className={`${getTypeColor(item.type)} flex items-center gap-1 text-xs`}>
                    {getTypeIcon(item.type)}
                    {item.type}
                  </Badge>
                </div>
                {item.downloadable && (
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-green-100 text-green-700 text-xs">
                      <Download className="h-3 w-3 mr-1" />
                      PDF
                    </Badge>
                  </div>
                )}
              </div>
              <CardContent className="p-5">
                <div className="flex items-center space-x-3 text-xs text-gray-500 mb-2">
                  <div className="flex items-center">
                    <User className="h-3 w-3 mr-1" />
                    {item.author}
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-3 w-3 mr-1" />
                    {item.readTime}
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-brand-600 transition-colors line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{item.excerpt}</p>
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="border-brand-200 text-brand-700 text-xs">
                    {item.category}
                  </Badge>
                  <Button size="sm" variant="ghost" className="text-brand-600 hover:bg-brand-50">
                    {item.type === 'video' ? 'Watch' : item.type === 'podcast' ? 'Listen' : 'Read'}
                    <ArrowRight className="ml-1 h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredContent.length === 0 && (
          <div className="text-center py-16">
            <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No resources found</h3>
            <p className="text-gray-600">Try adjusting your search terms or filters.</p>
          </div>
        )}
      </div>

      {/* Newsletter CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <Card className="shadow-2xl border-0 bg-gradient-to-r from-brand-600 to-teal-400">
          <CardContent className="py-16 px-8 text-center">
            <Lightbulb className="h-16 w-16 text-white mx-auto mb-6" />
            <h2 className="text-4xl font-bold text-white mb-4">Stay Informed</h2>
            <p className="text-brand-100 text-lg mb-8 max-w-2xl mx-auto">
              Get the latest career insights and resources delivered to your inbox every week
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/70"
              />
              <Button className="bg-white text-brand-600 hover:bg-gray-50 font-semibold">
                Subscribe
              </Button>
            </div>
            <p className="text-brand-200 text-sm mt-4">Join 25,000+ professionals staying ahead of the curve</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
