import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, X, Crown, Users, Zap } from 'lucide-react';

export default function PricingPage() {
  const plans = [
    {
      name: 'Basic',
      price: 29,
      description: 'Perfect for individual learners getting started',
      icon: Users,
      features: [
        { name: 'Access to 5 courses', included: true },
        { name: 'Basic support', included: true },
        { name: 'Course certificates', included: true },
        { name: 'Virtual labs', included: false },
        { name: 'Priority support', included: false },
        { name: 'Advanced analytics', included: false },
        { name: 'Custom learning paths', included: false },
        { name: 'Team management', included: false },
      ],
      popular: false,
      buttonText: 'Get Started',
      buttonVariant: 'outline' as const,
    },
    {
      name: 'Professional',
      price: 79,
      description: 'Ideal for professionals advancing their careers',
      icon: Crown,
      features: [
        { name: 'Unlimited course access', included: true },
        { name: 'Priority support', included: true },
        { name: 'All certificates', included: true },
        { name: 'Virtual lab access', included: true },
        { name: 'Advanced analytics', included: true },
        { name: 'Download resources', included: true },
        { name: 'Custom learning paths', included: false },
        { name: 'Team management', included: false },
      ],
      popular: true,
      buttonText: 'Get Started',
      buttonVariant: 'default' as const,
    },
    {
      name: 'Enterprise',
      price: 199,
      description: 'Complete solution for teams and organizations',
      icon: Zap,
      features: [
        { name: 'Everything in Professional', included: true },
        { name: 'Dedicated support', included: true },
        { name: 'Custom learning paths', included: true },
        { name: 'Team management', included: true },
        { name: 'Advanced analytics', included: true },
        { name: 'White-label options', included: true },
        { name: 'API access', included: true },
        { name: 'Custom integrations', included: true },
      ],
      popular: false,
      buttonText: 'Contact Sales',
      buttonVariant: 'outline' as const,
    },
  ];

  const faqs = [
    {
      question: 'Can I change my plan anytime?',
      answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.',
    },
    {
      question: 'Is there a free trial available?',
      answer: 'We offer a 7-day free trial for the Professional plan. No credit card required to get started.',
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, PayPal, and bank transfers for Enterprise customers.',
    },
    {
      question: 'Do you offer discounts for students?',
      answer: 'Yes, we offer a 50% discount for students with a valid student ID. Contact our support team to apply.',
    },
    {
      question: 'What happens if I cancel my subscription?',
      answer: 'You can cancel anytime. Your access will continue until the end of your current billing period.',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="gradient-hero text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="hero-title">
            Pricing Plans
          </h1>
          <p className="text-xl text-primary-foreground/90 mb-8" data-testid="hero-subtitle">
            Choose the plan that works best for you
          </p>
          <div className="flex justify-center">
            <Badge variant="secondary" className="text-sm">
              🎉 Special offer: 30% off first 3 months
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => {
            const IconComponent = plan.icon;
            return (
              <Card
                key={plan.name}
                className={`relative ${
                  plan.popular 
                    ? 'border-2 border-primary shadow-xl scale-105' 
                    : 'border border-border shadow-md'
                }`}
                data-testid={`plan-${plan.name.toLowerCase()}`}
              >
                {plan.popular && (
                  <Badge 
                    className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground"
                    data-testid="popular-badge"
                  >
                    Popular
                  </Badge>
                )}
                
                <CardHeader className="text-center pb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <div className="mb-2">
                    <span className="text-4xl font-bold" data-testid={`price-${plan.name.toLowerCase()}`}>
                      ${plan.price}
                    </span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{plan.description}</p>
                </CardHeader>
                
                <CardContent>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm">
                        {feature.included ? (
                          <CheckCircle className="w-4 h-4 text-green-600 mr-3 flex-shrink-0" />
                        ) : (
                          <X className="w-4 h-4 text-muted-foreground mr-3 flex-shrink-0" />
                        )}
                        <span className={feature.included ? '' : 'text-muted-foreground'}>
                          {feature.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    variant={plan.buttonVariant}
                    className="w-full"
                    data-testid={`button-${plan.name.toLowerCase()}`}
                  >
                    {plan.buttonText}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Features Comparison */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Feature Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 font-semibold">Features</th>
                    {plans.map((plan) => (
                      <th key={plan.name} className="text-center py-3 font-semibold">
                        {plan.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {plans[0].features.map((feature, index) => (
                    <tr key={index} className="border-b border-border">
                      <td className="py-3">{feature.name}</td>
                      {plans.map((plan) => (
                        <td key={plan.name} className="text-center py-3">
                          {plan.features[index].included ? (
                            <CheckCircle className="w-4 h-4 text-green-600 mx-auto" />
                          ) : (
                            <X className="w-4 h-4 text-muted-foreground mx-auto" />
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* FAQ Section */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl text-center">Frequently Asked Questions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <details key={index} className="border border-border rounded-lg p-4" data-testid={`faq-${index}`}>
                  <summary className="font-semibold cursor-pointer flex justify-between items-center">
                    {faq.question}
                  </summary>
                  <p className="mt-3 text-muted-foreground text-sm">{faq.answer}</p>
                </details>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <div className="text-center mt-12 p-8 bg-primary/5 rounded-lg">
          <h3 className="text-2xl font-bold mb-4">Ready to Start Learning?</h3>
          <p className="text-muted-foreground mb-6">
            Join thousands of professionals advancing their careers with CyberNetworkGate
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" data-testid="cta-start-trial">
              Start Free Trial
            </Button>
            <Button variant="outline" size="lg" data-testid="cta-contact-sales">
              Contact Sales
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
