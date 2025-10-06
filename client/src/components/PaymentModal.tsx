import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Lock, CreditCard } from 'lucide-react';
import { FaCcVisa, FaCcMastercard, FaCcAmex, FaCcPaypal } from 'react-icons/fa';
import type { Course } from '@shared/schema';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useCart } from '../context/CartContext';
import { useLocation } from 'wouter';
import { useToast } from '@/hooks/use-toast';

const paymentSchema = z.object({
  cardNumber: z.string().min(16, 'Card number must be 16 digits').max(19, 'Invalid card number'),
  expiryDate: z.string().regex(/^\d{2}\/\d{2}$/, 'Expiry date must be MM/YY format'),
  cvv: z.string().min(3, 'CVV must be 3 digits').max(4, 'CVV must be 3-4 digits'),
  cardholderName: z.string().min(2, 'Cardholder name is required'),
  agreeTerms: z.boolean().refine(val => val, 'You must agree to the terms'),
});

type PaymentFormData = z.infer<typeof paymentSchema>;

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  course: Course | null;
}

export default function PaymentModal({ isOpen, onClose, course }: PaymentModalProps) {
  const [, setLocation] = useLocation();
  const { currentUser, cartCount, setCartCount } = useCart();
  const { toast } = useToast();

  const form = useForm<PaymentFormData>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      cardNumber: '',
      expiryDate: '',
      cvv: '',
      cardholderName: '',
      agreeTerms: false,
    }
  });

  const enrollMutation = useMutation({
    mutationFn: async () => {
      if (!currentUser || !course) {
        throw new Error('Authentication required');
      }
      return apiRequest('POST', '/api/enrollments', {
        userId: currentUser.id,
        courseId: course.id
      });
    },
    onSuccess: () => {
      toast({
        title: "Payment Successful!",
        description: `You are now enrolled in ${course?.title}`,
      });
      onClose();
      form.reset();
      // Navigate to course detail page
      if (course) {
        setLocation(`/course/${course.id}`);
      }
    },
    onError: (error) => {
      toast({
        title: "Payment Failed",
        description: error.message,
        variant: "destructive",
      });
    }
  });

  const onSubmit = (data: PaymentFormData) => {
    if (!currentUser) {
      toast({
        title: "Authentication Required",
        description: "Please login to complete the purchase",
        variant: "destructive",
      });
      return;
    }
    enrollMutation.mutate();
  };

  if (!course) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md mx-4" data-testid="payment-modal">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <CreditCard className="w-5 h-5 mr-2" />
            Complete Payment
          </DialogTitle>
        </DialogHeader>

        <div className="mb-6">
          <div className="bg-muted rounded-lg p-4">
            <div className="flex justify-between items-center">
              <span className="font-semibold" data-testid="modal-course-name">{course.title}</span>
              <span className="text-xl font-bold" data-testid="modal-course-price">₹{course.price}</span>
            </div>
          </div>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="cardNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Card Number</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="1234 5678 9012 3456" 
                      {...field}
                      data-testid="input-card-number"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="expiryDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Expiry Date</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="MM/YY" 
                        {...field}
                        data-testid="input-expiry-date"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="cvv"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>CVV</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="123" 
                        {...field}
                        data-testid="input-cvv"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="cardholderName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Cardholder Name</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="John Doe" 
                      {...field}
                      data-testid="input-cardholder-name"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="agreeTerms"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      data-testid="checkbox-terms"
                    />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel className="text-sm">
                      I agree to the terms and conditions
                    </FormLabel>
                    <FormMessage />
                  </div>
                </FormItem>
              )}
            />

            <Button 
              type="submit" 
              className="w-full" 
              disabled={enrollMutation.isPending}
              data-testid="button-pay"
            >
              <Lock className="w-4 h-4 mr-2" />
              {enrollMutation.isPending ? 'Processing...' : 'Pay Securely'}
            </Button>
          </form>
        </Form>

        <div className="pt-4">
          <p className="text-center text-sm text-muted-foreground mb-3">Payment Options</p>
          <div className="flex items-center justify-center space-x-4">
            <FaCcVisa className="text-3xl text-muted-foreground" />
            <FaCcMastercard className="text-3xl text-muted-foreground" />
            <FaCcAmex className="text-3xl text-muted-foreground" />
            <FaCcPaypal className="text-3xl text-muted-foreground" />
          </div>
          <div className="flex items-center justify-center space-x-4 mt-3">
            <div className="text-sm bg-muted px-3 py-1 rounded">EMI Available</div>
            <div className="text-sm bg-muted px-3 py-1 rounded">GPay</div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
