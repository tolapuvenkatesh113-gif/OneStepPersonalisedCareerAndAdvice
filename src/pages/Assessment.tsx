import React, { useState } from 'react';
import { Brain, CheckCircle, RotateCcw, ArrowRight } from 'lucide-react';

interface Question {
  id: number;
  question: string;
  options: {
    text: string;
    stream: string;
    points: number;
  }[];
}

interface Results {
  [key: string]: number;
}

const Assessment: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [results, setResults] = useState<Results | null>(null);
  const [showResults, setShowResults] = useState(false);

  const questions: Question[] = [
    {
      id: 1,
      question: "What type of activities do you enjoy most?",
      options: [
        { text: "Solving complex problems and puzzles", stream: "Science", points: 3 },
        { text: "Creating art, writing, or designing", stream: "Arts", points: 3 },
        { text: "Working with numbers and financial data", stream: "Commerce", points: 3 },
        { text: "Helping people and making a social impact", stream: "Social Sciences", points: 3 }
      ]
    },
    {
      id: 2,
      question: "Which subject interests you the most?",
      options: [
        { text: "Mathematics and Physics", stream: "Science", points: 3 },
        { text: "Literature and History", stream: "Arts", points: 3 },
        { text: "Economics and Business Studies", stream: "Commerce", points: 3 },
        { text: "Psychology and Sociology", stream: "Social Sciences", points: 3 }
      ]
    },
    {
      id: 3,
      question: "What kind of work environment appeals to you?",
      options: [
        { text: "Research labs and technical environments", stream: "Science", points: 2 },
        { text: "Creative studios and artistic spaces", stream: "Arts", points: 2 },
        { text: "Corporate offices and business centers", stream: "Commerce", points: 2 },
        { text: "Community centers and educational institutions", stream: "Social Sciences", points: 2 }
      ]
    },
    {
      id: 4,
      question: "What motivates you the most?",
      options: [
        { text: "Making new discoveries and innovations", stream: "Science", points: 3 },
        { text: "Expressing creativity and inspiring others", stream: "Arts", points: 3 },
        { text: "Building successful businesses and wealth", stream: "Commerce", points: 3 },
        { text: "Creating positive social change", stream: "Social Sciences", points: 3 }
      ]
    },
    {
      id: 5,
      question: "Which skill comes naturally to you?",
      options: [
        { text: "Analytical thinking and logical reasoning", stream: "Science", points: 2 },
        { text: "Creative expression and communication", stream: "Arts", points: 2 },
        { text: "Leadership and business acumen", stream: "Commerce", points: 2 },
        { text: "Empathy and understanding people", stream: "Social Sciences", points: 2 }
      ]
    },
    {
      id: 6,
      question: "What would be your ideal way to spend free time?",
      options: [
        { text: "Reading scientific journals or coding", stream: "Science", points: 2 },
        { text: "Painting, writing, or attending cultural events", stream: "Arts", points: 2 },
        { text: "Reading business news or networking", stream: "Commerce", points: 2 },
        { text: "Volunteering or participating in social causes", stream: "Social Sciences", points: 2 }
      ]
    },
    {
      id: 7,
      question: "Which career achievement would make you most proud?",
      options: [
        { text: "Inventing something that changes the world", stream: "Science", points: 3 },
        { text: "Creating a masterpiece that inspires generations", stream: "Arts", points: 3 },
        { text: "Building a successful company or brand", stream: "Commerce", points: 3 },
        { text: "Improving lives of underprivileged communities", stream: "Social Sciences", points: 3 }
      ]
    },
    {
      id: 8,
      question: "What type of problem-solving approach do you prefer?",
      options: [
        { text: "Systematic, methodical, and evidence-based", stream: "Science", points: 2 },
        { text: "Creative, intuitive, and innovative", stream: "Arts", points: 2 },
        { text: "Strategic, profit-oriented, and practical", stream: "Commerce", points: 2 },
        { text: "Collaborative, people-centered, and ethical", stream: "Social Sciences", points: 2 }
      ]
    }
  ];

  const streamInfo = {
    "Science": {
      description: "You have a natural aptitude for scientific thinking and problem-solving. Consider careers in engineering, medicine, research, or technology.",
      careers: ["Software Engineer", "Doctor", "Research Scientist", "Data Analyst", "Biotechnologist"],
      color: "bg-green-500"
    },
    "Arts": {
      description: "You possess strong creative abilities and artistic vision. Explore careers in creative industries, media, and design.",
      careers: ["Graphic Designer", "Writer", "Filmmaker", "Architect", "Interior Designer"],
      color: "bg-purple-500"
    },
    "Commerce": {
      description: "You have excellent business acumen and leadership potential. Consider careers in business, finance, and entrepreneurship.",
      careers: ["Business Analyst", "Financial Advisor", "Marketing Manager", "Entrepreneur", "Investment Banker"],
      color: "bg-blue-500"
    },
    "Social Sciences": {
      description: "You have strong interpersonal skills and desire to create positive social impact. Explore careers in education, social work, and human services.",
      careers: ["Teacher", "Social Worker", "Counselor", "Human Resources", "Non-profit Manager"],
      color: "bg-orange-500"
    }
  };

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = [...answers, optionIndex];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateResults(newAnswers);
    }
  };

  const calculateResults = (allAnswers: number[]) => {
    const streamScores: Results = {
      "Science": 0,
      "Arts": 0,
      "Commerce": 0,
      "Social Sciences": 0
    };

    allAnswers.forEach((answerIndex, questionIndex) => {
      const question = questions[questionIndex];
      const selectedOption = question.options[answerIndex];
      streamScores[selectedOption.stream] += selectedOption.points;
    });

    setResults(streamScores);
    setShowResults(true);
  };

  const resetAssessment = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setResults(null);
    setShowResults(false);
  };

  const getTopStreams = () => {
    if (!results) return [];
    return Object.entries(results)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 2);
  };

  if (showResults && results) {
    const topStreams = getTopStreams();
    const primaryStream = topStreams[0];

    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-center mb-8">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Assessment Complete!</h1>
              <p className="text-gray-600">Here are your personalized results</p>
            </div>

            {/* Primary Recommendation */}
            <div className="mb-8">
              <div className={`${streamInfo[primaryStream[0]].color} text-white p-6 rounded-lg mb-4`}>
                <h2 className="text-2xl font-bold mb-2">Your Best Match: {primaryStream[0]}</h2>
                <p className="text-lg opacity-90">Score: {primaryStream[1]} points</p>
              </div>
              <p className="text-gray-700 mb-4">{streamInfo[primaryStream[0]].description}</p>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Recommended Career Paths:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {streamInfo[primaryStream[0]].careers.map((career, index) => (
                  <div key={index} className="bg-gray-100 p-3 rounded-lg text-center">
                    <span className="font-medium text-gray-800">{career}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* All Results */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Complete Score Breakdown:</h3>
              <div className="space-y-3">
                {Object.entries(results)
                  .sort(([,a], [,b]) => b - a)
                  .map(([stream, score]) => (
                    <div key={stream} className="flex items-center justify-between bg-gray-50 p-4 rounded-lg">
                      <span className="font-medium text-gray-800">{stream}</span>
                      <div className="flex items-center">
                        <div className="w-32 bg-gray-200 rounded-full h-3 mr-3">
                          <div 
                            className={`h-3 rounded-full ${streamInfo[stream].color}`}
                            style={{ width: `${(score / Math.max(...Object.values(results))) * 100}%` }}
                          ></div>
                        </div>
                        <span className="font-bold text-gray-900">{score}</span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={resetAssessment}
                className="flex items-center justify-center px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                <RotateCcw className="h-5 w-5 mr-2" />
                Retake Assessment
              </button>
              <a
                href="/colleges"
                className="flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Find Colleges
                <ArrowRight className="h-5 w-5 ml-2" />
              </a>
              <a
                href="/careers"
                className="flex items-center justify-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Explore Careers
                <ArrowRight className="h-5 w-5 ml-2" />
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-lg p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <Brain className="h-16 w-16 text-blue-600 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Career Aptitude Assessment</h1>
            <p className="text-gray-600">Answer honestly to get the most accurate recommendations</p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Question {currentQuestion + 1} of {questions.length}</span>
              <span>{Math.round(((currentQuestion + 1) / questions.length) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Question */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              {questions[currentQuestion].question}
            </h2>
            <div className="space-y-3">
              {questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  className="w-full text-left p-4 bg-gray-50 hover:bg-blue-50 hover:border-blue-200 border border-gray-200 rounded-lg transition-colors"
                >
                  <span className="font-medium text-gray-800">{option.text}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Assessment;