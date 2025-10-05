// Utility functions for course data handling
import type { Course } from '@shared/schema';

export const formatPrice = (price: string): string => {
  return `$${parseFloat(price).toFixed(2)}`;
};

export const calculateDiscount = (originalPrice: string, currentPrice: string): number => {
  const original = parseFloat(originalPrice);
  const current = parseFloat(currentPrice);
  return Math.round(((original - current) / original) * 100);
};

export const formatDuration = (duration: string): string => {
  // Convert duration like "45 hours" to more readable format
  if (duration.includes('hours')) {
    const hours = parseInt(duration);
    if (hours >= 24) {
      const days = Math.floor(hours / 8); // Assuming 8 hours per day
      return `${days} days (${hours} hours)`;
    }
  }
  return duration;
};

export const getCourseLevel = (courseId: string): 'Beginner' | 'Intermediate' | 'Advanced' => {
  // Determine course level based on course ID or title
  const advancedCourses = ['ccnp', 'palo-alto', 'fortinet-nse'];
  const beginnerCourses = ['ccna'];
  
  if (advancedCourses.includes(courseId)) {
    return 'Advanced';
  } else if (beginnerCourses.includes(courseId)) {
    return 'Beginner';
  }
  return 'Intermediate';
};

export const getProviderColor = (provider: string): string => {
  const colors: Record<string, string> = {
    'Cisco': 'bg-blue-100 text-blue-800',
    'Palo Alto': 'bg-orange-100 text-orange-800',
    'Fortinet': 'bg-red-100 text-red-800',
    'Check Point': 'bg-green-100 text-green-800',
  };
  return colors[provider] || 'bg-gray-100 text-gray-800';
};

export const parseJSONField = <T>(jsonString: string, fallback: T): T => {
  try {
    return JSON.parse(jsonString);
  } catch {
    return fallback;
  }
};

export const formatStudentCount = (count: number): string => {
  if (count >= 1000000) {
    return `${(count / 1000000).toFixed(1)}M`;
  } else if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}K`;
  }
  return count.toString();
};

export const generateCourseSlug = (title: string): string => {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .trim();
};

export const isNewCourse = (courseId: string): boolean => {
  // Courses added in the last 30 days (mock implementation)
  const newCourses = ['ccnp', 'fortinet-nse'];
  return newCourses.includes(courseId);
};

export const isTopSelling = (courseId: string): boolean => {
  // Top selling courses based on enrollment numbers
  const topSelling = ['ccna', 'palo-alto'];
  return topSelling.includes(courseId);
};

export const getEstimatedCompletionTime = (duration: string): string => {
  const hours = parseInt(duration);
  if (hours <= 10) {
    return '1-2 weeks';
  } else if (hours <= 30) {
    return '3-4 weeks';
  } else if (hours <= 50) {
    return '6-8 weeks';
  }
  return '8+ weeks';
};

export const sortCourses = (courses: Course[], sortBy: string): Course[] => {
  const sorted = [...courses];
  
  switch (sortBy) {
    case 'price-low':
      return sorted.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
    case 'price-high':
      return sorted.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
    case 'rating':
      return sorted.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
    case 'students':
      return sorted.sort((a, b) => b.studentCount - a.studentCount);
    case 'newest':
      return sorted.sort((a, b) => b.id.localeCompare(a.id));
    default:
      // Popular (default) - sort by rating and student count
      return sorted.sort((a, b) => {
        const aScore = parseFloat(a.rating) * 0.7 + (a.studentCount / 10000) * 0.3;
        const bScore = parseFloat(b.rating) * 0.7 + (b.studentCount / 10000) * 0.3;
        return bScore - aScore;
      });
  }
};

export const filterCourses = (courses: Course[], filters: {
  provider?: string;
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  level?: string;
}): Course[] => {
  return courses.filter(course => {
    if (filters.provider && filters.provider !== 'all' && 
        course.provider.toLowerCase() !== filters.provider.toLowerCase()) {
      return false;
    }
    
    if (filters.minPrice && parseFloat(course.price) < filters.minPrice) {
      return false;
    }
    
    if (filters.maxPrice && parseFloat(course.price) > filters.maxPrice) {
      return false;
    }
    
    if (filters.rating && parseFloat(course.rating) < filters.rating) {
      return false;
    }
    
    if (filters.level && getCourseLevel(course.id) !== filters.level) {
      return false;
    }
    
    return true;
  });
};
