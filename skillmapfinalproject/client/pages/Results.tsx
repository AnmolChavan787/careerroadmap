import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useApp, CareerRoadmap, RoadmapStep } from '../context/AppContext';
import { 
  ArrowLeft, 
  Clock, 
  Target, 
  BookOpen, 
  Video, 
  FileText, 
  ExternalLink, 
  ChevronDown, 
  ChevronRight,
  Sparkles,
  TrendingUp,
  CheckCircle2
} from 'lucide-react';

export default function Results() {
  const navigate = useNavigate();
  const { state, dispatch } = useApp();
  const [expandedSteps, setExpandedSteps] = useState<Set<string>>(new Set());
  const [loadingProgress, setLoadingProgress] = useState(0);

  // Check for pending roadmap data and load it
  useEffect(() => {
    const pendingData = sessionStorage.getItem('pendingRoadmapData');
    if (pendingData && !state.userData) {
      try {
        const userData = JSON.parse(pendingData);
        dispatch({ type: 'SET_USER_DATA', payload: userData });
        dispatch({ type: 'SET_GENERATING', payload: true });
        sessionStorage.removeItem('pendingRoadmapData');
      } catch (error) {
        console.error('Failed to parse pending roadmap data:', error);
        sessionStorage.removeItem('pendingRoadmapData');
      }
    }
  }, [dispatch, state.userData]);

  // Mock AI generation simulation
  useEffect(() => {
    if (state.isGenerating && state.userData) {
      const interval = setInterval(() => {
        setLoadingProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            // Generate mock roadmap
            const mockRoadmap: CareerRoadmap = generateMockRoadmap(state.userData!);
            dispatch({ type: 'SET_ROADMAP', payload: mockRoadmap });
            return 100;
          }
          return prev + Math.random() * 15 + 5;
        });
      }, 200);

      return () => clearInterval(interval);
    }
  }, [state.isGenerating, state.userData, dispatch]);

  // Redirect if no user data
  useEffect(() => {
    if (!state.userData && !state.isGenerating) {
      navigate('/');
    }
  }, [state.userData, state.isGenerating, navigate]);

  const toggleStep = (stepId: string) => {
    setExpandedSteps(prev => {
      const newSet = new Set(prev);
      if (newSet.has(stepId)) {
        newSet.delete(stepId);
      } else {
        newSet.add(stepId);
      }
      return newSet;
    });
  };

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'course': return <BookOpen className="h-4 w-4" />;
      case 'video': return <Video className="h-4 w-4" />;
      case 'book': return <FileText className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  if (state.isGenerating) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-md mx-4">
          <CardHeader className="text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="p-3 bg-gradient-to-r from-brand-600 to-teal-400 rounded-full shadow-lg animate-pulse">
                <Sparkles className="h-8 w-8 text-white" />
              </div>
            </div>
            <CardTitle className="text-2xl">Generating Your Roadmap</CardTitle>
            <CardDescription>Our AI is analyzing your profile and creating a personalized career path...</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Progress value={loadingProgress} className="h-3" />
            <p className="text-center text-sm text-gray-600">
              {loadingProgress < 30 && "Analyzing your interests and skills..."}
              {loadingProgress >= 30 && loadingProgress < 60 && "Matching you with career opportunities..."}
              {loadingProgress >= 60 && loadingProgress < 90 && "Building your learning pathway..."}
              {loadingProgress >= 90 && "Finalizing recommendations..."}
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!state.roadmap) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-md mx-4">
          <CardContent className="text-center py-8">
            <p>No roadmap generated. Please try again.</p>
            <Button onClick={() => navigate('/')} className="mt-4">
              Go Back
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/')}
            className="mb-4 hover:bg-brand-50"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Start New Roadmap
          </Button>
          
          <div className="bg-white rounded-2xl shadow-lg border p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-4xl font-bold text-gray-900 mb-2">
                  Your <span className="bg-gradient-to-r from-brand-600 to-teal-400 bg-clip-text text-transparent">
                    {state.roadmap.careerField}
                  </span> Roadmap
                </h1>
                <p className="text-lg text-gray-600 max-w-3xl">
                  {state.roadmap.overview}
                </p>
              </div>
              <div className="text-right">
                <div className="flex items-center text-brand-600 mb-2">
                  <Clock className="mr-2 h-5 w-5" />
                  <span className="font-semibold">{state.roadmap.totalTimeline}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Target className="mr-2 h-4 w-4" />
                  <span>{state.roadmap.steps.length} Learning Steps</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-brand-50 to-teal-50 rounded-xl">
              <div className="flex items-center">
                <TrendingUp className="mr-3 h-6 w-6 text-brand-600" />
                <div>
                  <p className="font-semibold text-gray-900">Based on your profile</p>
                  <p className="text-sm text-gray-600">
                    {state.userData?.educationLevel} • {state.userData?.interests.length} interests • {state.userData?.skills.length} skills
                  </p>
                </div>
              </div>
              <Button variant="outline" className="border-brand-200 text-brand-700 hover:bg-brand-50">
                Customize Path
              </Button>
            </div>
          </div>
        </div>

        {/* Roadmap Steps */}
        <div className="space-y-6">
          {state.roadmap.steps.map((step, index) => (
            <Card key={step.id} className="shadow-lg border-0 bg-white overflow-hidden">
              <Collapsible
                open={expandedSteps.has(step.id)}
                onOpenChange={() => toggleStep(step.id)}
              >
                <CollapsibleTrigger asChild>
                  <CardHeader className="cursor-pointer hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-brand-600 to-teal-400 flex items-center justify-center text-white font-bold text-lg">
                            {index + 1}
                          </div>
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-xl text-gray-900 mb-1">{step.title}</CardTitle>
                          <CardDescription className="text-base">{step.description}</CardDescription>
                          <div className="flex items-center mt-2 space-x-4">
                            <div className="flex items-center text-sm text-brand-600">
                              <Clock className="mr-1 h-4 w-4" />
                              {step.timeline}
                            </div>
                            <div className="flex flex-wrap gap-1">
                              {step.skills.slice(0, 3).map((skill) => (
                                <Badge key={skill} variant="secondary" className="text-xs bg-brand-50 text-brand-700">
                                  {skill}
                                </Badge>
                              ))}
                              {step.skills.length > 3 && (
                                <Badge variant="secondary" className="text-xs bg-gray-100 text-gray-600">
                                  +{step.skills.length - 3} more
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm" className="text-brand-600 hover:bg-brand-50">
                          <CheckCircle2 className="h-4 w-4 mr-1" />
                          Mark Complete
                        </Button>
                        {expandedSteps.has(step.id) ? (
                          <ChevronDown className="h-5 w-5 text-gray-400" />
                        ) : (
                          <ChevronRight className="h-5 w-5 text-gray-400" />
                        )}
                      </div>
                    </div>
                  </CardHeader>
                </CollapsibleTrigger>
                
                <CollapsibleContent>
                  <CardContent className="pt-0 pb-6">
                    <div className="ml-16 space-y-6">
                      {/* Skills to Learn */}
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">Skills You'll Develop</h4>
                        <div className="flex flex-wrap gap-2">
                          {step.skills.map((skill) => (
                            <Badge key={skill} variant="outline" className="border-brand-200 text-brand-700">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Resources */}
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">Recommended Resources</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {step.resources.map((resource, resIndex) => (
                            <div
                              key={resIndex}
                              className="flex items-center p-3 border rounded-lg hover:bg-gray-50 transition-colors group cursor-pointer"
                            >
                              <div className="flex-shrink-0 mr-3 text-gray-500">
                                {getResourceIcon(resource.type)}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-gray-900 truncate">{resource.title}</p>
                                <p className="text-sm text-gray-500 capitalize">{resource.type}</p>
                              </div>
                              <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-brand-600" />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </CollapsibleContent>
              </Collapsible>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <Card className="bg-gradient-to-r from-brand-50 to-teal-50 border-0">
            <CardContent className="py-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Ready to Start Your Journey?</h3>
              <p className="text-gray-600 mb-6">Take the first step towards your dream career today</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-gradient-to-r from-brand-600 to-teal-400 hover:from-brand-700 hover:to-teal-500">
                  Download as PDF
                </Button>
                <Button variant="outline" onClick={() => navigate('/')}>
                  Create Another Roadmap
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

// Mock roadmap generator
function generateMockRoadmap(userData: any): CareerRoadmap {
  const interests = userData.interests.join(', ');
  
  // Determine career field based on interests
  let careerField = "Technology";
  if (interests.toLowerCase().includes('design')) careerField = "UX/UI Design";
  else if (interests.toLowerCase().includes('data')) careerField = "Data Science";
  else if (interests.toLowerCase().includes('health')) careerField = "Healthcare Technology";
  else if (interests.toLowerCase().includes('business')) careerField = "Product Management";

  const steps: RoadmapStep[] = [
    {
      id: "1",
      title: "Foundation Building",
      description: "Master the fundamental concepts and tools essential for your career path.",
      timeline: "2-3 months",
      skills: ["Critical Thinking", "Problem Solving", "Communication", "Basic Tools"],
      resources: [
        { title: "Introduction to " + careerField, url: "#", type: "course" },
        { title: "Industry Overview Guide", url: "#", type: "article" },
        { title: "Essential Tools Bootcamp", url: "#", type: "video" },
        { title: "Career Handbook", url: "#", type: "book" }
      ]
    },
    {
      id: "2", 
      title: "Core Skills Development",
      description: "Develop the technical and soft skills that form the backbone of your chosen field.",
      timeline: "4-6 months",
      skills: ["Technical Proficiency", "Industry Knowledge", "Collaboration", "Project Management"],
      resources: [
        { title: "Advanced " + careerField + " Course", url: "#", type: "course" },
        { title: "Hands-on Projects", url: "#", type: "video" },
        { title: "Best Practices Guide", url: "#", type: "article" },
        { title: "Industry Standards", url: "#", type: "book" }
      ]
    },
    {
      id: "3",
      title: "Practical Application", 
      description: "Apply your knowledge through real-world projects and build a professional portfolio.",
      timeline: "3-4 months",
      skills: ["Portfolio Development", "Real-world Application", "Client Communication", "Quality Assurance"],
      resources: [
        { title: "Portfolio Building Workshop", url: "#", type: "course" },
        { title: "Project Case Studies", url: "#", type: "video" },
        { title: "Client Work Simulation", url: "#", type: "course" },
        { title: "Portfolio Examples", url: "#", type: "article" }
      ]
    },
    {
      id: "4",
      title: "Professional Growth",
      description: "Network with professionals, gain certifications, and prepare for career opportunities.",
      timeline: "2-3 months",
      skills: ["Networking", "Certification", "Interview Skills", "Professional Branding"],
      resources: [
        { title: "Professional Certification Prep", url: "#", type: "course" },
        { title: "Networking Strategies", url: "#", type: "article" },
        { title: "Interview Preparation", url: "#", type: "video" },
        { title: "Personal Branding Guide", url: "#", type: "book" }
      ]
    }
  ];

  return {
    careerField,
    overview: `A comprehensive path to becoming a ${careerField} professional, tailored to your ${userData.educationLevel} background and interests in ${interests}. This roadmap combines theoretical knowledge with practical application to prepare you for a successful career transition.`,
    totalTimeline: "12-16 months",
    steps
  };
}
