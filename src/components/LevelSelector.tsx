import React from 'react';
import { BookOpen, TrendingUp, Award, ChevronRight } from 'lucide-react';

interface LevelSelectorProps {
  onLevelSelect: (level: string) => void;
}

const LevelSelector: React.FC<LevelSelectorProps> = ({ onLevelSelect }) => {
  const levels = [
    {
      id: 'beginner',
      title: '初心者 (Beginner)',
      description: 'Learn basic vocabulary and essential words',
      icon: BookOpen,
      color: 'from-green-500 to-emerald-600',
      bgColor: 'bg-green-50 hover:bg-green-100',
      borderColor: 'border-green-200',
      textColor: 'text-green-700',
      features: ['Essential vocabulary', 'Basic phrases', 'Categories like food, colors, numbers']
    },
    {
      id: 'intermediate',
      title: '中級 (Intermediate)',
      description: 'Practice with simple sentences and combinations',
      icon: TrendingUp,
      color: 'from-orange-500 to-red-600',
      bgColor: 'bg-orange-50 hover:bg-orange-100',
      borderColor: 'border-orange-200',
      textColor: 'text-orange-700',
      features: ['3-4 word sentences', '20+ examples per topic', 'Sentence construction']
    },
    {
      id: 'advanced',
      title: '上級 (Advanced)',
      description: 'Master complex grammar and long sentences',
      icon: Award,
      color: 'from-purple-500 to-indigo-600',
      bgColor: 'bg-purple-50 hover:bg-purple-100',
      borderColor: 'border-purple-200',
      textColor: 'text-purple-700',
      features: ['Complex grammar rules', 'Long sentence structures', 'Advanced expressions']
    }
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Choose Your Learning Level
        </h2>
        <p className="text-lg text-gray-600">
          Select the level that matches your current Japanese knowledge
        </p>
      </div>

      <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
        {levels.map((level) => {
          const IconComponent = level.icon;
          return (
            <div
              key={level.id}
              onClick={() => onLevelSelect(level.id)}
              className={`${level.bgColor} ${level.borderColor} border-2 rounded-2xl p-8 cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl group`}
            >
              <div className="text-center">
                <div className={`bg-gradient-to-r ${level.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                
                <h3 className={`text-2xl font-bold ${level.textColor} mb-3`}>
                  {level.title}
                </h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {level.description}
                </p>
                
                <ul className="space-y-2 mb-8">
                  {level.features.map((feature, index) => (
                    <li key={index} className="text-gray-700 text-sm flex items-center justify-center gap-2">
                      <div className="w-1.5 h-1.5 bg-current rounded-full opacity-60"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <div className={`${level.textColor} font-semibold flex items-center justify-center gap-2 group-hover:gap-4 transition-all duration-300`}>
                  Start Learning
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LevelSelector;