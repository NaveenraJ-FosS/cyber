import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Video, CheckCircle, Calendar, Laptop } from 'lucide-react';

export default function OfflineCoursesPage() {
  const upcomingClasses = [
    {
      course: 'CCNA Weekend Batch',
      startDate: 'Oct 20, 2025',
    },
    {
      course: 'CCNP Advanced Networking',
      startDate: 'Nov 1, 2025',
    },
    {
      course: 'Palo Alto Security Essentials',
      startDate: 'Nov 15, 2025',
    },
  ];

  const features = [
    'Live instructor-led sessions via Google Meet / Zoom',
    'Interactive Q&A and chat',
    'Access to class recordings after session',
    'Direct learning with networking professionals',
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="gradient-hero text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Video className="w-16 h-16 mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="hero-title">
            Upcoming Virtual Class Sessions
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto" data-testid="hero-subtitle">
            Join our expert-led online virtual classes
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Features Section */}
        <Card className="mb-8" data-testid="features-card">
          <CardHeader>
            <CardTitle className="text-2xl text-center">What You'll Get</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Classes Schedule */}
        <Card className="mb-8" data-testid="schedule-card">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center">
              <Calendar className="w-6 h-6 mr-2 text-primary" />
              Upcoming Classes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingClasses.map((item, index) => (
                <div 
                  key={index} 
                  className="flex items-center justify-between p-4 border border-border rounded-lg hover:border-primary transition-colors"
                  data-testid={`class-${index}`}
                >
                  <div>
                    <h4 className="font-semibold text-lg">{item.course}</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      Starts {item.startDate}
                    </p>
                  </div>
                  <Button variant="outline" data-testid={`enroll-${index}`}>
                    Enroll Now
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Meeting Links Info */}
        <Card data-testid="meeting-info-card">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center">
              <Laptop className="w-6 h-6 mr-2 text-primary" />
              Meeting Links
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Join classes via secure online links (available after enrollment).
            </p>
            <div className="mt-6 bg-primary/5 border border-primary/20 rounded-lg p-4">
              <p className="text-sm text-center">
                💻 Once you enroll in a course, you'll receive the meeting link via email before the class starts.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
