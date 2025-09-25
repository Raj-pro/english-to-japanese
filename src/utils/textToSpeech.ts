// Text-to-Speech utility using Web Speech API with Japanese voice support
export class TextToSpeechService {
  private synth: SpeechSynthesis;
  private voices: SpeechSynthesisVoice[] = [];
  private isLoaded: boolean = false;
  private loadPromise: Promise<void> | null = null;

  constructor() {
    this.synth = window.speechSynthesis;
    this.loadPromise = this.loadVoices();
  }

  private async loadVoices(): Promise<void> {
    return new Promise((resolve) => {
      const updateVoices = () => {
        this.voices = this.synth.getVoices();
        this.isLoaded = true;
        console.log(`Loaded ${this.voices.length} voices`);
        resolve();
      };

      // Some browsers load voices synchronously
      this.voices = this.synth.getVoices();
      if (this.voices.length > 0) {
        this.isLoaded = true;
        console.log(`Loaded ${this.voices.length} voices synchronously`);
        resolve();
        return;
      }

      // Handle asynchronous voice loading
      let resolved = false;
      if (speechSynthesis.onvoiceschanged !== undefined) {
        speechSynthesis.onvoiceschanged = () => {
          if (!resolved) {
            resolved = true;
            updateVoices();
          }
        };
      }
      
      // Fallback for browsers that don't support onvoiceschanged or take too long
      setTimeout(() => {
        if (!resolved) {
          resolved = true;
          updateVoices();
        }
      }, 1000);
    });
  }

  private async getJapaneseVoice(): Promise<SpeechSynthesisVoice | null> {
    // Ensure voices are loaded
    if (!this.isLoaded) {
      await this.loadPromise;
    }

    // Priority order for Japanese voices (updated based on your browser findings)
    const voicePreferences = [
      // Google 日本語 (found in Chrome/Edge) - HIGHEST PRIORITY
      (voice: SpeechSynthesisVoice) => voice.name.includes('日本語'),
      (voice: SpeechSynthesisVoice) => voice.name.includes('Google') && voice.lang.startsWith('ja'),
      
      // Microsoft Edge/Windows voices
      (voice: SpeechSynthesisVoice) => voice.name.includes('Nanami') && voice.lang.startsWith('ja'),
      (voice: SpeechSynthesisVoice) => voice.name.includes('Ayumi') && voice.lang.startsWith('ja'),
      (voice: SpeechSynthesisVoice) => voice.name.includes('Haruka') && voice.lang.startsWith('ja'),
      (voice: SpeechSynthesisVoice) => voice.name.includes('Ichiro') && voice.lang.startsWith('ja'),
      
      // Any other Chrome/Google voices
      (voice: SpeechSynthesisVoice) => voice.name.includes('Google') && voice.lang.includes('jp'),
      (voice: SpeechSynthesisVoice) => voice.name.toLowerCase().includes('japanese'),
      
      // Any Japanese voice (fallback)
      (voice: SpeechSynthesisVoice) => voice.lang === 'ja-JP',
      (voice: SpeechSynthesisVoice) => voice.lang.startsWith('ja'),
      (voice: SpeechSynthesisVoice) => voice.lang.includes('JP'),
    ];

    console.log('🔍 Searching through voice preferences...');
    for (let i = 0; i < voicePreferences.length; i++) {
      const preference = voicePreferences[i];
      const voice = this.voices.find(preference);
      if (voice) {
        console.log(`✅ Found Japanese voice at preference ${i}: ${voice.name} (${voice.lang})`);
        return voice;
      }
    }

    console.warn('⚠️ No Japanese voices found. Available voices:');
    this.voices.forEach(voice => console.log(`  - ${voice.name} (${voice.lang})`));
    return null;
  }

