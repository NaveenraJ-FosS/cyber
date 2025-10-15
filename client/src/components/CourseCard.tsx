import { useState } from 'react';
import { Star, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'wouter';
import type { Course } from '@shared/schema';
import { SiCisco } from 'react-icons/si';
import { useCart } from '../context/CartContext';
import { useToast } from '@/hooks/use-toast';

interface CourseCardProps {
  course: Course;
  onPayment: (course: Course) => void;
  showEnrollButton?: boolean;
}

const getProviderIcon = (provider: string, iconName: string) => {
  switch (provider.toLowerCase()) {
    case 'cisco':
      return <SiCisco className="text-2xl text-primary" />;
    default:
      return <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white text-sm font-bold">
        {provider.charAt(0)}
      </div>;
  }
};

const getBadgeVariant = (badge: string | null) => {
  switch (badge) {
    case 'Top Selling':
      return 'default';
    case 'New':
      return 'secondary';
    default:
      return 'outline';
  }
};

export default function CourseCard({ course, onPayment, showEnrollButton = false }: CourseCardProps) {
  const { addToCart, isInCart, currentUser } = useCart();
  const { toast } = useToast();
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!currentUser) {
      toast({
        title: "Login Required",
        description: "Please login to add courses to your cart.",
        variant: "destructive",
      });
      window.location.href = '/login';
      return;
    }
    
    setIsAdding(true);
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
    
    setTimeout(() => setIsAdding(false), 500);
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (showEnrollButton && !currentUser) {
      // Save course ID for after signup
      localStorage.setItem('pendingCourseId', course.id);
      // Redirect to signup
      window.location.href = '/signup';
    } else {
      onPayment(course);
    }
  };

  const discount = course.originalPrice 
    ? Math.round((1 - parseFloat(course.price) / parseFloat(course.originalPrice)) * 100)
    : 0;

  return (
    <div className="bg-card rounded-lg shadow-md overflow-hidden hover:shadow-xl hover:scale-[1.02] transition-all duration-300 group" data-testid={`course-card-${course.id}`}>
      <Link href={`/course/${course.id}`}>
        <div className="relative">
          <img 
            src={course.thumbnail} 
            alt={course.title} 
            className="w-full h-48 object-cover"
          />
          {course.badge && (
            <Badge 
              variant={getBadgeVariant(course.badge)}
              className="absolute top-3 right-3"
              data-testid={`badge-${course.id}`}
            >
              {course.badge}
            </Badge>
          )}
          <div className="absolute top-3 left-3 bg-card p-2 rounded">
            {getProviderIcon(course.provider, course.providerIcon)}
          </div>
        </div>
      </Link>
      
      <div className="p-5">
        <Link href={`/course/${course.id}`}>
          <h3 className="text-xl font-bold text-foreground mb-2 hover:text-primary transition-colors" data-testid={`title-${course.id}`}>
            {course.title}
          </h3>
        </Link>
        <p className="text-muted-foreground text-sm mb-3" data-testid={`instructor-${course.id}`}>
          By {course.instructor}
        </p>
        
        <div className="flex items-center mb-3">
          <div className="flex text-yellow-500">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className="w-4 h-4 fill-yellow-500 font-bold"
                fill="currentColor"
              />
            ))}
          </div>
          <span className="ml-2 text-sm text-muted-foreground font-bold" data-testid={`rating-${course.id}`}>
            5.0 ({course.reviewCount.toLocaleString()} reviews)
          </span>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-2xl font-bold text-foreground" data-testid={`price-${course.id}`}>
              ₹{course.price}
            </span>
            {course.originalPrice && (
              <>
                <span className="text-sm text-muted-foreground line-through ml-2" data-testid={`original-price-${course.id}`}>
                  ₹{course.originalPrice}
                </span>
                <span className="text-accent font-semibold ml-2" data-testid={`discount-${course.id}`}>
                  {discount}% OFF
                </span>
              </>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Button 
            onClick={handleBuyNow}
            className="w-full" 
            data-testid={`buy-now-${course.id}`}
          >
            {showEnrollButton && !currentUser ? 'Enroll Now' : 'Buy Now'}
          </Button>
          <Button 
            variant="outline" 
            onClick={handleAddToCart}
            disabled={isAdding || isInCart(course.id)}
            className="w-full" 
            data-testid={`add-cart-${course.id}`}
          >
            {isInCart(course.id) ? 'Already in Cart' : isAdding ? 'Adding...' : 'Add to Cart'}
          </Button>
        </div>
      </div>
    </div>
  );
}
