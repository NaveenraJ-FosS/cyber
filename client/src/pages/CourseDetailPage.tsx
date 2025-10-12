import { useParams, Link, useLocation } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Star, 
  Users, 
  Clock, 
  CheckCircle, 
  Video, 
  FileText, 
  Infinity, 
  Smartphone, 
  Award,
  ArrowLeft,
  Lock 
} from 'lucide-react';
import PaymentModal from '../components/PaymentModal';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useToast } from '@/hooks/use-toast';
import type { Course } from '@shared/schema';

export default function CourseDetailPage() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const courseId = params.courseId as string;
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const { currentUser, addToCart, isInCart } = useCart();
  const { toast } = useToast();
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  const { data: course, isLoading } = useQuery<Course>({
    queryKey: ['/api/courses', courseId],
    enabled: !!courseId,
  });

  const { data: enrollments = [] } = useQuery<any[]>({
    queryKey: ['/api/enrollments', currentUser?.id],
    enabled: !!currentUser?.id,
  });

  const isPurchased = enrollments.some((enrollment: any) => enrollment.courseId === courseId);
  const inCart = course ? isInCart(course.id) : false;

  const handleAddToCart = () => {
    if (!course) return;
    
    if (!currentUser) {
      toast({
        title: "Login Required",
        description: "Please login to add courses to your cart.",
        variant: "destructive",
      });
      setLocation('/login');
      return;
    }
    
    setIsAddingToCart(true);
    
    const success = addToCart(course);
    
    if (success) {
      toast({
        title: "Added to Cart",
        description: `${course.title} has been added to your cart.`,
      });
    } else {
      toast({
        title: "Already in Cart",
        description: `${course.title} is already in your cart.`,
        variant: "destructive",
      });
    }
    
    setTimeout(() => setIsAddingToCart(false), 500);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading course details...</p>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Course Not Found</h2>
          <p className="text-muted-foreground mb-4">The course you're looking for doesn't exist.</p>
          <Link href="/home">
            <Button>Back to Courses</Button>
          </Link>
        </div>
      </div>
    );
  }

  const syllabus = JSON.parse(course.syllabus);
  const features = JSON.parse(course.features);
  const whatYoullLearn = JSON.parse(course.whatYoullLearn);

  return (
    <div data-testid={`course-detail-${courseId}`}>
      {/* Hero Section */}
      <div className="gradient-hero text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <Button 
                variant="ghost" 
                className="text-primary-foreground hover:bg-primary-foreground/20 mb-4 font-bold"
                onClick={() => setLocation('/home')}
                data-testid="back-button"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Courses
              </Button>
              
              {course.badge && (
                <Badge variant="secondary" className="mb-4" data-testid="course-badge">
                  {course.badge}
                </Badge>
              )}
              
              <h1 className="text-3xl md:text-4xl font-bold mb-4" data-testid="course-title">
                {course.title}
              </h1>
              <p className="text-xl text-primary-foreground/90 mb-6" data-testid="course-description">
                {course.description}
              </p>
              
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${i < Math.floor(parseFloat(course.rating)) ? 'fill-current' : ''}`}
                      />
                    ))}
                  </div>
                  <span className="ml-2" data-testid="course-rating">
                    {course.rating} ({course.reviewCount.toLocaleString()} reviews)
                  </span>
                </div>
                <span data-testid="course-students">{course.studentCount.toLocaleString()} students</span>
              </div>
              
              <div className="flex items-center space-x-6">
                <div className="flex items-center">
                  <Users className="w-5 h-5 mr-2" />
                  <span data-testid="course-instructor">{course.instructor}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-5 h-5 mr-2" />
                  <span data-testid="course-duration">{course.duration}</span>
                </div>
              </div>
            </div>
            
            <div className="bg-card text-foreground rounded-lg p-6 shadow-xl">
              <div className="mb-6">
                <div className="text-3xl font-bold mb-2" data-testid="course-price">
                  ₹{course.price}
                </div>
                {course.originalPrice && (
                  <>
                    <div className="text-muted-foreground line-through" data-testid="course-original-price">
                      ₹{course.originalPrice}
                    </div>
                    <Badge variant="secondary" className="mt-2">
                      {Math.round((1 - parseFloat(course.price) / parseFloat(course.originalPrice)) * 100)}% OFF - Limited Time
                    </Badge>
                  </>
                )}
              </div>
              
              <Button 
                onClick={() => setPaymentModalOpen(true)}
                className="w-full mb-3" 
                data-testid="buy-now-button"
              >
                Buy Now
              </Button>
              <Button 
                variant="outline" 
                className="w-full" 
                onClick={handleAddToCart}
                disabled={isAddingToCart || inCart}
                data-testid="add-cart-button"
              >
                {inCart ? 'Already in Cart' : isAddingToCart ? 'Adding...' : 'Add to Cart'}
              </Button>
              
              <div className="mt-6 space-y-3 text-sm">
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                  <span>Lifetime access</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                  <span>Certificate of completion</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {/* What You'll Learn */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>What You'll Learn</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {whatYoullLearn.map((item: string, index: number) => (
                    <div key={index} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Course Preview */}
            <Card className="mb-8">
              <CardContent className="p-6">
                <div className="bg-muted rounded-lg aspect-video flex items-center justify-center mb-4">
                  <div className="text-center">
                    <Video className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-2">20 Video Modules</h3>
                    <p className="text-muted-foreground mb-4">
                      Available in both Tamil & English
                    </p>
                    {isPurchased ? (
                      <Link href={`/learn/${courseId}`}>
                        <Button size="lg" data-testid="start-learning">
                          Start Learning
                        </Button>
                      </Link>
                    ) : (
                      <>
                        <Button size="lg" disabled data-testid="start-learning" className="mb-3">
                          <Lock className="w-4 h-4 mr-2" />
                          Start Learning
                        </Button>
                        <p className="text-sm text-muted-foreground">
                          Please purchase this course to unlock all modules and videos.
                        </p>
                      </>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Course Syllabus */}
            <Card className="my-8">
              <CardHeader>
                <CardTitle>Course Syllabus</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {syllabus.map((module: any, index: number) => (
                  <details key={index} className="border border-border rounded-lg p-4" data-testid={`module-${index}`}>
                    <summary className="font-semibold cursor-pointer flex justify-between items-center">
                      <span>Module {index + 1}: {module.title}</span>
                      <span className="text-sm text-muted-foreground">
                        {module.lectures} lectures • {module.duration}
                      </span>
                    </summary>
                    <div className="mt-3 ml-4 text-sm text-muted-foreground">
                      Content details for {module.title}
                    </div>
                  </details>
                ))}
              </CardContent>
            </Card>

            {/* Reviews */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Student Reviews</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="border-b border-border pb-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-semibold">John Smith</h4>
                      <div className="flex text-yellow-500 text-sm mt-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-current" />
                        ))}
                      </div>
                    </div>
                    <span className="text-sm text-muted-foreground">2 weeks ago</span>
                  </div>
                  <p className="text-muted-foreground">
                    Excellent course! The instructor explains complex concepts in a very understandable way. 
                    Highly recommend for anyone preparing for CCNA.
                  </p>
                </div>
                
                <div className="border-b border-border pb-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-semibold">Maria Garcia</h4>
                      <div className="flex text-yellow-500 text-sm mt-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-current" />
                        ))}
                      </div>
                    </div>
                    <span className="text-sm text-muted-foreground">1 month ago</span>
                  </div>
                  <p className="text-muted-foreground">
                    Best networking course I've taken. The hands-on labs really helped solidify my understanding.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* FAQ */}
            <Card>
              <CardHeader>
                <CardTitle>Frequently Asked Questions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <details className="border border-border rounded-lg p-4">
                  <summary className="font-semibold cursor-pointer">
                    Do I need prior networking experience?
                  </summary>
                  <p className="mt-3 text-muted-foreground">
                    No prior experience is required. This course starts from the basics and progresses to advanced topics.
                  </p>
                </details>
                
                <details className="border border-border rounded-lg p-4">
                  <summary className="font-semibold cursor-pointer">
                    Will I receive a certificate?
                  </summary>
                  <p className="mt-3 text-muted-foreground">
                    Yes, you will receive a certificate of completion that you can share on LinkedIn and add to your resume.
                  </p>
                </details>
                
                <details className="border border-border rounded-lg p-4">
                  <summary className="font-semibold cursor-pointer">
                    How long do I have access to the course?
                  </summary>
                  <p className="mt-3 text-muted-foreground">
                    You have lifetime access to the course, including all future updates.
                  </p>
                </details>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Course Features</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                {features.map((feature: string, index: number) => (
                  <div key={index} className="flex items-center">
                    {feature.includes('video') && <Video className="w-4 h-4 text-primary mr-3" />}
                    {feature.includes('resources') && <FileText className="w-4 h-4 text-primary mr-3" />}
                    {feature.includes('lifetime') && <Infinity className="w-4 h-4 text-primary mr-3" />}
                    {feature.includes('mobile') && <Smartphone className="w-4 h-4 text-primary mr-3" />}
                    {feature.includes('certificate') && <Award className="w-4 h-4 text-primary mr-3" />}
                    <span>{feature}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <PaymentModal
        isOpen={paymentModalOpen}
        onClose={() => setPaymentModalOpen(false)}
        course={course}
      />
    </div>
  );
}
