import React, { useState } from 'react';
import { Volume2, VolumeX, Loader2, AlertCircle } from 'lucide-react';
import { ttsService } from '../utils/textToSpeech';

interface TTSButtonProps {
  text: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'secondary' | 'ghost';
}

const TTSButton: React.FC<TTSButtonProps> = ({ 
  text, 
  className = '', 
  size = 'md',
  variant = 'primary'
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  const sizeClasses = {
    sm: 'w-8 h-8 p-1.5',
    md: 'w-10 h-10 p-2',
    lg: 'w-12 h-12 p-2.5'
  };

  const variantClasses = {
    primary: 'bg-blue-500 hover:bg-blue-600 text-white shadow-md hover:shadow-lg',
    secondary: 'bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-300',
    ghost: 'bg-transparent hover:bg-gray-100 text-gray-600 hover:text-gray-800'
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  };

  const handleSpeak = async () => {
    if (isPlaying) {
      ttsService.stop();
      setIsPlaying(false);
      return;
    }

    console.log('TTS Button clicked for text:', text);
    
    setIsLoading(true);
    setIsPlaying(true);
    setHasError(false);

    try {
      // Check if speech synthesis is supported
      if (!('speechSynthesis' in window)) {
        throw new Error('Speech synthesis not supported in this browser');
      }

      // Try the advanced TTS service first
      try {
        await ttsService.speak(text, {
          rate: 0.8,
          pitch: 1.0,
          volume: 1.0
        });
        console.log('✅ TTS completed successfully');
      } catch (error) {
        console.warn('⚠️ TTS failed, trying basic fallback:', error);
        // Simple fallback using direct Web Speech API
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'ja-JP';
        utterance.rate = 0.7;
        window.speechSynthesis.speak(utterance);
        console.log('✅ Fallback TTS initiated');
      }
      
    } catch (error) {
      console.error('❌ All TTS methods failed:', error);
      setHasError(true);
      
      // Show user-friendly error message in console
      if (error instanceof Error) {
        console.log('Error details:', error.message);
      }
      
      // Auto-hide error state after 5 seconds
      setTimeout(() => setHasError(false), 5000);
    } finally {
      setIsPlaying(false);
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleSpeak}
      disabled={isLoading}
      className={`
        ${sizeClasses[size]}
        ${hasError ? 'bg-red-500 hover:bg-red-600 text-white' : variantClasses[variant]}
        rounded-full 
        transition-all 
        duration-200 
        flex 
        items-center 
        justify-center 
        disabled:opacity-50 
        disabled:cursor-not-allowed
        hover:scale-105
        active:scale-95
        ${className}
      `}
      title={
        hasError 
          ? 'TTS Error - Click to retry' 
          : isPlaying 
            ? 'Stop pronunciation' 
            : 'Listen to pronunciation'
      }
      aria-label={
        hasError 
          ? 'TTS Error - Click to retry' 
          : isPlaying 
            ? 'Stop pronunciation' 
            : 'Listen to pronunciation'
      }
    >
      {isLoading ? (
        <Loader2 className={`${iconSizes[size]} animate-spin`} />
      ) : hasError ? (
        <AlertCircle className={iconSizes[size]} />
      ) : isPlaying ? (
        <VolumeX className={iconSizes[size]} />
      ) : (
        <Volume2 className={iconSizes[size]} />
      )}
    </button>
  );
};

export default TTSButton;