import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ChevronLeft, ChevronRight, Languages } from 'lucide-react';
import { motion } from 'framer-motion';
import type { CourseModule } from '@shared/schema';

interface VideoPlayerProps {
  module: CourseModule;
  onNext?: () => void;
  onPrevious?: () => void;
  hasNext: boolean;
  hasPrevious: boolean;
  onComplete?: () => void;
}

export default function VideoPlayer({ 
  module, 
  onNext, 
  onPrevious, 
  hasNext, 
  hasPrevious,
  onComplete 
}: VideoPlayerProps) {
  const [language, setLanguage] = useState<'english' | 'tamil'>('english');
  const videoRef = useRef<HTMLVideoElement>(null);

  if (!module) {
    return (
      <Card className="p-6">
        <div className="text-center text-muted-foreground">
          Module not available
        </div>
      </Card>
    );
  }

  const videoSrc = language === 'english' ? module.videoPathEnglish : module.videoPathTamil;

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
    }
  }, [videoSrc]);

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
  };

  const handleVideoEnd = () => {
    if (onComplete) {
      onComplete();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-4"
    >
      <Card className="p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold" data-testid="module-title">
            {module.title}
          </h2>
          <div className="flex items-center gap-2">
            <Languages className="w-5 h-5 text-muted-foreground" />
            <Button
              variant={language === 'english' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setLanguage('english')}
              data-testid="button-english"
            >
              English
            </Button>
            <Button
              variant={language === 'tamil' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setLanguage('tamil')}
              data-testid="button-tamil"
            >
              Tamil
            </Button>
          </div>
        </div>

        <div 
          className="relative bg-black rounded-lg overflow-hidden aspect-video"
          onContextMenu={handleContextMenu}
        >
          <video
            ref={videoRef}
            className="w-full h-full"
            controls
            controlsList="nodownload"
            onEnded={handleVideoEnd}
            data-testid="video-player"
          >
            <source src={videoSrc} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <Button
            variant="outline"
            onClick={onPrevious}
            disabled={!hasPrevious}
            data-testid="button-previous"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Previous Module
          </Button>

          <div className="text-sm text-muted-foreground">
            Duration: {module.duration}
          </div>

          <Button
            onClick={onNext}
            disabled={!hasNext}
            data-testid="button-next"
          >
            Next Module
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}
