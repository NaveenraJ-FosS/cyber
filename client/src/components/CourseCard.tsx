import { Star, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'wouter';
import type { Course } from '@shared/schema';
import { SiCisco } from 'react-icons/si';
import { useCart } from '../context/CartContext';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';

interface CourseCardProps {
  course: Course;
  onPayment: (course: Course) => void;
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

export default function CourseCard({ course, onPayment }: CourseCardProps) {
  const { currentUser, cartCount, setCartCount } = useCart();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const addToCartMutation = useMutation({
    mutationFn: async () => {
      if (!currentUser) {
        throw new Error('Please login to add courses to cart');
      }
      return apiRequest('POST', '/api/cart', {
        userId: currentUser.id,
        courseId: course.id
      });
    },
    onSuccess: () => {
      setCartCount(cartCount + 1);
      toast({
        title: "Added to Cart",
        description: `${course.title} has been added to your cart.`,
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

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCartMutation.mutate();
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onPayment(course);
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
                className={`w-4 h-4 ${i < Math.floor(parseFloat(course.rating)) ? 'fill-current' : ''}`}
              />
            ))}
          </div>
          <span className="ml-2 text-sm text-muted-foreground" data-testid={`rating-${course.id}`}>
            {course.rating} ({course.reviewCount.toLocaleString()} reviews)
          </span>
        </div>

        <div className="flex items-center mb-3 text-sm text-muted-foreground">
          <Users className="w-4 h-4 mr-1" />
          <span data-testid={`students-${course.id}`}>{course.studentCount.toLocaleString()} students</span>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-2xl font-bold text-foreground" data-testid={`price-${course.id}`}>
              ${course.price}
            </span>
            {course.originalPrice && (
              <>
                <span className="text-sm text-muted-foreground line-through ml-2" data-testid={`original-price-${course.id}`}>
                  ${course.originalPrice}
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
            Buy Now
          </Button>
          <Button 
            variant="outline" 
            onClick={handleAddToCart}
            disabled={addToCartMutation.isPending}
            className="w-full" 
            data-testid={`add-cart-${course.id}`}
          >
            {addToCartMutation.isPending ? 'Adding...' : 'Add to Cart'}
          </Button>
        </div>
      </div>
    </div>
  );
}
