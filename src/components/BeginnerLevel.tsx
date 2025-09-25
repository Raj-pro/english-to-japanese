import React, { useState } from 'react';
import { ArrowLeft, Volume2, BookOpen } from 'lucide-react';
import { beginnerCategories } from '../data/beginnerData';
import TTSButton from './TTSButton';

interface BeginnerLevelProps {
  onBack: () => void;
}

const BeginnerLevel: React.FC<BeginnerLevelProps> = ({ onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedWordIndex, setSelectedWordIndex] = useState(0);

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setSelectedWordIndex(0);
  };

  const handleBackToCategories = () => {
    setSelectedCategory(null);
    setSelectedWordIndex(0);
  };

  const handleWordSelect = (wordIndex: number) => {
    setSelectedWordIndex(wordIndex);
  };

  const currentCategory = selectedCategory 
    ? beginnerCategories.find(cat => cat.id === selectedCategory)
    : null;

  if (selectedCategory && currentCategory) {
    const currentWord = currentCategory.words[selectedWordIndex];
    
    return (
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={handleBackToCategories}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Categories
          </button>
          <div className="h-6 w-px bg-gray-300"></div>
          <h2 className="text-2xl font-bold text-gray-800">{currentCategory.name}</h2>
        </div>

        <div className="flex gap-8">
          {/* Left Sidebar - All words in category */}
          <div className="w-80 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-md p-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Words in this category</h3>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {currentCategory.words.map((word, index) => (
                  <div
                    key={index}
                    className={`p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                      index === selectedWordIndex
                        ? 'bg-green-100 border-2 border-green-500'
                        : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                    }`}
                  >
                    <div onClick={() => handleWordSelect(index)} className="flex-1">
                      <div className="text-sm font-medium text-gray-800">
                        {word.japanese}
                      </div>
                      <div className="text-xs text-gray-600">
                        {word.english}
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex-1" onClick={() => handleWordSelect(index)}></div>
                      <TTSButton 
                        text={word.japanese} 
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

          {/* Center - Main word card */}
          <div className="flex-1">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="text-center">
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8">
                  <Volume2 className="w-10 h-10 text-white" />
                </div>

                <div className="mb-8">
                  <div className="flex items-center justify-center gap-4 mb-4">
                    <h3 className="text-5xl font-bold text-gray-800">
                      {currentWord.japanese}
                    </h3>
                    <TTSButton 
                      text={currentWord.japanese} 
                      variant="primary" 
                      size="lg"
                    />
                  </div>
                  <p className="text-3xl text-gray-600 mb-6">
                    {currentWord.hiragana}
                  </p>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                    <p className="text-lg text-blue-700 font-medium">
                      {(() => {
                        const syllables = currentWord.pronunciation.split('-');
                        const characters = [...currentWord.japanese];
                        return syllables.map((syllable, index) => (
                          <span key={index}>
                            {syllable} / {characters[index] || ''}
                            {index < syllables.length - 1 && ', '}
                          </span>
                        ));
                      })()}
                    </p>
                  </div>
                  <p className="text-2xl text-green-600 font-semibold">
                    {currentWord.english}
                  </p>
                </div>

                <div className="text-center">
                  <span className="text-sm text-gray-500">
                    {selectedWordIndex + 1} of {currentCategory.words.length}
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
        <h2 className="text-3xl font-bold text-gray-800">Beginner Level - Categories</h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {beginnerCategories.map((category) => (
          <div
            key={category.id}
            onClick={() => handleCategorySelect(category.id)}
            className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer group hover:scale-105 border border-gray-100"
          >
            <div className="p-6">
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {category.name}
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                {category.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-green-600 font-medium">
                  {category.words.length} words
                </span>
                <div className="w-2 h-2 bg-green-500 rounded-full group-hover:scale-150 transition-transform duration-300"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BeginnerLevel;