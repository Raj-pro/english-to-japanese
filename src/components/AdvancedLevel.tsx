import React, { useState } from 'react';
import { ArrowLeft, Brain } from 'lucide-react';
import { advancedLessons } from '../data/advancedData';
import TTSButton from './TTSButton';

interface AdvancedLevelProps {
  onBack: () => void;
}

const AdvancedLevel: React.FC<AdvancedLevelProps> = ({ onBack }) => {
  const [selectedLesson, setSelectedLesson] = useState<string | null>(null);
  const [selectedExampleIndex, setSelectedExampleIndex] = useState(0);

  const handleLessonSelect = (lessonId: string) => {
    setSelectedLesson(lessonId);
    setSelectedExampleIndex(0);
  };

  const handleBackToLessons = () => {
    setSelectedLesson(null);
    setSelectedExampleIndex(0);
  };

  const handleExampleSelect = (exampleIndex: number) => {
    setSelectedExampleIndex(exampleIndex);
  };

  const currentLesson = selectedLesson 
    ? advancedLessons.find(lesson => lesson.id === selectedLesson)
    : null;

  const currentExample = currentLesson?.examples[selectedExampleIndex];

  if (selectedLesson && currentLesson && currentExample) {
    
    return (
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={handleBackToLessons}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Lessons
          </button>
          <div className="h-6 w-px bg-gray-300"></div>
          <h2 className="text-2xl font-bold text-gray-800">{currentLesson.name}</h2>
        </div>

        <div className="flex gap-8">
          {/* Left Sidebar - All examples in lesson */}
          <div className="w-80 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-md p-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Examples in this lesson</h3>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {currentLesson.examples.map((example, index) => (
                  <div
                    key={index}
                    className={`p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                      index === selectedExampleIndex
                        ? 'bg-purple-100 border-2 border-purple-500'
                        : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                    }`}
                  >
                    <div onClick={() => handleExampleSelect(index)} className="flex-1">
                      <div className="text-sm font-medium text-gray-800">
                        {example.japanese}
                      </div>
                      <div className="text-xs text-gray-600">
                        {example.english}
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex-1" onClick={() => handleExampleSelect(index)}></div>
                      <TTSButton 
                        text={example.japanese} 
                        variant="ghost" 
                        size="sm"
                        className="ml-2"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Center - Main example card */}
          <div className="flex-1">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="mb-8 p-6 bg-purple-50 rounded-lg border border-purple-200">
                <h3 className="text-lg font-semibold text-purple-800 mb-3">Grammar Point</h3>
                <p className="text-purple-700">{currentLesson.grammarPoint}</p>
              </div>

              <div className="text-center">
                <div className="bg-gradient-to-r from-purple-500 to-indigo-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8">
                  <Brain className="w-10 h-10 text-white" />
                </div>

                <div className="mb-8">
                  <div className="flex items-center justify-center gap-4 mb-4">
                    <h3 className="text-2xl font-bold text-gray-800">
                      {currentExample.japanese}
                    </h3>
                    <TTSButton 
                      text={currentExample.japanese} 
                      variant="primary" 
                      size="md"
                    />
                  </div>
                  <p className="text-lg text-gray-600 mb-4">
                    {currentExample.hiragana}
                  </p>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                    <p className="text-lg text-blue-700 font-medium">
                      {(() => {
                        const syllables = currentExample.pronunciation.split('-');
                        const characters = [...currentExample.japanese];
                        return syllables.map((syllable, index) => (
                          <span key={index}>
                            {syllable} / {characters[index] || ''}
                            {index < syllables.length - 1 && ', '}
                          </span>
                        ));
                      })()}
                    </p>
                  </div>
                  <p className="text-xl text-purple-600 font-semibold mb-6">
                    {currentExample.english}
                  </p>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                    <p className="text-sm text-gray-800">
                      <strong>Grammar Breakdown:</strong> {currentExample.breakdown}
                    </p>
                  </div>
                </div>

                <div className="text-center">
                  <span className="text-sm text-gray-500">
                    {selectedExampleIndex + 1} of {currentLesson.examples.length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Levels
        </button>
        <div className="h-6 w-px bg-gray-300"></div>
        <h2 className="text-3xl font-bold text-gray-800">Advanced Level - Grammar & Complex Sentences</h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {advancedLessons.map((lesson) => (
          <div
            key={lesson.id}
            onClick={() => handleLessonSelect(lesson.id)}
            className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer group hover:scale-105 border border-gray-100"
          >
            <div className="p-6">
              <div className="bg-gradient-to-r from-purple-500 to-indigo-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {lesson.name}
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                {lesson.description}
              </p>
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-3 mb-4">
                <p className="text-xs text-purple-700 font-medium">
                  {lesson.grammarPoint}
                </p>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-purple-600 font-medium">
                  {lesson.examples.length} examples
                </span>
                <div className="w-2 h-2 bg-purple-500 rounded-full group-hover:scale-150 transition-transform duration-300"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdvancedLevel;