import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Trash2, ShoppingCart, BookOpen, Star, Play } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import PaymentModal from '../components/PaymentModal';
import type { Course } from '@shared/schema';
import { Link } from 'wouter';

interface CartItemWithCourse {
  id: string;
  userId: string;
  courseId: string;
  addedAt: Date;
  course: Course;
}

export default function MyCoursesPage() {
  const { currentUser, cartCount, setCartCount } = useCart();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const { data: cartItems = [], isLoading: cartLoading } = useQuery({
    queryKey: ['/api/cart', currentUser?.id],
    enabled: !!currentUser,
  });

  const { data: enrollments = [], isLoading: enrollmentsLoading } = useQuery({
    queryKey: ['/api/enrollments', currentUser?.id],
    enabled: !!currentUser,
  });

  const removeFromCartMutation = useMutation({
    mutationFn: async (courseId: string) => {
      if (!currentUser) throw new Error('Please login first');
      return apiRequest('DELETE', `/api/cart/${currentUser.id}/${courseId}`);
    },
    onSuccess: () => {
      setCartCount(Math.max(0, cartCount - 1));
      toast({
        title: "Removed from Cart",
        description: "Course has been removed from your cart.",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/cart', currentUser?.id] });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  });

  const handleRemoveFromCart = (courseId: string) => {
    removeFromCartMutation.mutate(courseId);
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      toast({
        title: "Cart is Empty",
        description: "Add some courses to your cart first.",
        variant: "destructive",
      });
      return;
    }
    
    // For multiple items, we'll use the first course for the payment modal
    // In a real implementation, this would handle multiple course purchases
    setSelectedCourse(cartItems[0]?.course);
    setPaymentModalOpen(true);
  };

  const calculateTotal = () => {
    return cartItems.reduce((total: number, item: CartItemWithCourse) => {
      return total + parseFloat(item.course?.price || '0');
    }, 0);
  };

  const calculateDiscount = () => {
    return cartItems.reduce((discount: number, item: CartItemWithCourse) => {
      if (item.course?.originalPrice) {
        const original = parseFloat(item.course.originalPrice);
        const current = parseFloat(item.course.price);
        return discount + (original - current);
      }
      return discount;
    }, 0);
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen gradient-hero text-primary-foreground py-16 flex items-center justify-center">
        <Card className="max-w-md mx-4">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Login Required</CardTitle>
            <CardDescription className="text-muted-foreground">
              Please login to view your courses and cart
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Link href="/login">
              <Button>Login Now</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <div className="gradient-hero text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="hero-title">
            My Learning
          </h1>
          <p className="text-xl text-primary-foreground/90" data-testid="hero-subtitle">
            Your courses and learning journey
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Tabs defaultValue="cart" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="cart" data-testid="tab-cart">
              <ShoppingCart className="w-4 h-4 mr-2" />
              Cart ({cartCount})
            </TabsTrigger>
            <TabsTrigger value="enrolled" data-testid="tab-enrolled">
              <BookOpen className="w-4 h-4 mr-2" />
              Enrolled Courses
            </TabsTrigger>
          </TabsList>

          {/* Cart Tab */}
          <TabsContent value="cart" className="mt-6">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <h2 className="text-2xl font-bold mb-6">Shopping Cart</h2>
                
                {cartLoading ? (
                  <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                      <Card key={i} className="animate-pulse">
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-4">
                            <div className="w-20 h-20 bg-muted rounded"></div>
                            <div className="flex-1">
                              <div className="h-4 bg-muted rounded mb-2"></div>
                              <div className="h-3 bg-muted rounded mb-2"></div>
                              <div className="h-4 bg-muted rounded w-20"></div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : cartItems.length === 0 ? (
                  <Card className="text-center py-12" data-testid="empty-cart">
                    <CardContent>
                      <ShoppingCart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-xl font-semibold mb-2">Your cart is empty</h3>
                      <p className="text-muted-foreground mb-6">
                        Browse our courses and add them to your cart to get started
                      </p>
                      <Link href="/home">
                        <Button>Browse Courses</Button>
                      </Link>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {cartItems.map((item: CartItemWithCourse, index: number) => (
                      <Card key={item.id} data-testid={`cart-item-${index}`}>
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <img 
                                src={item.course?.thumbnail} 
                                alt={item.course?.title}
                                className="w-20 h-20 rounded object-cover"
                              />
                              <div>
                                <h4 className="font-semibold" data-testid={`cart-course-title-${index}`}>
                                  {item.course?.title}
                                </h4>
                                <p className="text-sm text-muted-foreground" data-testid={`cart-instructor-${index}`}>
                                  By {item.course?.instructor}
                                </p>
                                <div className="flex items-center mt-1">
                                  <div className="flex text-yellow-500 mr-2">
                                    {[...Array(5)].map((_, i) => (
                                      <Star 
                                        key={i} 
                                        className={`w-3 h-3 ${i < Math.floor(parseFloat(item.course?.rating || '0')) ? 'fill-current' : ''}`}
                                      />
                                    ))}
                                  </div>
                                  <span className="text-sm text-muted-foreground">
                                    {item.course?.rating} ({item.course?.reviewCount} reviews)
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div className="text-right flex items-center space-x-4">
                              <div>
                                <p className="font-bold text-lg" data-testid={`cart-price-${index}`}>
                                  ₹{item.course?.price}
                                </p>
                                {item.course?.originalPrice && (
                                  <p className="text-sm text-muted-foreground line-through">
                                    ₹{item.course.originalPrice}
                                  </p>
                                )}
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleRemoveFromCart(item.courseId)}
                                disabled={removeFromCartMutation.isPending}
                                data-testid={`remove-${index}`}
                              >
                                <Trash2 className="w-4 h-4 text-destructive" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>

              {/* Cart Summary */}
              <div className="lg:col-span-1">
                <Card className="sticky top-24">
                  <CardHeader>
                    <CardTitle>Order Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {cartItems.length > 0 ? (
                      <>
                        <div className="space-y-3 mb-6">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Subtotal</span>
                            <span className="font-semibold" data-testid="subtotal">
                              ₹{(calculateTotal() + calculateDiscount()).toFixed(2)}
                            </span>
                          </div>
                          {calculateDiscount() > 0 && (
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Discount</span>
                              <span className="font-semibold text-green-600" data-testid="discount">
                                -₹{calculateDiscount().toFixed(2)}
                              </span>
                            </div>
                          )}
                          <div className="border-t border-border pt-3 flex justify-between">
                            <span className="font-bold">Total</span>
                            <span className="font-bold text-2xl" data-testid="total">
                              ₹{calculateTotal().toFixed(2)}
                            </span>
                          </div>
                        </div>
                        
                        <Button 
                          onClick={handleCheckout}
                          className="w-full mb-3" 
                          data-testid="checkout-button"
                        >
                          Checkout
                        </Button>
                        <Link href="/home">
                          <Button variant="outline" className="w-full" data-testid="continue-shopping">
                            Continue Shopping
                          </Button>
                        </Link>
                      </>
                    ) : (
                      <p className="text-muted-foreground text-center">
                        Add courses to see summary
                      </p>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Enrolled Courses Tab */}
          <TabsContent value="enrolled" className="mt-6">
            <h2 className="text-2xl font-bold mb-6">My Enrolled Courses</h2>
            
            {enrollmentsLoading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <Card key={i} className="animate-pulse">
                    <div className="w-full h-48 bg-muted"></div>
                    <CardContent className="p-4">
                      <div className="h-4 bg-muted rounded mb-2"></div>
                      <div className="h-3 bg-muted rounded mb-4"></div>
                      <div className="h-8 bg-muted rounded"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : enrollments.length === 0 ? (
              <Card className="text-center py-12" data-testid="no-enrollments">
                <CardContent>
                  <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No enrolled courses</h3>
                  <p className="text-muted-foreground mb-6">
                    You haven't enrolled in any courses yet. Start your learning journey today!
                  </p>
                  <Link href="/home">
                    <Button>Browse Courses</Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {enrollments.map((enrollment: any, index: number) => (
                  <Card key={enrollment.id} className="overflow-hidden hover:shadow-lg transition-shadow" data-testid={`enrolled-course-${index}`}>
                    <div className="relative">
                      <div className="w-full h-48 bg-muted flex items-center justify-center">
                        <Play className="w-12 h-12 text-muted-foreground" />
                      </div>
                      {enrollment.completed && (
                        <Badge className="absolute top-3 right-3 bg-green-600">
                          Completed
                        </Badge>
                      )}
                    </div>
                    <CardContent className="p-4">
                      <h4 className="font-semibold mb-2">Course Title</h4>
                      <p className="text-sm text-muted-foreground mb-4">
                        Enrolled on {new Date(enrollment.enrolledAt).toLocaleDateString()}
                      </p>
                      <Button className="w-full" size="sm">
                        Continue Learning
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>

      <PaymentModal
        isOpen={paymentModalOpen}
        onClose={() => setPaymentModalOpen(false)}
        course={selectedCourse}
      />
    </div>
  );
}
