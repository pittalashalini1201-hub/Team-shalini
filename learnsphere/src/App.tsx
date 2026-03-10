import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, 
  Code, 
  Headphones, 
  Eye, 
  Brain, 
  ChevronRight, 
  Play, 
  CheckCircle2, 
  AlertCircle,
  Loader2,
  Sparkles,
  ArrowLeft,
  Settings,
  GraduationCap
} from 'lucide-react';
import { ML_TOPICS } from './constants';
import { LearningStyle, MLTopic, GeneratedContent } from './types';
import { generateMLContent, generateMLImage, generateMLAudio } from './services/geminiService';
import ReactMarkdown from 'react-markdown';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const [selectedTopic, setSelectedTopic] = useState<MLTopic | null>(null);
  const [learningStyle, setLearningStyle] = useState<LearningStyle>('reading');
  const [content, setContent] = useState<GeneratedContent | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'explanation' | 'code' | 'quiz'>('explanation');
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);

  const handleTopicSelect = async (topic: MLTopic) => {
    setSelectedTopic(topic);
    setIsLoading(true);
    setError(null);
    setContent(null);
    setAudioUrl(null);
    setImageUrl(null);
    setActiveTab('explanation');

    try {
      const generated = await generateMLContent(topic.title, learningStyle);
      setContent(generated);
      
      // Auto-generate image for visual learners
      if (learningStyle === 'visual') {
        handleGenerateImage(topic.title);
      }
      // Auto-generate audio for auditory learners
      if (learningStyle === 'auditory') {
        handleGenerateAudio(generated.text);
      }
    } catch (err) {
      console.error(err);
      setError('Failed to generate content. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateAudio = async (text: string) => {
    setIsGeneratingAudio(true);
    try {
      const url = await generateMLAudio(text);
      if (url) setAudioUrl(url);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingAudio(false);
    }
  };

  const handleGenerateImage = async (topic: string) => {
    setIsGeneratingImage(true);
    try {
      const url = await generateMLImage(topic);
      if (url) setImageUrl(url);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const styleIcons = {
    reading: <BookOpen className="w-4 h-4" />,
    visual: <Eye className="w-4 h-4" />,
    auditory: <Headphones className="w-4 h-4" />,
    kinesthetic: <Code className="w-4 h-4" />,
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1A1A1A] font-sans selection:bg-indigo-100">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setSelectedTopic(null)}>
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <Brain className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">LearnSphere</h1>
              <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">AI-Powered ML Learning</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex bg-gray-100 p-1 rounded-lg border border-gray-200">
              {(['reading', 'visual', 'auditory', 'kinesthetic'] as LearningStyle[]).map((style) => (
                <button
                  key={style}
                  onClick={() => setLearningStyle(style)}
                  className={cn(
                    "flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all",
                    learningStyle === style 
                      ? "bg-white text-indigo-600 shadow-sm" 
                      : "text-gray-500 hover:text-gray-700"
                  )}
                >
                  {styleIcons[style]}
                  <span className="capitalize">{style}</span>
                </button>
              ))}
            </div>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Settings className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <AnimatePresence mode="wait">
          {!selectedTopic ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="text-center space-y-4 max-w-2xl mx-auto mb-12">
                <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
                  Master Machine Learning with <span className="text-indigo-600">AI</span>
                </h2>
                <p className="text-lg text-gray-600">
                  Select a topic and our AI will craft a personalized learning experience tailored to your unique style.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ML_TOPICS.map((topic) => (
                  <button
                    key={topic.id}
                    onClick={() => handleTopicSelect(topic)}
                    className="group relative bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all text-left overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                      <Sparkles className="w-12 h-12 text-indigo-600" />
                    </div>
                    <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-[10px] font-bold uppercase tracking-widest mb-4">
                      {topic.category}
                    </span>
                    <h3 className="text-2xl font-bold mb-2 group-hover:text-indigo-600 transition-colors">{topic.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-6">{topic.description}</p>
                    <div className="flex items-center text-indigo-600 font-semibold text-sm">
                      Start Learning <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="module"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <button 
                onClick={() => setSelectedTopic(null)}
                className="flex items-center gap-2 text-gray-500 hover:text-indigo-600 font-medium transition-colors mb-4"
              >
                <ArrowLeft className="w-4 h-4" /> Back to Topics
              </button>

              <div className="flex flex-col lg:flex-row gap-8">
                {/* Left Column: Content */}
                <div className="flex-1 space-y-6">
                  <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
                    <div className="border-b border-gray-100 px-8 py-6 flex items-center justify-between bg-gray-50/50">
                      <div>
                        <h2 className="text-3xl font-bold tracking-tight">{selectedTopic.title}</h2>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs font-medium text-gray-400 uppercase tracking-widest">{selectedTopic.category}</span>
                          <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                          <span className="text-xs font-medium text-indigo-600 capitalize">{learningStyle} Mode</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        {content && (
                          <>
                            <button 
                              onClick={() => handleGenerateAudio(content.text)}
                              disabled={isGeneratingAudio}
                              className="p-2.5 rounded-xl border border-gray-200 hover:bg-white hover:border-indigo-200 hover:text-indigo-600 transition-all disabled:opacity-50"
                              title="Generate Audio Explanation"
                            >
                              {isGeneratingAudio ? <Loader2 className="w-5 h-5 animate-spin" /> : <Headphones className="w-5 h-5" />}
                            </button>
                            <button 
                              onClick={() => handleGenerateImage(selectedTopic.title)}
                              disabled={isGeneratingImage}
                              className="p-2.5 rounded-xl border border-gray-200 hover:bg-white hover:border-indigo-200 hover:text-indigo-600 transition-all disabled:opacity-50"
                              title="Generate Visual Diagram"
                            >
                              {isGeneratingImage ? <Loader2 className="w-5 h-5 animate-spin" /> : <Eye className="w-5 h-5" />}
                            </button>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="p-8">
                      {isLoading ? (
                        <div className="py-20 flex flex-col items-center justify-center text-center space-y-4">
                          <div className="relative">
                            <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
                            <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-indigo-600" />
                          </div>
                          <div>
                            <p className="text-lg font-bold">Personalizing your experience...</p>
                            <p className="text-sm text-gray-500">Gemini is crafting a custom {learningStyle} module for you.</p>
                          </div>
                        </div>
                      ) : error ? (
                        <div className="py-20 flex flex-col items-center justify-center text-center space-y-4 text-red-500">
                          <AlertCircle className="w-12 h-12" />
                          <p className="font-bold">{error}</p>
                          <button onClick={() => handleTopicSelect(selectedTopic)} className="px-6 py-2 bg-red-50 rounded-full text-sm font-bold">Retry</button>
                        </div>
                      ) : content ? (
                        <div className="space-y-8">
                          {/* Tabs */}
                          <div className="flex border-b border-gray-100">
                            {(['explanation', 'code', 'quiz'] as const).map((tab) => (
                              <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={cn(
                                  "px-6 py-4 text-sm font-bold capitalize transition-all relative",
                                  activeTab === tab ? "text-indigo-600" : "text-gray-400 hover:text-gray-600"
                                )}
                              >
                                {tab}
                                {activeTab === tab && (
                                  <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600" />
                                )}
                              </button>
                            ))}
                          </div>

                          <div className="min-h-[400px]">
                            {activeTab === 'explanation' && (
                              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                                {imageUrl && (
                                  <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm bg-gray-50">
                                    <img src={imageUrl} alt="Visual explanation" className="w-full h-auto object-cover" referrerPolicy="no-referrer" />
                                    <div className="p-3 bg-white border-t border-gray-100 flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                      <Sparkles className="w-3 h-3 text-indigo-400" /> AI Generated Visual
                                    </div>
                                  </div>
                                )}
                                
                                {audioUrl && (
                                  <div className="bg-indigo-50 p-4 rounded-2xl flex items-center gap-4 border border-indigo-100">
                                    <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white">
                                      <Play className="w-5 h-5" />
                                    </div>
                                    <div className="flex-1">
                                      <p className="text-xs font-bold text-indigo-600 uppercase tracking-wider">Audio Explanation</p>
                                      <audio controls src={audioUrl} className="w-full h-8 mt-1" />
                                    </div>
                                  </div>
                                )}

                                <div className="prose prose-indigo max-w-none prose-p:text-gray-600 prose-p:leading-relaxed prose-headings:font-bold prose-headings:tracking-tight">
                                  <ReactMarkdown>{content.text}</ReactMarkdown>
                                </div>
                              </motion.div>
                            )}

                            {activeTab === 'code' && (
                              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                                <div className="bg-[#1E1E1E] rounded-2xl overflow-hidden shadow-2xl">
                                  <div className="bg-[#2D2D2D] px-4 py-2 flex items-center justify-between">
                                    <div className="flex gap-1.5">
                                      <div className="w-3 h-3 rounded-full bg-[#FF5F56]"></div>
                                      <div className="w-3 h-3 rounded-full bg-[#FFBD2E]"></div>
                                      <div className="w-3 h-3 rounded-full bg-[#27C93F]"></div>
                                    </div>
                                    <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">python_implementation.py</span>
                                  </div>
                                  <pre className="p-6 text-sm font-mono text-gray-300 overflow-x-auto leading-relaxed">
                                    <code>{content.code}</code>
                                  </pre>
                                </div>
                                <div className="bg-amber-50 border border-amber-100 p-4 rounded-2xl flex gap-3">
                                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
                                  <p className="text-xs text-amber-800 leading-relaxed">
                                    <strong>Pro Tip:</strong> Try running this code in a Jupyter Notebook or Google Colab to see the results in real-time.
                                  </p>
                                </div>
                              </motion.div>
                            )}

                            {activeTab === 'quiz' && (
                              <QuizView quiz={content.quiz || []} />
                            )}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>

                {/* Right Column: Progress & Stats */}
                <div className="w-full lg:w-80 space-y-6">
                  <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
                    <h4 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4 flex items-center gap-2">
                      <GraduationCap className="w-4 h-4" /> Learning Progress
                    </h4>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">Current Level</span>
                        <span className="font-bold text-indigo-600">Beginner</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-600 w-1/4 rounded-full"></div>
                      </div>
                      <p className="text-[10px] text-gray-400 leading-relaxed">
                        Complete quizzes and explore more topics to level up your ML expertise.
                      </p>
                    </div>
                  </div>

                  <div className="bg-indigo-600 p-6 rounded-3xl text-white shadow-lg shadow-indigo-200 relative overflow-hidden">
                    <Sparkles className="absolute -top-4 -right-4 w-24 h-24 opacity-10 rotate-12" />
                    <h4 className="text-sm font-bold uppercase tracking-widest opacity-60 mb-2">AI Insights</h4>
                    <p className="text-sm font-medium leading-relaxed">
                      "Machine learning is not just about algorithms; it's about finding patterns that humans might miss."
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-gray-100 mt-20">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-gray-400 text-sm">
          <div className="flex items-center gap-2">
            <Brain className="w-5 h-5" />
            <span className="font-bold text-gray-600">LearnSphere</span>
          </div>
          <p>© 2026 LearnSphere AI. Built for the Future of Education.</p>
          <div className="flex gap-6 font-medium">
            <a href="#" className="hover:text-indigo-600 transition-colors">Documentation</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function QuizView({ quiz }: { quiz: any[] }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleOptionSelect = (index: number) => {
    if (isSubmitted) return;
    setSelectedOption(index);
  };

  const handleSubmit = () => {
    if (selectedOption === null) return;
    setIsSubmitted(true);
    if (selectedOption === quiz[currentQuestion].correctAnswer) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < quiz.length - 1) {
      setCurrentQuestion(c => c + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setIsSubmitted(false);
    setScore(0);
    setShowResult(false);
  };

  if (showResult) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12 space-y-6">
        <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-10 h-10 text-indigo-600" />
        </div>
        <div>
          <h3 className="text-3xl font-bold">Quiz Complete!</h3>
          <p className="text-gray-500 mt-2">You scored {score} out of {quiz.length}</p>
        </div>
        <div className="flex justify-center gap-4">
          <button onClick={resetQuiz} className="px-8 py-3 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all">
            Try Again
          </button>
        </div>
      </motion.div>
    );
  }

  const question = quiz[currentQuestion];

  return (
    <div className="space-y-8 max-w-2xl mx-auto py-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Question {currentQuestion + 1} of {quiz.length}</span>
        <div className="flex gap-1">
          {quiz.map((_, i) => (
            <div key={i} className={cn("w-8 h-1 rounded-full transition-all", i <= currentQuestion ? "bg-indigo-600" : "bg-gray-100")} />
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="text-xl font-bold leading-tight">{question.question}</h3>
        <div className="grid gap-3">
          {question.options.map((option: string, index: number) => (
            <button
              key={index}
              onClick={() => handleOptionSelect(index)}
              className={cn(
                "w-full p-4 rounded-2xl text-left font-medium transition-all border-2",
                selectedOption === index 
                  ? "border-indigo-600 bg-indigo-50 text-indigo-700" 
                  : "border-gray-100 hover:border-indigo-200 hover:bg-gray-50",
                isSubmitted && index === question.correctAnswer && "border-emerald-500 bg-emerald-50 text-emerald-700",
                isSubmitted && selectedOption === index && index !== question.correctAnswer && "border-red-500 bg-red-50 text-red-700"
              )}
            >
              <div className="flex items-center justify-between">
                <span>{option}</span>
                {isSubmitted && index === question.correctAnswer && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                {isSubmitted && selectedOption === index && index !== question.correctAnswer && <AlertCircle className="w-5 h-5 text-red-500" />}
              </div>
            </button>
          ))}
        </div>
      </div>

      {isSubmitted && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
          <p className="text-sm text-gray-600 leading-relaxed">
            <strong className="text-gray-900">Explanation:</strong> {question.explanation}
          </p>
        </motion.div>
      )}

      <div className="flex justify-end">
        {!isSubmitted ? (
          <button
            disabled={selectedOption === null}
            onClick={handleSubmit}
            className="px-8 py-3 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all disabled:opacity-50"
          >
            Submit Answer
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="px-8 py-3 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all"
          >
            {currentQuestion === quiz.length - 1 ? 'Finish Quiz' : 'Next Question'}
          </button>
        )}
      </div>
    </div>
  );
}
