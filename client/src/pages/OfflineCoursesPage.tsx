import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Phone, Users, Clock, Calendar, CheckCircle } from 'lucide-react';

export default function OfflineCoursesPage() {
  const locations = [
    {
      city: 'Chennai',
      address: '123 IT Park, Anna Nagar, Chennai - 600040',
      phone: '+91 98765 43210',
    },
    {
      city: 'Bangalore',
      address: '456 Tech Hub, Whitefield, Bangalore - 560066', 
      phone: '+91 98765 43211',
    },
    {
      city: 'Hyderabad',
      address: '789 Cyber Towers, HITEC City, Hyderabad - 500081',
      phone: '+91 98765 43212',
    },
  ];

  const features = [
    'Live instructor-led sessions',
    'Physical lab equipment',
    'Networking opportunities',
    'Course materials included',
    'Hands-on practical exercises',
    'Small batch sizes',
    'Direct instructor interaction',
    'Certificate upon completion',
  ];

  const schedule = [
    {
      course: 'Cisco CCNA Bootcamp',
      duration: '5 Days',
      timing: '9:00 AM - 5:00 PM',
      dates: 'Jan 15-19, 2024',
      price: '$899',
    },
    {
      course: 'Palo Alto Security Workshop',
      duration: '3 Days', 
      timing: '10:00 AM - 4:00 PM',
      dates: 'Jan 22-24, 2024',
      price: '$699',
    },
    {
      course: 'Fortinet NSE Intensive',
      duration: '4 Days',
      timing: '9:00 AM - 5:00 PM', 
      dates: 'Feb 5-8, 2024',
      price: '$799',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="gradient-hero text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="hero-title">
            Offline Courses
          </h1>
          <p className="text-xl text-primary-foreground/90" data-testid="hero-subtitle">
            In-person training at our locations
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card data-testid="classroom-training-card">
            <CardHeader>
              <CardTitle className="text-2xl">Classroom Training</CardTitle>
              <CardDescription>
                Join our expert-led classroom sessions with hands-on labs and direct instructor interaction.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 mb-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
              <Button className="w-full" data-testid="view-schedule-button">
                View Schedule
              </Button>
            </CardContent>
          </Card>

          <Card data-testid="training-locations-card">
            <CardHeader>
              <CardTitle className="text-2xl">Training Locations</CardTitle>
              <CardDescription>
                Visit our state-of-the-art training facilities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {locations.map((location, index) => (
                  <div key={index} className="border-l-4 border-primary pl-4" data-testid={`location-${location.city.toLowerCase()}`}>
                    <h4 className="font-semibold text-lg">{location.city} Center</h4>
                    <div className="flex items-start mt-2 mb-1">
                      <MapPin className="w-4 h-4 text-muted-foreground mr-2 mt-0.5" />
                      <p className="text-sm text-muted-foreground">{location.address}</p>
                    </div>
                    <div className="flex items-center">
                      <Phone className="w-4 h-4 text-primary mr-2" />
                      <p className="text-sm text-primary font-medium">{location.phone}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Upcoming Schedule */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl">Upcoming Schedule</CardTitle>
            <CardDescription>
              Reserve your seat in our next offline training sessions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 font-semibold">Course</th>
                    <th className="text-left py-3 font-semibold">Duration</th>
                    <th className="text-left py-3 font-semibold">Timing</th>
                    <th className="text-left py-3 font-semibold">Dates</th>
                    <th className="text-left py-3 font-semibold">Price</th>
                    <th className="text-left py-3 font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {schedule.map((item, index) => (
                    <tr key={index} className="border-b border-border" data-testid={`schedule-row-${index}`}>
                      <td className="py-4">
                        <div className="font-medium">{item.course}</div>
                      </td>
                      <td className="py-4">
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Clock className="w-4 h-4 mr-1" />
                          {item.duration}
                        </div>
                      </td>
                      <td className="py-4 text-sm">{item.timing}</td>
                      <td className="py-4">
                        <div className="flex items-center text-sm">
                          <Calendar className="w-4 h-4 mr-1 text-primary" />
                          {item.dates}
                        </div>
                      </td>
                      <td className="py-4">
                        <span className="font-bold text-lg">{item.price}</span>
                      </td>
                      <td className="py-4">
                        <Button size="sm" data-testid={`register-${index}`}>
                          Register
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Why Choose Offline Training */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Why Choose Offline Training?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h4 className="font-semibold mb-2">Interactive Learning</h4>
                <p className="text-sm text-muted-foreground">
                  Direct interaction with instructors and fellow students for better understanding
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-accent" />
                </div>
                <h4 className="font-semibold mb-2">Hands-on Practice</h4>
                <p className="text-sm text-muted-foreground">
                  Work with real hardware and equipment in our fully equipped labs
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-8 h-8 text-green-600" />
                </div>
                <h4 className="font-semibold mb-2">Structured Schedule</h4>
                <p className="text-sm text-muted-foreground">
                  Fixed schedule helps maintain focus and ensures course completion
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
