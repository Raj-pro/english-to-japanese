import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import LevelSelector from './components/LevelSelector';
import BeginnerLevel from './components/BeginnerLevel';
import IntermediateLevel from './components/IntermediateLevel';
import AdvancedLevel from './components/AdvancedLevel';

function App() {
  const [currentLevel, setCurrentLevel] = useState<string | null>(null);

  const handleBackToLevels = () => {
    setCurrentLevel(null);
  };

  const renderCurrentLevel = () => {
    switch (currentLevel) {
      case 'beginner':
        return <BeginnerLevel onBack={handleBackToLevels} />;
      case 'intermediate':
        return <IntermediateLevel onBack={handleBackToLevels} />;
      case 'advanced':
        return <AdvancedLevel onBack={handleBackToLevels} />;
      default:
        return <LevelSelector onLevelSelect={setCurrentLevel} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-teal-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="bg-indigo-600 p-3 rounded-full">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-800">
              英語から日本語へ
            </h1>
          </div>
          <p className="text-xl text-gray-600 font-light">
            English to Japanese Learning Journey
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-600 to-teal-600 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Main Content */}
        {renderCurrentLevel()}
      </div>
    </div>
  );
}

export default App;