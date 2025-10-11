import { useParams, Link, useLocation } from 'wouter';
import { useQuery, useMutation } from '@tanstack/react-query';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, CheckCircle, PlayCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import VideoPlayer from '../components/VideoPlayer';
import { apiRequest, queryClient } from '@/lib/queryClient';
import { useCart } from '@/context/CartContext';
import type { Course, CourseModule, ModuleProgress } from '@shared/schema';

export default function CourseLearningPage() {
  const params = useParams();
  const courseId = params.courseId as string;
  const [selectedModuleIndex, setSelectedModuleIndex] = useState(0);
  const [, setLocation] = useLocation();
  const { currentUser } = useCart();
  
  // Redirect to login if not authenticated
  useEffect(() => {
    if (!currentUser) {
      setLocation('/login');
    }
  }, [currentUser, setLocation]);
  
  const userId = currentUser?.id;

  const { data: course } = useQuery<Course>({
    queryKey: ['/api/courses', courseId],
    enabled: !!courseId,
  });

  const { data: modules = [] } = useQuery<CourseModule[]>({
    queryKey: ['/api/courses', courseId, 'modules'],
    enabled: !!courseId,
  });

  const { data: progressData = [] } = useQuery<ModuleProgress[]>({
    queryKey: ['/api/progress', userId, courseId],
    enabled: !!userId && !!courseId,
  });

  const markCompleteMutation = useMutation({
    mutationFn: (moduleId: string) => {
      if (!userId) throw new Error('User not authenticated');
      return apiRequest('/api/progress', 'POST', { userId, moduleId, completed: true });
    },
    onSuccess: () => {
      if (userId) {
        queryClient.invalidateQueries({ queryKey: ['/api/progress', userId, courseId] });
      }
    },
  });

  const selectedModule = modules[selectedModuleIndex];
  const completedModuleIds = new Set(progressData.filter(p => p.completed).map(p => p.moduleId));
  const completionPercentage = modules.length > 0 
    ? Math.round((completedModuleIds.size / modules.length) * 100) 
    : 0;

  useEffect(() => {
    // Auto-select first incomplete module or first module
    const firstIncompleteIndex = modules.findIndex(m => !completedModuleIds.has(m.id));
    if (firstIncompleteIndex >= 0) {
      setSelectedModuleIndex(firstIncompleteIndex);
    }
  }, [modules, progressData]);

  const handleNextModule = () => {
    if (selectedModuleIndex < modules.length - 1) {
      setSelectedModuleIndex(selectedModuleIndex + 1);
    }
  };

  const handlePreviousModule = () => {
    if (selectedModuleIndex > 0) {
      setSelectedModuleIndex(selectedModuleIndex - 1);
    }
  };

  const handleModuleComplete = () => {
    if (selectedModule) {
      markCompleteMutation.mutate(selectedModule.id);
      
      // Auto-advance to next module
      setTimeout(() => {
        if (selectedModuleIndex < modules.length - 1) {
          setSelectedModuleIndex(selectedModuleIndex + 1);
        }
      }, 1000);
    }
  };

  if (!currentUser) {
    return null; // Will redirect in useEffect
  }

  if (!course || modules.length === 0 || !selectedModule) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading course...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/home">
                <Button variant="ghost" size="sm" data-testid="back-to-courses">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Courses
                </Button>
              </Link>
              <div>
                <h1 className="text-lg font-bold" data-testid="course-title">{course.title}</h1>
                <p className="text-sm text-muted-foreground">by {course.instructor}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium">Progress</p>
                <p className="text-xs text-muted-foreground">
                  {completedModuleIds.size} of {modules.length} modules
                </p>
              </div>
              <div className="w-32">
                <Progress value={completionPercentage} data-testid="progress-bar" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid lg:grid-cols-[300px_1fr] gap-6">
          {/* Module List Sidebar */}
          <Card className="h-[calc(100vh-200px)] lg:sticky lg:top-6">
            <CardContent className="p-4">
              <h2 className="font-bold mb-4">Course Modules</h2>
              <ScrollArea className="h-[calc(100vh-280px)]">
                <div className="space-y-2">
                  {modules.map((module, index) => {
                    const isCompleted = completedModuleIds.has(module.id);
                    const isSelected = index === selectedModuleIndex;
                    
                    return (
                      <motion.div
                        key={module.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <button
                          onClick={() => setSelectedModuleIndex(index)}
                          className={`w-full text-left p-3 rounded-lg transition-colors ${
                            isSelected 
                              ? 'bg-primary text-primary-foreground' 
                              : 'hover:bg-muted'
                          }`}
                          data-testid={`module-${index}`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-1">
                                <span className="text-xs font-medium">
                                  Module {module.moduleNumber}
                                </span>
                                {isCompleted && (
                                  <CheckCircle className="w-4 h-4 text-green-500" />
                                )}
                              </div>
                              <p className={`text-sm font-medium ${isSelected ? '' : 'text-foreground'}`}>
                                {module.title}
                              </p>
                              <p className={`text-xs mt-1 ${isSelected ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                                {module.duration}
                              </p>
                            </div>
                            {!isCompleted && (
                              <PlayCircle className="w-5 h-5 flex-shrink-0" />
                            )}
                          </div>
                        </button>
                      </motion.div>
                    );
                  })}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Video Player Section */}
          <div className="space-y-6">
            <VideoPlayer
              module={selectedModule}
              onNext={handleNextModule}
              onPrevious={handlePreviousModule}
              hasNext={selectedModuleIndex < modules.length - 1}
              hasPrevious={selectedModuleIndex > 0}
              onComplete={handleModuleComplete}
            />

            {/* Module Description */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">About This Module</h3>
                <p className="text-muted-foreground">
                  This module covers important concepts and practical applications. 
                  Complete this module to advance your understanding of {course.title}.
                </p>
                
                {completedModuleIds.has(selectedModule.id) && (
                  <div className="mt-4 flex items-center text-green-600">
                    <CheckCircle className="w-5 h-5 mr-2" />
                    <span className="font-medium">Module Completed!</span>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
