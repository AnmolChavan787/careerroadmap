import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Brain,
  Target,
  TrendingUp,
  Users,
  BookOpen,
  Calendar,
  BarChart3,
  Zap,
  Shield,
  Globe,
  Smartphone,
  Cpu,
  CheckCircle,
  ArrowRight,
  Star,
  Clock,
  Award,
  Lightbulb
} from 'lucide-react';

export default function Features() {
  const mainFeatures = [
    {
      icon: Brain,
      title: 'AI-Powered Analysis',
      description: 'Advanced machine learning algorithms analyze your skills, interests, and goals to create personalized career recommendations.',
      benefits: ['Deep skill assessment', 'Interest mapping', 'Goal alignment', 'Continuous learning']
    },
    {
      icon: Target,
      title: 'Personalized Roadmaps',
      description: 'Get step-by-step career paths tailored to your unique background and aspirations.',
      benefits: ['Custom learning paths', 'Milestone tracking', 'Progress monitoring', 'Flexible timelines']
    },
    {
      icon: TrendingUp,
      title: 'Industry Insights',
      description: 'Stay ahead with real-time job market data and emerging skill requirements.',
      benefits: ['Market trends', 'Salary insights', 'Skill demand', 'Career growth']
    },
    {
      icon: BookOpen,
      title: 'Learning Resources',
      description: 'Curated courses, articles, and materials from top providers worldwide.',
      benefits: ['Quality content', 'Multiple formats', 'Expert curation', 'Progress tracking']
    }
  ];

  const additionalFeatures = [
    {
      icon: Calendar,
      title: 'Timeline Planning',
      description: 'Smart scheduling that fits learning into your busy life'
    },
    {
      icon: BarChart3,
      title: 'Progress Analytics',
      description: 'Detailed insights into your career development journey'
    },
    {
      icon: Users,
      title: 'Mentor Matching',
      description: 'Connect with industry experts for guidance and support'
    },
    {
      icon: Zap,
      title: 'Quick Assessments',
      description: 'Fast skill evaluations to identify gaps and strengths'
    },
    {
      icon: Shield,
      title: 'Privacy First',
      description: 'Your data is secure and never shared without consent'
    },
    {
      icon: Globe,
      title: 'Global Opportunities',
      description: 'Explore career paths across different countries and cultures'
    },
    {
      icon: Smartphone,
      title: 'Mobile Optimized',
      description: 'Learn and track progress on any device, anywhere'
    },
    {
      icon: Award,
      title: 'Certification Paths',
      description: 'Clear guidance on valuable certifications and credentials'
    }
  ];

  const comparisonFeatures = [
    { feature: 'AI-Powered Recommendations', skillmap: true, traditional: false },
    { feature: 'Personalized Learning Paths', skillmap: true, traditional: false },
    { feature: 'Real-time Market Data', skillmap: true, traditional: false },
    { feature: 'Progress Tracking', skillmap: true, traditional: true },
    { feature: 'Resource Curation', skillmap: true, traditional: true },
    { feature: 'Continuous Updates', skillmap: true, traditional: false },
    { feature: 'Mobile Experience', skillmap: true, traditional: false },
    { feature: 'Industry Expertise', skillmap: true, traditional: true }
  ];

  const stats = [
    { value: '99%', label: 'Accuracy Rate', description: 'in career matching' },
    { value: '50%', label: 'Faster', description: 'than traditional methods' },
    { value: '200+', label: 'Career Paths', description: 'across all industries' },
    { value: '24/7', label: 'Availability', description: 'anytime, anywhere' }
  ];

  return (
    <div className="pt-8 pb-16">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center">
          <div className="flex items-center justify-center mb-6">
            <div className="p-4 bg-gradient-to-r from-brand-600 to-teal-400 rounded-3xl shadow-lg">
              <Cpu className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6">
            Powerful <span className="bg-gradient-to-r from-brand-600 to-teal-400 bg-clip-text text-transparent">
              AI Features
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Discover how our cutting-edge artificial intelligence transforms career guidance 
            into a personalized, data-driven experience that adapts to your unique journey.
          </p>
          <div className="flex items-center justify-center space-x-8 text-sm text-gray-500">
            <div className="flex items-center">
              <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
              No Setup Required
            </div>
            <div className="flex items-center">
              <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
              Instant Results
            </div>
            <div className="flex items-center">
              <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
              Always Updated
            </div>
          </div>
        </div>
      </div>

      {/* Main Features */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Core Features</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {mainFeatures.map((feature, index) => (
            <Card key={index} className="shadow-xl border-0 bg-white/80 backdrop-blur-sm hover:shadow-2xl transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-gradient-to-r from-brand-600 to-teal-400 rounded-2xl">
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl text-gray-900">{feature.title}</CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-lg text-gray-600 mb-6">
                  {feature.description}
                </CardDescription>
                <div className="grid grid-cols-2 gap-3">
                  {feature.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="bg-gradient-to-r from-brand-600 to-teal-400 py-16 mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Proven Results</h2>
            <p className="text-brand-100 text-lg">Numbers that speak for themselves</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-brand-100 font-semibold">{stat.label}</div>
                <div className="text-brand-200 text-sm">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Additional Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Everything You Need</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {additionalFeatures.map((feature, index) => (
            <Card key={index} className="shadow-lg border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-shadow group">
              <CardContent className="p-6 text-center">
                <div className="flex items-center justify-center mb-4">
                  <div className="p-3 bg-gradient-to-r from-brand-600 to-teal-400 rounded-2xl group-hover:scale-110 transition-transform">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Comparison Table */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Why Choose Skillmap AI?</h2>
        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm overflow-hidden">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-brand-50 to-teal-50">
                  <tr>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">Feature</th>
                    <th className="text-center py-4 px-6 font-semibold text-brand-600">Skillmap AI</th>
                    <th className="text-center py-4 px-6 font-semibold text-gray-600">Traditional Methods</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((item, index) => (
                    <tr key={index} className="border-t border-gray-100">
                      <td className="py-4 px-6 text-gray-900">{item.feature}</td>
                      <td className="py-4 px-6 text-center">
                        {item.skillmap ? (
                          <CheckCircle className="h-5 w-5 text-green-500 mx-auto" />
                        ) : (
                          <div className="w-5 h-5 rounded-full bg-gray-200 mx-auto"></div>
                        )}
                      </td>
                      <td className="py-4 px-6 text-center">
                        {item.traditional ? (
                          <CheckCircle className="h-5 w-5 text-gray-400 mx-auto" />
                        ) : (
                          <div className="w-5 h-5 rounded-full bg-gray-200 mx-auto"></div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="shadow-2xl border-0 bg-gradient-to-r from-brand-600 to-teal-400">
          <CardContent className="py-16 px-8 text-center">
            <Lightbulb className="h-16 w-16 text-white mx-auto mb-6" />
            <h2 className="text-4xl font-bold text-white mb-4">Ready to Experience the Future?</h2>
            <p className="text-brand-100 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of professionals who have transformed their careers with our AI-powered platform
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-white text-brand-600 hover:bg-gray-50 px-8 py-3 text-lg font-semibold">
                Start Your Free Roadmap
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" className="border-2 border-white text-white hover:bg-white/10 px-8 py-3 text-lg font-semibold">
                Watch Demo
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
