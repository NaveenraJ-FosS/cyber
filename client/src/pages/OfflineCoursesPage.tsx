import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { CheckCircle, Calendar, Laptop, X, Video } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import virtualClassBg from '@assets/f46c4f0c2842ed57ac3670e35faaa411_1760205241571.gif';

export default function OfflineCoursesPage() {
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    contactNumber: '',
    email: '',
    status: 'working-professional',
    preferredLanguage: 'english',
  });
  const { toast } = useToast();

  const enrollmentMutation = useMutation({
    mutationFn: async (enrollmentData: typeof formData & { course: string }) => {
      const response = await apiRequest('POST', '/api/offline-enrollments', enrollmentData);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Thank you for enrolling!",
        description: "Our team will contact you shortly.",
      });
      
      // Reset form and close modal
      setFormData({
        fullName: '',
        contactNumber: '',
        email: '',
        status: 'working-professional',
        preferredLanguage: 'english',
      });
      setEnrollModalOpen(false);
    },
    onError: (error: Error) => {
      toast({
        title: "Enrollment Failed",
        description: error.message || "Failed to submit enrollment. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleEnrollClick = (courseName: string) => {
    setSelectedCourse(courseName);
    setEnrollModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    enrollmentMutation.mutate({ course: selectedCourse, ...formData });
  };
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
    {
      course: 'Fortigate Firewall Course',
      subtitle: 'Learn advanced network security configuration and management using Fortigate firewalls.',
      startDate: 'Nov 25, 2025',
    },
    {
      course: 'Load Balancer (WAF) Course',
      subtitle: 'Understand and implement Web Application Firewalls and load balancing techniques for secure network traffic management.',
      startDate: 'Dec 5, 2025',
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
      <div 
        className="py-16 relative bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${virtualClassBg})` }}
      >
        <div className="absolute inset-0 bg-white/30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-black drop-shadow-lg flex items-center justify-center gap-4" data-testid="hero-title">
            <Video className="w-12 h-12 text-black" />
            Upcoming Virtual Class Sessions
          </h1>
          <p className="text-xl text-black max-w-3xl mx-auto drop-shadow-lg" data-testid="hero-subtitle">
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
                  <div className="flex-1 pr-4">
                    <h4 className="font-semibold text-lg">{item.course}</h4>
                    {item.subtitle && (
                      <p className="text-sm text-muted-foreground mt-2">
                        {item.subtitle}
                      </p>
                    )}
                    <p className="text-sm text-muted-foreground mt-1">
                      Starts {item.startDate}
                    </p>
                  </div>
                  <Button 
                    variant="outline" 
                    data-testid={`enroll-${index}`}
                    onClick={() => handleEnrollClick(item.course)}
                  >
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

      {/* Enrollment Form Modal */}
      <Dialog open={enrollModalOpen} onOpenChange={setEnrollModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between">
              <span>Enroll in {selectedCourse}</span>
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="fullName">Full Name</Label>
              <Input
                id="fullName"
                type="text"
                required
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="Enter your full name"
                data-testid="input-fullname"
              />
            </div>

            <div>
              <Label htmlFor="contactNumber">Contact Number</Label>
              <Input
                id="contactNumber"
                type="tel"
                required
                value={formData.contactNumber}
                onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                placeholder="Enter your contact number"
                data-testid="input-contact"
              />
            </div>

            <div>
              <Label htmlFor="email">Email ID</Label>
              <Input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="Enter your email"
                data-testid="input-email"
              />
            </div>

            <div>
              <Label>Status</Label>
              <RadioGroup
                value={formData.status}
                onValueChange={(value) => setFormData({ ...formData, status: value })}
                className="flex flex-col space-y-2 mt-2"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="working-professional" id="working-professional" />
                  <Label htmlFor="working-professional" className="font-normal cursor-pointer">
                    Working Professional
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="student" id="student" />
                  <Label htmlFor="student" className="font-normal cursor-pointer">
                    Student
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div>
              <Label>Preferred Language</Label>
              <RadioGroup
                value={formData.preferredLanguage}
                onValueChange={(value) => setFormData({ ...formData, preferredLanguage: value })}
                className="flex flex-col space-y-2 mt-2"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="english" id="english" />
                  <Label htmlFor="english" className="font-normal cursor-pointer">
                    English
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="tamil" id="tamil" />
                  <Label htmlFor="tamil" className="font-normal cursor-pointer">
                    Tamil
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <Button 
              type="submit" 
              className="w-full" 
              disabled={enrollmentMutation.isPending}
              data-testid="button-submit-enrollment"
            >
              {enrollmentMutation.isPending ? 'Submitting...' : 'Submit'}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
