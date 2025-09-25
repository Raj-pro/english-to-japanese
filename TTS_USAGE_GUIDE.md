# Text-to-Speech Feature

## Overview
This Japanese learning app now includes a text-to-speech (TTS) feature that allows you to listen to Japanese words and sentences with proper pronunciation using your browser's built-in speech synthesis.

## Features
- 🔊 **Listen to Japanese pronunciation** - Click the speaker button next to any Japanese text
- 🎯 **Optimized for Japanese** - Automatically selects the best available Japanese voice
- 🔄 **Visual feedback** - Loading states and error handling with clear icons
- 📱 **Cross-platform** - Works on Windows, macOS, mobile browsers
- 🛠️ **Debug mode** - Development info to check available voices

## How to Use

### Main Cards
- Each word/sentence card has a **blue speaker button** next to the Japanese text
- Click the button to hear the pronunciation
- Click again while playing to stop

### Sidebar Lists
- Each item in the sidebar has a **small speaker button**
- Hover to see the button appear
- Quick access to pronunciation without switching cards

### Button States
- 🔊 **Blue speaker** - Ready to play
- ⏸️ **Stop icon** - Currently playing (click to stop)
- ⏳ **Loading spinner** - Processing speech
- ⚠️ **Red alert** - Error occurred (click to retry)

## Voice Quality
The app automatically selects the best available Japanese voice in this order:
1. **Microsoft Nanami** (Windows/Edge) - Highest quality
2. **Microsoft Ayumi/Haruka** (Windows alternatives)
3. **Google Japanese voices** (Chrome)
4. **System Japanese voices**
5. **Browser default** (fallback)

## Troubleshooting

### No Sound or Poor Quality
1. **Install Microsoft Edge** - Has the best Japanese voices
2. **Enable system Japanese voices**:
   - Windows: Settings > Time & Language > Speech
   - macOS: System Preferences > Accessibility > Speech
3. **Check browser permissions** - Allow audio if prompted

### Voice Not Available
- The app will still attempt pronunciation using browser defaults
- Consider installing additional language packs
- Check the debug panel (development mode) for available voices

## Browser Support
- ✅ **Chrome/Chromium** - Full support
- ✅ **Microsoft Edge** - Best quality (recommended)
- ✅ **Firefox** - Basic support
- ✅ **Safari** - Basic support
- ✅ **Mobile browsers** - Limited voice options

## Technical Details
- Uses Web Speech API (`speechSynthesis`)
- Rate: 0.75 (slower for better comprehension)
- Language: ja-JP (Japanese)
- Automatically cancels previous speech when starting new
- Error handling with visual feedback
- No external API dependencies - works offline

## Tips for Best Experience
1. **Use headphones** for clearer pronunciation
2. **Listen multiple times** to different words/sentences
3. **Try different browsers** if voice quality varies
4. **Enable Japanese language pack** in your OS for better voices
5. **Use the debug panel** (dev mode) to see available voices