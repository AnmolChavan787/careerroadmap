import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useApp, UserData } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { MapPin, Target, TrendingUp, Brain, Sparkles, ArrowRight, Loader2 } from 'lucide-react';

export default function Index() {
  const navigate = useNavigate();
  const { dispatch } = useApp();
  const { state: authState } = useAuth();
  const [formData, setFormData] = useState<UserData>({
    educationLevel: '',
    interests: [],
    skills: [],
    experience: '',
  });
  const [interestInput, setInterestInput] = useState('');
  const [skillInput, setSkillInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const educationLevels = [
    'High School',
    'Some College',
    'Bachelor\'s Degree',
    'Master\'s Degree',
    'PhD',
    'Bootcamp/Certification',
    'Self-taught'
  ];

  const addInterest = () => {
    if (interestInput.trim() && !formData.interests.includes(interestInput.trim())) {
      setFormData(prev => ({
        ...prev,
        interests: [...prev.interests, interestInput.trim()]
      }));
      setInterestInput('');
    }
  };

  const removeInterest = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.filter(i => i !== interest)
    }));
  };

  const addSkill = () => {
    if (skillInput.trim() && !formData.skills.includes(skillInput.trim())) {
      setFormData(prev => ({
        ...prev,
        skills: [...prev.skills, skillInput.trim()]
      }));
      setSkillInput('');
    }
  };

  const removeSkill = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s !== skill)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.educationLevel || formData.interests.length === 0) {
      return;
    }

    // Check if user is authenticated
    if (!authState.isAuthenticated) {
      // Store form data in sessionStorage and redirect to signup
      sessionStorage.setItem('pendingRoadmapData', JSON.stringify(formData));
      navigate('/signup', { state: { from: { pathname: '/results' } } });
      return;
    }

    setIsSubmitting(true);

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 1500));

    dispatch({ type: 'SET_USER_DATA', payload: formData });
    dispatch({ type: 'SET_GENERATING', payload: true });
    navigate('/results');
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-600/10 to-teal-400/10" />
        <div className="relative max-w-7xl mx-auto px-4 py-20 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-6">
              <div className="p-3 bg-gradient-to-r from-brand-600 to-teal-400 rounded-2xl shadow-lg">
                <Brain className="h-10 w-10 text-white" />
              </div>
            </div>
            <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6">
              <span className="bg-gradient-to-r from-brand-600 to-teal-400 bg-clip-text text-transparent">
                Skillmap AI
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Discover your personalized career roadmap powered by AI. Input your education, interests, and skills to get a tailored path to your dream career.
            </p>
            <div className="flex items-center justify-center space-x-8 text-sm text-gray-500">
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-2 text-brand-600" />
                Career Navigation
              </div>
              <div className="flex items-center">
                <Target className="h-4 w-4 mr-2 text-brand-600" />
                Personalized Paths
              </div>
              <div className="flex items-center">
                <TrendingUp className="h-4 w-4 mr-2 text-brand-600" />
                Growth Tracking
              </div>
            </div>
          </div>

          {/* Social Proof */}
        <div className="text-center mb-12">
          <p className="text-gray-600 mb-4">Trusted by professionals at</p>
          <div className="flex items-center justify-center space-x-8 opacity-60">
            <div className="text-2xl font-bold text-gray-400">Google</div>
            <div className="text-2xl font-bold text-gray-400">Microsoft</div>
            <div className="text-2xl font-bold text-gray-400">Apple</div>
            <div className="text-2xl font-bold text-gray-400">Netflix</div>
            <div className="text-2xl font-bold text-gray-400">Amazon</div>
          </div>
        </div>

        {/* Main Form */}
        <Card id="roadmap-form" className="max-w-4xl mx-auto shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="text-center pb-8">
            <CardTitle className="text-3xl font-bold text-gray-900 mb-2">
              Build Your Career Roadmap
            </CardTitle>
            <CardDescription className="text-lg text-gray-600">
              Tell us about yourself and let AI create your personalized learning journey
            </CardDescription>
          </CardHeader>
            <CardContent className="space-y-8">
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Education Level */}
                <div className="space-y-3">
                  <Label htmlFor="education" className="text-lg font-semibold text-gray-900">
                    Education Level
                  </Label>
                  <Select value={formData.educationLevel} onValueChange={(value) => setFormData(prev => ({ ...prev, educationLevel: value }))}>
                    <SelectTrigger className="h-12 text-lg">
                      <SelectValue placeholder="Select your education level" />
                    </SelectTrigger>
                    <SelectContent>
                      {educationLevels.map((level) => (
                        <SelectItem key={level} value={level} className="text-lg py-3">
                          {level}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Interests */}
                <div className="space-y-3">
                  <Label htmlFor="interests" className="text-lg font-semibold text-gray-900">
                    Interests & Passions
                  </Label>
                  <div className="flex space-x-2">
                    <Input
                      value={interestInput}
                      onChange={(e) => setInterestInput(e.target.value)}
                      placeholder="e.g., Technology, Design, Healthcare..."
                      className="h-12 text-lg flex-1"
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addInterest())}
                    />
                    <Button type="button" onClick={addInterest} variant="outline" className="h-12 px-6">
                      Add
                    </Button>
                  </div>
                  {formData.interests.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {formData.interests.map((interest) => (
                        <Badge
                          key={interest}
                          variant="secondary"
                          className="px-3 py-1 text-sm bg-brand-50 text-brand-700 hover:bg-brand-100 cursor-pointer"
                          onClick={() => removeInterest(interest)}
                        >
                          {interest} ×
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>

                {/* Skills */}
                <div className="space-y-3">
                  <Label htmlFor="skills" className="text-lg font-semibold text-gray-900">
                    Current Skills
                  </Label>
                  <div className="flex space-x-2">
                    <Input
                      value={skillInput}
                      onChange={(e) => setSkillInput(e.target.value)}
                      placeholder="e.g., JavaScript, Project Management, Data Analysis..."
                      className="h-12 text-lg flex-1"
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                    />
                    <Button type="button" onClick={addSkill} variant="outline" className="h-12 px-6">
                      Add
                    </Button>
                  </div>
                  {formData.skills.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {formData.skills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="secondary"
                          className="px-3 py-1 text-sm bg-teal-50 text-teal-700 hover:bg-teal-100 cursor-pointer"
                          onClick={() => removeSkill(skill)}
                        >
                          {skill} ×
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>

                {/* Experience */}
                <div className="space-y-3">
                  <Label htmlFor="experience" className="text-lg font-semibold text-gray-900">
                    Tell us about your experience & goals (Optional)
                  </Label>
                  <Textarea
                    value={formData.experience}
                    onChange={(e) => setFormData(prev => ({ ...prev, experience: e.target.value }))}
                    placeholder="Share any relevant experience, career goals, or specific areas you'd like to focus on..."
                    className="min-h-24 text-lg resize-none"
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-6">
                  <Button
                  type="submit"
                  className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-brand-600 to-teal-400 hover:from-brand-700 hover:to-teal-500 shadow-lg"
                  disabled={!formData.educationLevel || formData.interests.length === 0 || isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      {authState.isAuthenticated ? 'Generating Your Roadmap...' : 'Redirecting...'}
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-5 w-5" />
                      {authState.isAuthenticated ? 'Generate My Career Roadmap' : 'Generate My Career Roadmap'}
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </>
                  )}
                </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Skillmap AI?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the future of career guidance with our advanced AI technology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="py-8">
                <div className="flex items-center justify-center mb-6">
                  <div className="p-4 bg-gradient-to-r from-brand-600 to-teal-400 rounded-3xl">
                    <Brain className="h-10 w-10 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">AI-Powered Analysis</h3>
                <p className="text-gray-600">
                  Advanced machine learning analyzes your profile to recommend the perfect career path
                </p>
              </CardContent>
            </Card>

            <Card className="text-center shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="py-8">
                <div className="flex items-center justify-center mb-6">
                  <div className="p-4 bg-gradient-to-r from-brand-600 to-teal-400 rounded-3xl">
                    <Target className="h-10 w-10 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Personalized Roadmaps</h3>
                <p className="text-gray-600">
                  Get step-by-step learning paths tailored to your unique goals and background
                </p>
              </CardContent>
            </Card>

            <Card className="text-center shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="py-8">
                <div className="flex items-center justify-center mb-6">
                  <div className="p-4 bg-gradient-to-r from-brand-600 to-teal-400 rounded-3xl">
                    <TrendingUp className="h-10 w-10 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Industry Insights</h3>
                <p className="text-gray-600">
                  Real-time job market data and emerging skill requirements to stay ahead
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Success Stories</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how Skillmap AI has transformed careers across industries
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  {[1,2,3,4,5].map(i => (
                    <span key={i} className="text-yellow-400 text-xl">★</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">
                  "Skillmap AI helped me transition from marketing to data science in just 8 months.
                  The personalized roadmap was exactly what I needed!"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-brand-600 to-teal-400 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    SJ
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Sarah Johnson</div>
                    <div className="text-gray-600 text-sm">Data Scientist at Netflix</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  {[1,2,3,4,5].map(i => (
                    <span key={i} className="text-yellow-400 text-xl">★</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">
                  "The AI recommendations were spot-on. I discovered opportunities I never knew existed
                  and landed my dream job as a UX designer."
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-brand-600 to-teal-400 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    MC
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Mike Chen</div>
                    <div className="text-gray-600 text-sm">Senior UX Designer at Google</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  {[1,2,3,4,5].map(i => (
                    <span key={i} className="text-yellow-400 text-xl">★</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">
                  "As a career changer in my 40s, I was worried it was too late. Skillmap AI gave me
                  confidence and a clear path forward."
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-brand-600 to-teal-400 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    LR
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Linda Rodriguez</div>
                    <div className="text-gray-600 text-sm">Product Manager at Microsoft</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-20 bg-gradient-to-r from-brand-600 to-teal-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center text-white">
            <div>
              <div className="text-4xl font-bold mb-2">50K+</div>
              <div className="text-brand-100">Career Roadmaps</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">95%</div>
              <div className="text-brand-100">Success Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">200+</div>
              <div className="text-brand-100">Career Paths</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-brand-100">AI Support</div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="py-20 bg-white/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Everything you need to know about Skillmap AI
            </p>
          </div>

          <div className="space-y-6">
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  How accurate are the AI recommendations?
                </h3>
                <p className="text-gray-600">
                  Our AI has a 95% accuracy rate based on user feedback and successful career transitions.
                  We continuously improve our algorithms using real-world outcomes.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Is Skillmap AI suitable for career changers?
                </h3>
                <p className="text-gray-600">
                  Absolutely! Our platform is designed specifically for career transitions.
                  We help you identify transferable skills and create bridges to new industries.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  How long does it take to see results?
                </h3>
                <p className="text-gray-600">
                  Most users start seeing opportunities within 2-3 months of following their roadmap.
                  Complete career transitions typically take 6-12 months.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Ready to Transform Your Career?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of professionals who have already started their journey with Skillmap AI
          </p>
          <Button
            onClick={() => document.getElementById('roadmap-form')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-gradient-to-r from-brand-600 to-teal-400 hover:from-brand-700 hover:to-teal-500 px-8 py-4 text-lg font-semibold"
          >
            <Sparkles className="mr-2 h-5 w-5" />
            Get Started Free
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
