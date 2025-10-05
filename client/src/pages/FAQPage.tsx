import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, HelpCircle, BookOpen, CreditCard, Settings, Users, Video } from 'lucide-react';
import { useState } from 'react';

interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export default function FAQPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Categories', icon: HelpCircle },
    { id: 'general', name: 'General', icon: BookOpen },
    { id: 'courses', name: 'Courses', icon: Video },
    { id: 'payment', name: 'Payment', icon: CreditCard },
    { id: 'technical', name: 'Technical', icon: Settings },
    { id: 'account', name: 'Account', icon: Users },
  ];

  const faqs: FAQ[] = [
    {
      id: '1',
      question: 'How do I enroll in a course?',
      answer: 'Simply browse our course catalog, select the course you\'re interested in, and click the "Enroll Now" button. You\'ll be guided through the payment process and will have immediate access to the course materials.',
      category: 'courses'
    },
    {
      id: '2', 
      question: 'Are the courses self-paced?',
      answer: 'Yes, all our online courses are self-paced. You can learn at your own speed and access the materials anytime, anywhere. However, we also offer scheduled offline courses for those who prefer structured learning.',
      category: 'courses'
    },
    {
      id: '3',
      question: 'Do I receive a certificate upon completion?',
      answer: 'Yes, upon successfully completing a course, you\'ll receive a certificate of completion that you can share on LinkedIn and add to your professional portfolio.',
      category: 'courses'
    },
    {
      id: '4',
      question: 'What is the refund policy?',
      answer: 'We offer a 30-day money-back guarantee. If you\'re not satisfied with the course, you can request a full refund within 30 days of purchase, no questions asked.',
      category: 'payment'
    },
    {
      id: '5',
      question: 'Can I access courses on mobile devices?',
      answer: 'Absolutely! Our platform is fully responsive and works seamlessly on smartphones, tablets, and desktop computers. You can learn on the go.',
      category: 'technical'
    },
    {
      id: '6',
      question: 'How do I access the virtual lab?',
      answer: 'Virtual lab access is included with Professional and Enterprise plans. Once enrolled, you\'ll find the "Virtual Lab" option in your dashboard where you can launch practice environments.',
      category: 'technical'
    },
    {
      id: '7',
      question: 'Are the courses available in multiple languages?',
      answer: 'Currently, our course videos are available in Tamil and English. The platform interface is in English only. We\'re working on adding more language options in the future.',
      category: 'general'
    },
    {
      id: '8',
      question: 'How can I contact support?',
      answer: 'You can reach our support team via email at support@cybernetworkgate.com or call us at +91 98765 43210. We\'re available Monday to Friday, 9 AM to 6 PM IST.',
      category: 'general'
    },
    {
      id: '9',
      question: 'Can I download course materials?',
      answer: 'Yes, with Professional and Enterprise plans, you can download course materials including PDFs, exercises, and resources for offline access.',
      category: 'courses'
    },
    {
      id: '10',
      question: 'How do I reset my password?',
      answer: 'Click on "Forgot Password" on the login page and enter your email address. You\'ll receive instructions to reset your password within a few minutes.',
      category: 'account'
    },
    {
      id: '11',
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, Mastercard, American Express), PayPal, and bank transfers for enterprise customers.',
      category: 'payment'
    },
    {
      id: '12',
      question: 'Do you offer group discounts?',
      answer: 'Yes, we offer special pricing for teams and organizations. Contact our sales team for custom pricing based on the number of users.',
      category: 'payment'
    },
    {
      id: '13',
      question: 'How often are courses updated?',
      answer: 'We regularly update our courses to reflect the latest industry standards and technologies. All enrolled students get free access to updated content.',
      category: 'courses'
    },
    {
      id: '14',
      question: 'Can I pause my subscription?',
      answer: 'Unfortunately, we don\'t offer subscription pausing. However, you can cancel anytime and resubscribe later. Your progress will be saved.',
      category: 'account'
    },
    {
      id: '15',
      question: 'Are there prerequisites for advanced courses?',
      answer: 'Some advanced courses may have prerequisites. These are clearly listed on each course page. We recommend starting with fundamentals if you\'re new to the field.',
      category: 'courses'
    }
  ];

  const filteredFAQs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      {/* Hero Section */}
      <div className="gradient-hero text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="hero-title">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-primary-foreground/90 mb-8" data-testid="hero-subtitle">
            Find answers to common questions
          </p>
          
          {/* Search Bar */}
          <div className="max-w-md mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-primary-foreground/70" />
              <Input
                type="text"
                placeholder="Search FAQs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/70"
                data-testid="search-input"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(category.id)}
                className="flex items-center space-x-2"
                data-testid={`category-${category.id}`}
              >
                <IconComponent className="w-4 h-4" />
                <span>{category.name}</span>
              </Button>
            );
          })}
        </div>

        {/* FAQ Results Count */}
        <div className="text-center mb-8">
          <p className="text-muted-foreground" data-testid="results-count">
            {filteredFAQs.length} {filteredFAQs.length === 1 ? 'result' : 'results'} found
            {searchTerm && ` for "${searchTerm}"`}
          </p>
        </div>

        {/* FAQ List */}
        <div className="max-w-4xl mx-auto">
          {filteredFAQs.length > 0 ? (
            <div className="space-y-4">
              {filteredFAQs.map((faq, index) => (
                <Card key={faq.id} className="overflow-hidden" data-testid={`faq-${index}`}>
                  <details className="group">
                    <summary className="cursor-pointer p-6 hover:bg-muted/50 transition-colors">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-lg pr-4">{faq.question}</h3>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                            {categories.find(cat => cat.id === faq.category)?.name}
                          </span>
                          <div className="transform transition-transform group-open:rotate-180">
                            <svg className="w-5 h-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </summary>
                    <div className="px-6 pb-6">
                      <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                    </div>
                  </details>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="text-center py-12" data-testid="no-results">
              <CardContent>
                <HelpCircle className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No FAQs Found</h3>
                <p className="text-muted-foreground mb-6">
                  We couldn't find any FAQs matching your search criteria.
                </p>
                <Button 
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('all');
                  }}
                  data-testid="reset-filters"
                >
                  Clear Filters
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Help Section */}
        <Card className="mt-12 bg-primary/5">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Still Need Help?</CardTitle>
            <CardDescription>
              Can't find what you're looking for? We're here to help!
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <HelpCircle className="w-8 h-8 text-primary" />
                </div>
                <h4 className="font-semibold mb-2">Contact Support</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Get personalized help from our support team
                </p>
                <Button size="sm" data-testid="contact-support">
                  Contact Us
                </Button>
              </div>
              
              <div>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-primary" />
                </div>
                <h4 className="font-semibold mb-2">Documentation</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Browse our comprehensive guides and tutorials
                </p>
                <Button variant="outline" size="sm" data-testid="view-docs">
                  View Docs
                </Button>
              </div>
              
              <div>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h4 className="font-semibold mb-2">Community</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Connect with other learners and instructors
                </p>
                <Button variant="outline" size="sm" data-testid="join-community">
                  Join Community
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
