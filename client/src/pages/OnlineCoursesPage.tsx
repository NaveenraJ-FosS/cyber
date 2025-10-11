import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import CourseCard from '../components/CourseCard';
import PaymentModal from '../components/PaymentModal';
import type { Course } from '@shared/schema';
import { ChevronLeft, ChevronRight, GraduationCap } from 'lucide-react';

export default function OnlineCoursesPage() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  
  const coursesPerPage = 6;

  const { data: courses = [], isLoading } = useQuery<Course[]>({
    queryKey: ['/api/courses'],
  });

  const filteredCourses = courses.filter((course: Course) => {
    if (selectedFilter === 'all') return true;
    return course.provider.toLowerCase() === selectedFilter;
  });

  const sortedCourses = [...filteredCourses].sort((a: Course, b: Course) => {
    switch (sortBy) {
      case 'price-low':
        return parseFloat(a.price) - parseFloat(b.price);
      case 'price-high':
        return parseFloat(b.price) - parseFloat(a.price);
      case 'newest':
        return b.id.localeCompare(a.id);
      default:
        return parseFloat(b.rating) - parseFloat(a.rating);
    }
  });

  const totalPages = Math.ceil(sortedCourses.length / coursesPerPage);
  const startIndex = (currentPage - 1) * coursesPerPage;
  const currentCourses = sortedCourses.slice(startIndex, startIndex + coursesPerPage);

  const handlePayment = (course: Course) => {
    setSelectedCourse(course);
    setPaymentModalOpen(true);
  };

  const filterOptions = [
    { value: 'all', label: 'All Courses' },
    { value: 'cisco', label: 'Cisco' },
    { value: 'palo alto', label: 'Palo Alto' },
    { value: 'fortinet', label: 'Fortinet' },
    { value: 'check point', label: 'Check Point' },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading courses...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <div className="relative gradient-hero text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <GraduationCap className="h-16 w-16" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4" data-testid="online-courses-title">
              Online Courses
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto" data-testid="online-courses-description">
              Learn at your own pace with our comprehensive online courses in IT, Cybersecurity, and Networking. Access 20+ video modules per course in Tamil and English.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button className="bg-card text-primary hover:shadow-lg" data-testid="browse-all-courses-button">
                Browse All Courses
              </Button>
            </div>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-foreground/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary-foreground/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
      </div>

      {/* Filter Bar */}
      <div className="bg-card border-b border-border sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex flex-wrap gap-2">
              {filterOptions.map((option) => (
                <Button
                  key={option.value}
                  variant={selectedFilter === option.value ? 'default' : 'secondary'}
                  onClick={() => setSelectedFilter(option.value)}
                  data-testid={`filter-${option.value}`}
                >
                  {option.label}
                </Button>
              ))}
            </div>
            
            <div className="ml-auto">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48" data-testid="sort-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="popular">Sort by: Popular</SelectItem>
                  <SelectItem value="price-low">Sort by: Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Sort by: Price: High to Low</SelectItem>
                  <SelectItem value="newest">Sort by: Newest</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentCourses.map((course: Course) => (
            <CourseCard
              key={course.id}
              course={course}
              onPayment={handlePayment}
            />
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center mt-12 gap-2">
            <Button
              variant="outline"
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              data-testid="prev-page-button"
            >
              <ChevronLeft className="h-4 w-4 mr-2" />
              Previous
            </Button>
            
            <div className="flex gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <Button
                  key={page}
                  variant={currentPage === page ? 'default' : 'outline'}
                  onClick={() => setCurrentPage(page)}
                  className="w-10"
                  data-testid={`page-${page}-button`}
                >
                  {page}
                </Button>
              ))}
            </div>

            <Button
              variant="outline"
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              data-testid="next-page-button"
            >
              Next
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        )}
      </div>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={paymentModalOpen}
        onClose={() => setPaymentModalOpen(false)}
        course={selectedCourse}
      />
    </div>
  );
}
