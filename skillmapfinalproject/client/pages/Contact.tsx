import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  MessageCircle,
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  Headphones,
  Users,
  HelpCircle,
  Building,
  Twitter,
  Linkedin,
  Github
} from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: '',
    inquiryType: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const inquiryTypes = [
    'General Inquiry',
    'Sales & Pricing',
    'Technical Support',
    'Partnership',
    'Media & Press',
    'Careers',
    'Bug Report',
    'Feature Request'
  ];

  const contactMethods = [
    {
      icon: Mail,
      title: 'Email Us',
      description: 'Send us an email and we\'ll respond within 24 hours',
      contact: 'hello@skillmapai.com',
      action: 'mailto:hello@skillmapai.com'
    },
    {
      icon: Phone,
      title: 'Call Us',
      description: 'Speak with our team Monday to Friday, 9AM-6PM PST',
      contact: '+1 (555) 123-4567',
      action: 'tel:+15551234567'
    },
    {
      icon: MessageCircle,
      title: 'Live Chat',
      description: 'Chat with our support team in real-time',
      contact: 'Available 24/7',
      action: '#'
    }
  ];

  const offices = [
    {
      city: 'San Francisco',
      address: '123 Innovation Drive\nSan Francisco, CA 94105',
      timezone: 'PST (UTC-8)'
    },
    {
      city: 'New York',
      address: '456 Tech Avenue\nNew York, NY 10001',
      timezone: 'EST (UTC-5)'
    },
    {
      city: 'London',
      address: '789 Future Street\nLondon, UK EC2A 4DP',
      timezone: 'GMT (UTC+0)'
    }
  ];

  const faqCategories = [
    {
      icon: HelpCircle,
      title: 'General Questions',
      description: 'Common questions about our platform and services'
    },
    {
      icon: Headphones,
      title: 'Technical Support',
      description: 'Help with technical issues and troubleshooting'
    },
    {
      icon: Building,
      title: 'Enterprise Solutions',
      description: 'Information about our enterprise offerings'
    },
    {
      icon: Users,
      title: 'Account & Billing',
      description: 'Questions about your account and billing'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="pt-8 pb-16">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="text-center">
          <div className="flex items-center justify-center mb-6">
            <div className="p-4 bg-gradient-to-r from-brand-600 to-teal-400 rounded-3xl shadow-lg">
              <MessageCircle className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6">
            Get in <span className="bg-gradient-to-r from-brand-600 to-teal-400 bg-clip-text text-transparent">
              Touch
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Have questions about Skillmap AI? We're here to help. Reach out to our team 
            and we'll get back to you as soon as possible.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900">Send us a message</CardTitle>
                <CardDescription className="text-lg">
                  Fill out the form below and we'll get back to you within 24 hours.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Message Sent!</h3>
                    <p className="text-gray-600">Thank you for contacting us. We'll get back to you soon.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name" className="text-base font-semibold">Name *</Label>
                        <Input
                          id="name"
                          type="text"
                          value={formData.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          className="mt-2 h-12"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="email" className="text-base font-semibold">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          className="mt-2 h-12"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="company" className="text-base font-semibold">Company</Label>
                      <Input
                        id="company"
                        type="text"
                        value={formData.company}
                        onChange={(e) => handleInputChange('company', e.target.value)}
                        className="mt-2 h-12"
                      />
                    </div>

                    <div>
                      <Label htmlFor="inquiryType" className="text-base font-semibold">Inquiry Type *</Label>
                      <Select value={formData.inquiryType} onValueChange={(value) => handleInputChange('inquiryType', value)}>
                        <SelectTrigger className="mt-2 h-12">
                          <SelectValue placeholder="Select inquiry type" />
                        </SelectTrigger>
                        <SelectContent>
                          {inquiryTypes.map((type) => (
                            <SelectItem key={type} value={type}>{type}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="subject" className="text-base font-semibold">Subject *</Label>
                      <Input
                        id="subject"
                        type="text"
                        value={formData.subject}
                        onChange={(e) => handleInputChange('subject', e.target.value)}
                        className="mt-2 h-12"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="message" className="text-base font-semibold">Message *</Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => handleInputChange('message', e.target.value)}
                        className="mt-2 min-h-32 resize-none"
                        placeholder="Tell us how we can help you..."
                        required
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full h-12 bg-gradient-to-r from-brand-600 to-teal-400 hover:from-brand-700 hover:to-teal-500 text-lg font-semibold"
                      disabled={!formData.name || !formData.email || !formData.subject || !formData.message || !formData.inquiryType}
                    >
                      <Send className="mr-2 h-5 w-5" />
                      Send Message
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Methods */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Get in touch</h2>
              <div className="space-y-4">
                {contactMethods.map((method, index) => (
                  <Card key={index} className="shadow-lg border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-shadow group cursor-pointer">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 bg-gradient-to-r from-brand-600 to-teal-400 rounded-2xl group-hover:scale-110 transition-transform">
                          <method.icon className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 mb-1">{method.title}</h3>
                          <p className="text-gray-600 text-sm mb-2">{method.description}</p>
                          <a 
                            href={method.action}
                            className="text-brand-600 font-medium hover:text-brand-700 transition-colors"
                          >
                            {method.contact}
                          </a>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Office Locations */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Our offices</h2>
              <div className="space-y-4">
                {offices.map((office, index) => (
                  <Card key={index} className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="p-2 bg-brand-50 rounded-lg">
                          <MapPin className="h-5 w-5 text-brand-600" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-1">{office.city}</h3>
                          <p className="text-gray-600 text-sm whitespace-pre-line mb-2">{office.address}</p>
                          <div className="flex items-center text-sm text-gray-500">
                            <Clock className="h-4 w-4 mr-1" />
                            {office.timezone}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Follow us</h2>
              <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex space-x-6">
                    <a href="#" className="flex items-center justify-center w-12 h-12 bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors">
                      <Twitter className="h-6 w-6 text-white" />
                    </a>
                    <a href="#" className="flex items-center justify-center w-12 h-12 bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors">
                      <Linkedin className="h-6 w-6 text-white" />
                    </a>
                    <a href="#" className="flex items-center justify-center w-12 h-12 bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors">
                      <Github className="h-6 w-6 text-white" />
                    </a>
                  </div>
                  <p className="text-gray-600 text-sm mt-4">
                    Stay updated with our latest news and insights on social media.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* FAQ Quick Links */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Quick Help</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {faqCategories.map((category, index) => (
              <Card key={index} className="shadow-lg border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-shadow group cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="flex items-center justify-center mb-4">
                    <div className="p-3 bg-gradient-to-r from-brand-600 to-teal-400 rounded-2xl group-hover:scale-110 transition-transform">
                      <category.icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{category.title}</h3>
                  <p className="text-gray-600 text-sm">{category.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20">
          <Card className="shadow-2xl border-0 bg-gradient-to-r from-brand-600 to-teal-400">
            <CardContent className="py-16 px-8 text-center">
              <h2 className="text-4xl font-bold text-white mb-4">Ready to Get Started?</h2>
              <p className="text-brand-100 text-lg mb-8 max-w-2xl mx-auto">
                Don't wait - start building your career roadmap today and join thousands of successful professionals.
              </p>
              <Button className="bg-white text-brand-600 hover:bg-gray-50 px-8 py-3 text-lg font-semibold">
                Create Free Account
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
