import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { 
  Check,
  X,
  Star,
  Zap,
  Crown,
  Users,
  Building,
  ArrowRight,
  Gift,
  Shield,
  Headphones,
  TrendingUp
} from 'lucide-react';

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    {
      name: 'Free',
      icon: Star,
      description: 'Perfect for getting started',
      price: { monthly: 0, annual: 0 },
      badge: null,
      popular: false,
      features: [
        { name: '1 Career Roadmap', included: true },
        { name: 'Basic AI Analysis', included: true },
        { name: 'Core Learning Resources', included: true },
        { name: 'Mobile Access', included: true },
        { name: 'Community Support', included: true },
        { name: 'Progress Tracking', included: false },
        { name: 'Priority Support', included: false },
        { name: 'Advanced Analytics', included: false },
        { name: 'Mentor Matching', included: false },
        { name: 'Custom Integrations', included: false }
      ],
      cta: 'Get Started Free',
      ctaVariant: 'outline' as const
    },
    {
      name: 'Pro',
      icon: Zap,
      description: 'For serious career builders',
      price: { monthly: 1999, annual: 1599 },
      badge: 'Most Popular',
      popular: true,
      features: [
        { name: 'Unlimited Roadmaps', included: true },
        { name: 'Advanced AI Analysis', included: true },
        { name: 'Premium Resources', included: true },
        { name: 'Mobile Access', included: true },
        { name: 'Priority Support', included: true },
        { name: 'Progress Tracking', included: true },
        { name: 'Market Insights', included: true },
        { name: 'Goal Setting Tools', included: true },
        { name: 'Mentor Matching', included: false },
        { name: 'Custom Integrations', included: false }
      ],
      cta: 'Start Pro Trial',
      ctaVariant: 'default' as const
    },
    {
      name: 'Expert',
      icon: Crown,
      description: 'For professionals and consultants',
      price: { monthly: 4999, annual: 3999 },
      badge: 'Best Value',
      popular: false,
      features: [
        { name: 'Everything in Pro', included: true },
        { name: 'Expert AI Models', included: true },
        { name: 'White-label Options', included: true },
        { name: 'API Access', included: true },
        { name: 'Mentor Matching', included: true },
        { name: 'Advanced Analytics', included: true },
        { name: 'Custom Branding', included: true },
        { name: 'Dedicated Support', included: true },
        { name: 'Team Collaboration', included: true },
        { name: 'Custom Integrations', included: true }
      ],
      cta: 'Go Expert',
      ctaVariant: 'default' as const
    }
  ];

  const enterpriseFeatures = [
    'Custom AI model training',
    'Dedicated account manager',
    'On-premise deployment',
    'Advanced security & compliance',
    'Custom integrations & API',
    'Bulk user management',
    'Advanced reporting & analytics',
    '24/7 priority support'
  ];

  const faqs = [
    {
      question: 'Can I switch plans anytime?',
      answer: 'Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, PayPal, and wire transfers for enterprise accounts.'
    },
    {
      question: 'Is there a free trial?',
      answer: 'Yes! All paid plans come with a 14-day free trial. No credit card required to start.'
    },
    {
      question: 'Do you offer refunds?',
      answer: 'We offer a 30-day money-back guarantee if you\'re not satisfied with our service.'
    },
    {
      question: 'Can I cancel anytime?',
      answer: 'Absolutely! You can cancel your subscription at any time from your account settings.'
    }
  ];

  return (
    <div className="pt-8 pb-16">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="text-center">
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6">
            Simple, <span className="bg-gradient-to-r from-brand-600 to-teal-400 bg-clip-text text-transparent">
              Transparent
            </span> Pricing
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Choose the perfect plan for your career journey. Start free and upgrade as you grow.
          </p>
          
          {/* Billing Toggle */}
          <div className="flex items-center justify-center space-x-4 mb-8">
            <span className={`font-medium ${!isAnnual ? 'text-gray-900' : 'text-gray-500'}`}>
              Monthly
            </span>
            <Switch 
              checked={isAnnual} 
              onCheckedChange={setIsAnnual}
              className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-brand-600 data-[state=checked]:to-teal-400"
            />
            <span className={`font-medium ${isAnnual ? 'text-gray-900' : 'text-gray-500'}`}>
              Annual
            </span>
            {isAnnual && (
              <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                <Gift className="h-3 w-3 mr-1" />
                Save 20%
              </Badge>
            )}
          </div>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative shadow-xl border-0 bg-white/80 backdrop-blur-sm hover:shadow-2xl transition-shadow ${
                plan.popular ? 'ring-2 ring-brand-500 scale-105' : ''
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-gradient-to-r from-brand-600 to-teal-400 text-white px-4 py-1">
                    {plan.badge}
                  </Badge>
                </div>
              )}
              
              <CardHeader className="text-center pb-8 pt-8">
                <div className="flex items-center justify-center mb-4">
                  <div className={`p-3 rounded-2xl ${
                    plan.popular 
                      ? 'bg-gradient-to-r from-brand-600 to-teal-400' 
                      : 'bg-gray-100'
                  }`}>
                    <plan.icon className={`h-8 w-8 ${plan.popular ? 'text-white' : 'text-gray-600'}`} />
                  </div>
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900">{plan.name}</CardTitle>
                <CardDescription className="text-gray-600">{plan.description}</CardDescription>
                
                <div className="mt-6">
                  <div className="flex items-baseline justify-center">
                    <span className="text-5xl font-bold text-gray-900">
                      ₹{isAnnual ? plan.price.annual : plan.price.monthly}
                    </span>
                    <span className="text-xl text-gray-500 ml-1">
                      {plan.price.monthly === 0 ? '' : '/month'}
                    </span>
                  </div>
                  {isAnnual && plan.price.monthly > 0 && (
                    <p className="text-sm text-gray-500 mt-1">
                      ₹{plan.price.monthly}/month billed annually
                    </p>
                  )}
                </div>
              </CardHeader>
              
              <CardContent className="px-6 pb-8">
                <Button 
                  className={`w-full mb-6 ${
                    plan.popular 
                      ? 'bg-gradient-to-r from-brand-600 to-teal-400 hover:from-brand-700 hover:to-teal-500' 
                      : plan.ctaVariant === 'outline' 
                        ? 'border-2 border-brand-600 text-brand-600 hover:bg-brand-50' 
                        : 'bg-gray-900 hover:bg-gray-800'
                  }`}
                  variant={plan.ctaVariant}
                >
                  {plan.cta}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                
                <ul className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center">
                      {feature.included ? (
                        <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                      ) : (
                        <X className="h-5 w-5 text-gray-300 mr-3 flex-shrink-0" />
                      )}
                      <span className={`text-sm ${feature.included ? 'text-gray-700' : 'text-gray-400'}`}>
                        {feature.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Enterprise Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <Card className="shadow-2xl border-0 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
          <CardContent className="p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center mb-6">
                  <Building className="h-12 w-12 text-teal-400 mr-4" />
                  <div>
                    <h2 className="text-3xl font-bold mb-2">Enterprise</h2>
                    <p className="text-gray-300">For large organizations and institutions</p>
                  </div>
                </div>
                <p className="text-gray-300 text-lg mb-8">
                  Custom solutions designed for enterprises that need advanced features, 
                  security, and dedicated support.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button className="bg-teal-400 text-gray-900 hover:bg-teal-300 font-semibold">
                    Contact Sales
                  </Button>
                  <Button variant="outline" className="border-gray-400 text-gray-300 hover:bg-gray-800">
                    Schedule Demo
                  </Button>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-6">Enterprise Features</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {enterpriseFeatures.map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <Check className="h-4 w-4 text-teal-400 mr-3 flex-shrink-0" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Trust Indicators */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="text-center shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="py-8">
              <Shield className="h-12 w-12 text-brand-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Secure & Compliant</h3>
              <p className="text-gray-600 text-sm">SOC 2 certified with enterprise-grade security</p>
            </CardContent>
          </Card>
          <Card className="text-center shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="py-8">
              <Headphones className="h-12 w-12 text-brand-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">24/7 Support</h3>
              <p className="text-gray-600 text-sm">Expert support whenever you need it</p>
            </CardContent>
          </Card>
          <Card className="text-center shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="py-8">
              <TrendingUp className="h-12 w-12 text-brand-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Proven Results</h3>
              <p className="text-gray-600 text-sm">95% of users advance their careers within 6 months</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <Card key={index} className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Final CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="shadow-2xl border-0 bg-gradient-to-r from-brand-600 to-teal-400">
          <CardContent className="py-16 px-8 text-center">
            <h2 className="text-4xl font-bold text-white mb-4">Ready to Transform Your Career?</h2>
            <p className="text-brand-100 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of professionals who have accelerated their careers with Skillmap AI
            </p>
            <Button className="bg-white text-brand-600 hover:bg-gray-50 px-8 py-3 text-lg font-semibold">
              Start Your Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <p className="text-brand-200 text-sm mt-4">No credit card required • 14-day free trial</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