  public async speak(text: string, options: {
    rate?: number;
    pitch?: number;
    volume?: number;
  } = {}): Promise<void> {
    try {
      console.log(`Attempting to speak: "${text}"`);
      
      // Cancel any ongoing speech
      this.synth.cancel();
      
      // Small delay to ensure cancellation is processed
      await new Promise(resolve => setTimeout(resolve, 50));

      const utterance = new SpeechSynthesisUtterance(text);
      const japaneseVoice = await this.getJapaneseVoice();

      if (japaneseVoice) {
        utterance.voice = japaneseVoice;
        utterance.lang = japaneseVoice.lang;
        console.log(`✅ Using Japanese voice: ${japaneseVoice.name} (${japaneseVoice.lang})`);
      } else {
        // Fallback: try to use any available voice with Japanese language setting
        console.warn('⚠️ No Japanese voice found - using fallback approach');
        utterance.lang = 'ja-JP';
        
        // Try to find any voice that might work with Japanese
        const anyVoice = this.voices.find(v => 
          v.lang.includes('en') || v.name.includes('Google') || v.name.includes('Microsoft')
        );
        
        if (anyVoice) {
          utterance.voice = anyVoice;
          console.log(`🔄 Using fallback voice with ja-JP language: ${anyVoice.name}`);
        } else {
          console.log('🔄 Using system default voice with ja-JP language');
        }
        
        console.log('💡 Tip: Install Japanese language pack or use Chrome/Edge for better results');
      }

      // Set speech parameters optimized for Japanese
      utterance.rate = options.rate || 0.8; // Slightly faster than before
      utterance.pitch = options.pitch || 1.0;
      utterance.volume = options.volume || 1.0;

      return new Promise((resolve, reject) => {
        let hasEnded = false;
        
        utterance.onstart = () => {
          console.log('Speech started');
        };
        
        // Fallback timeout in case onend doesn't fire
        const timeout = setTimeout(() => {
          if (!hasEnded) {
            hasEnded = true;
            console.log('⏰ Speech timeout - assuming completed');
            resolve();
          }
        }, Math.max(text.length * 200, 3000)); // Estimate based on text length

        utterance.onstart = () => {
          console.log('🎵 Speech started');
        };
        
        utterance.onend = () => {
          clearTimeout(timeout);
          if (!hasEnded) {
            hasEnded = true;
            console.log('✅ Speech completed');
            resolve();
          }
        };
        
        utterance.onerror = (event) => {
          clearTimeout(timeout);
          console.error('❌ Speech error:', event.error, event);
          if (!hasEnded) {
            hasEnded = true;
            reject(new Error(`Speech error: ${event.error}`));
          }
        };

        console.log('🚀 Starting speech synthesis...');
        this.synth.speak(utterance);
      });
    } catch (error) {
      console.error('TTS Error:', error);
      throw error;
    }
  }

  public stop(): void {
    this.synth.cancel();
  }

  public async getAvailableJapaneseVoices(): Promise<SpeechSynthesisVoice[]> {
    if (!this.isLoaded) {
      await this.loadPromise;
    }
    
    return this.voices.filter(voice => 
      voice.lang.startsWith('ja') || 
      voice.lang.includes('JP') || 
      voice.name.toLowerCase().includes('japan') ||
      voice.name.toLowerCase().includes('nanami') ||
      voice.name.toLowerCase().includes('ayumi') ||
      voice.name.toLowerCase().includes('haruka')
    );
  }

  public async isJapaneseVoiceAvailable(): Promise<boolean> {
    const voices = await this.getAvailableJapaneseVoices();
    return voices.length > 0;
  }

  public async testSpeak(text: string = 'こんにちは'): Promise<void> {
    console.log('=== TTS Test ===');
    console.log('Testing with text:', text);
    
    try {
      await this.speak(text);
      console.log('✅ TTS test successful');
    } catch (error) {
      console.error('❌ TTS test failed:', error);
      throw error;
    }
  }

  public async debugVoices(): Promise<void> {
    if (!this.isLoaded) {
      await this.loadPromise;
    }
    
    console.log('=== Voice Debug Info ===');
    console.log('Speech synthesis supported:', 'speechSynthesis' in window);
    console.log('Total voices available:', this.voices.length);
    console.log('All available voices:', this.voices.map(v => ({
      name: v.name,
      lang: v.lang,
      localService: v.localService,
      default: v.default
    })));
    
    const japaneseVoices = await this.getAvailableJapaneseVoices();
    console.log('Japanese voices found:', japaneseVoices.length);
    console.log('Japanese voices:', japaneseVoices.map(v => ({
      name: v.name,
      lang: v.lang,
      localService: v.localService,
      default: v.default
    })));
    
    const selectedVoice = await this.getJapaneseVoice();
    console.log('Selected voice:', selectedVoice ? {
      name: selectedVoice.name,
      lang: selectedVoice.lang,
      localService: selectedVoice.localService
    } : 'None - will use browser default');
  }
}

// Create a singleton instance
export const ttsService = new TextToSpeechService();