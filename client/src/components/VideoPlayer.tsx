import { useState } from 'react';
import { Play, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface VideoPlayerProps {
  tamilVideoPath?: string;
  englishVideoPath?: string;
  courseName: string;
}

export default function VideoPlayer({ tamilVideoPath, englishVideoPath, courseName }: VideoPlayerProps) {
  const [selectedLanguage, setSelectedLanguage] = useState<'tamil' | 'english'>('english');
  const [isPlaying, setIsPlaying] = useState(false);

  const currentVideoPath = selectedLanguage === 'tamil' ? tamilVideoPath : englishVideoPath;

  const handlePlay = () => {
    setIsPlaying(true);
    // In a real implementation, this would actually play the video
  };

  return (
    <div className="bg-card rounded-lg shadow-md p-6" data-testid="video-player">
      <h2 className="text-2xl font-bold mb-4">Course Preview</h2>
      
      <div className="bg-muted rounded-lg aspect-video flex items-center justify-center mb-4 relative overflow-hidden">
        {!isPlaying ? (
          <div className="text-center">
            <Button 
              onClick={handlePlay}
              size="lg"
              className="rounded-full w-16 h-16"
              data-testid="play-button"
            >
              <Play className="w-8 h-8 ml-1" />
            </Button>
            <p className="text-muted-foreground mt-4">Preview Video Player</p>
            <p className="text-sm text-muted-foreground mt-2">
              Available in Tamil & English
            </p>
          </div>
        ) : (
          <div className="w-full h-full bg-black flex items-center justify-center">
            <div className="text-white text-center">
              <Volume2 className="w-12 h-12 mx-auto mb-4" />
              <p>Playing: {courseName}</p>
              <p className="text-sm text-gray-300 mt-2">
                Language: {selectedLanguage === 'tamil' ? 'Tamil' : 'English'}
              </p>
              <p className="text-xs text-gray-400 mt-2">
                Video: {currentVideoPath || 'Not available'}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-3">
        <Button
          variant={selectedLanguage === 'tamil' ? 'default' : 'secondary'}
          className="flex-1"
          onClick={() => setSelectedLanguage('tamil')}
          disabled={!tamilVideoPath}
          data-testid="button-tamil"
        >
          <Play className="w-4 h-4 mr-2" />
          Tamil
        </Button>
        <Button
          variant={selectedLanguage === 'english' ? 'default' : 'secondary'}
          className="flex-1"
          onClick={() => setSelectedLanguage('english')}
          disabled={!englishVideoPath}
          data-testid="button-english"
        >
          <Play className="w-4 h-4 mr-2" />
          English
        </Button>
      </div>

      {!currentVideoPath && (
        <p className="text-sm text-muted-foreground mt-2 text-center">
          Video not available for selected language
        </p>
      )}
    </div>
  );
}
