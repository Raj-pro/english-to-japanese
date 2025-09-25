import React, { useState } from 'react';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { intermediateSentences } from '../data/intermediateData';
import TTSButton from './TTSButton';

interface IntermediateLevelProps {
  onBack: () => void;
}

const IntermediateLevel: React.FC<IntermediateLevelProps> = ({ onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSentenceIndex, setSelectedSentenceIndex] = useState(0);

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setSelectedSentenceIndex(0);
  };

  const handleBackToCategories = () => {
    setSelectedCategory(null);
    setSelectedSentenceIndex(0);
  };

  const handleSentenceSelect = (sentenceIndex: number) => {
    setSelectedSentenceIndex(sentenceIndex);
  };

  const currentCategory = selectedCategory 
    ? intermediateSentences.find(cat => cat.id === selectedCategory)
    : null;

  if (selectedCategory && currentCategory) {
    const currentSentence = currentCategory.sentences[selectedSentenceIndex];
    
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
          {/* Left Sidebar - All sentences in category */}
          <div className="w-80 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-md p-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Sentences in this category</h3>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {currentCategory.sentences.map((sentence, index) => (
                  <div
                    key={index}
                    className={`p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                      index === selectedSentenceIndex
                        ? 'bg-orange-100 border-2 border-orange-500'
                        : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                    }`}
                  >
                    <div onClick={() => handleSentenceSelect(index)} className="flex-1">
                      <div className="text-sm font-medium text-gray-800">
                        {sentence.japanese}
                      </div>
                      <div className="text-xs text-gray-600">
                        {sentence.english}
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex-1" onClick={() => handleSentenceSelect(index)}></div>
                      <TTSButton 
                        text={sentence.japanese} 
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

          {/* Center - Main sentence card */}
          <div className="flex-1">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="text-center">
                <div className="bg-gradient-to-r from-orange-500 to-red-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8">
                  <MessageCircle className="w-10 h-10 text-white" />
                </div>

                <div className="mb-8">
                  <div className="flex items-center justify-center gap-4 mb-4">
                    <h3 className="text-3xl font-bold text-gray-800">
                      {currentSentence.japanese}
                    </h3>
                    <TTSButton 
                      text={currentSentence.japanese} 
                      variant="primary" 
                      size="md"
                    />
                  </div>
                  <p className="text-lg text-gray-600 mb-4">
                    {currentSentence.hiragana}
                  </p>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                    <p className="text-lg text-blue-700 font-medium">
                      {(() => {
                        const syllables = currentSentence.pronunciation.split('-');
                        const characters = [...currentSentence.japanese];
                        return syllables.map((syllable, index) => (
                          <span key={index}>
                            {syllable} / {characters[index] || ''}
                            {index < syllables.length - 1 && ', '}
                          </span>
                        ));
                      })()}
                    </p>
                  </div>
                  <p className="text-xl text-orange-600 font-semibold mb-6">
                    {currentSentence.english}
                  </p>
                  {currentSentence.note && (
                    <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                      <p className="text-sm text-orange-800">
                        <strong>Note:</strong> {currentSentence.note}
                      </p>
                    </div>
                  )}
                </div>

                <div className="text-center">
                  <span className="text-sm text-gray-500">
                    {selectedSentenceIndex + 1} of {currentCategory.sentences.length}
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
        <h2 className="text-3xl font-bold text-gray-800">Intermediate Level - Simple Sentences</h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {intermediateSentences.map((category) => (
          <div
            key={category.id}
            onClick={() => handleCategorySelect(category.id)}
            className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer group hover:scale-105 border border-gray-100"
          >
            <div className="p-6">
              <div className="bg-gradient-to-r from-orange-500 to-red-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {category.name}
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                {category.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-orange-600 font-medium">
                  {category.sentences.length} sentences
                </span>
                <div className="w-2 h-2 bg-orange-500 rounded-full group-hover:scale-150 transition-transform duration-300"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default IntermediateLevel;