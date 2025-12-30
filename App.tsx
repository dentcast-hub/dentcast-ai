
import React, { useState, useRef, useCallback } from 'react';
import { ArticleSection, AudioState } from './types';
import ArticleContent from './components/ArticleContent';
import { speakText } from './services/geminiTTS';

const CONTENT: ArticleSection[] = [
  {
    title: "مقدمه",
    type: "intro",
    content: [
      "در ترمیم‌های رزینی مستقیم، یکی از نقاط تصمیم‌گیری مهم، نحوه‌ی برخورد با لایه باندینگ پیش از اعمال کامپوزیت است.",
      "برخی کلینیسین‌ها باندینگ را جداگانه کیور می‌کنند و برخی دیگر، کامپوزیت را مستقیماً روی باندینگِ کیور‌نشده قرار می‌دهند. این تفاوت ظاهراً ساده، می‌تواند بر استحکام اتصال، کنترل رطوبت، حساسیت پس از درمان و حتی سهولت کار بالینی اثر بگذارد."
    ]
  },
  {
    title: "کیور کردن باندینگ قبل از قرار دادن کامپوزیت",
    type: "positive",
    content: [
      "افزایش استحکام باند: پلیمریزاسیون کامل باندینگ باعث ایجاد شبکه رزینی پایدارتر شده و اتصال بین دندان و کامپوزیت را تقویت می‌کند.",
      "کنترل بهتر رطوبت: با کیور شدن باند، احتمال نفوذ رطوبت به لایه اتصال کاهش می‌یابد و ریسک تضعیف باند کمتر می‌شود.",
      "کاهش حساسیت پس از درمان: بسته‌شدن بهتر توبول‌ها و پلیمریزاسیون کامل‌تر می‌تواند حساسیت بعد از ترمیم را کاهش دهد.",
      "سهولت لایه‌گذاری کامپوزیت: سطح یکنواخت باند کیورشده، کنترل و شکل‌دهی کامپوزیت را ساده‌تر می‌کند."
    ]
  },
  {
    title: "محدودیت‌ها و چالش‌ها",
    type: "negative",
    content: [
      "تشکیل لایه مهارکننده اکسیژن: در زمان کیور، لایه‌ای غنی از مونومرهای پلیمریزه‌نشده روی سطح باند ایجاد می‌شود که می‌تواند اتصال شیمیایی بین باند و کامپوزیت را تضعیف کند.",
      "افزایش زمان درمان: نیاز به یک مرحله کیور اضافی باعث طولانی‌تر شدن پروسه درمان می‌شود."
    ]
  },
  {
    title: "قرار دادن کامپوزیت بدون کیور کردن باندینگ",
    type: "intro",
    content: [
      "عدم تشکیل لایه مهارکننده اکسیژن: در این روش، باند و کامپوزیت هم‌زمان پلیمریزه می‌شوند و اتصال شیمیایی بین آن‌ها بدون مانع انجام می‌شود.",
      "کاهش زمان درمان: حذف مرحله کیور جداگانه باعث ساده‌تر و سریع‌تر شدن روند کار می‌شود."
    ]
  },
  {
    title: "محدودیت‌ها و ریسک‌ها",
    type: "negative",
    content: [
      "کنترل دشوارتر رطوبت: چون باند هنوز پلیمریزه نشده، نفوذ رطوبت می‌تواند اتصال را تضعیف کند.",
      "احتمال کاهش استحکام باند: در برخی شرایط، پلیمریزاسیون هم‌زمان ممکن است منجر به استحکام کمتر نسبت به کیور جداگانه شود."
    ]
  },
  {
    title: "جمع‌بندی تحلیلی",
    type: "summary",
    content: [
      "بر اساس شواهد تجربی و تحلیل مکانیزم‌های اتصال رزینی، در اغلب شرایط بالینی اثر مثبت کیور کردن باندینگ پیش از قرار دادن کامپوزیت بر استحکام کلی اتصال، غالب بر اثر منفی لایه مهارکننده اکسیژن است.",
      "با این حال، نتیجه نهایی به عوامل متعددی وابسته است؛ از جمله: نوع سیستم باندینگ، شدت و کیفیت نور دستگاه لایت‌کیور، و مهارت و تکنیک اپراتور. بنابراین انتخاب روش باید آگاهانه، مبتنی بر سیستم مورد استفاده و شرایط کلینیکی انجام شود."
    ]
  }
];

const App: React.FC = () => {
  const [audioState, setAudioState] = useState<AudioState>({
    isPlaying: false,
    isLoading: false,
    error: null
  });
  
  const audioSourceRef = useRef<AudioBufferSourceNode | null>(null);

  const handlePlayAudio = useCallback(async () => {
    if (audioState.isPlaying) {
      audioSourceRef.current?.stop();
      setAudioState(prev => ({ ...prev, isPlaying: false }));
      return;
    }

    setAudioState(prev => ({ ...prev, isLoading: true, error: null }));
    
    try {
      // Concatenate all text for a full reading experience
      const fullText = CONTENT.map(s => `${s.title}. ${s.content.join(' ')}`).join('. ');
      const source = await speakText(fullText);
      
      audioSourceRef.current = source;
      source.onended = () => {
        setAudioState(prev => ({ ...prev, isPlaying: false }));
      };

      source.start(0);
      setAudioState({ isPlaying: true, isLoading: false, error: null });
    } catch (err) {
      console.error(err);
      setAudioState({ 
        isPlaying: false, 
        isLoading: false, 
        error: "خطا در پخش صوتی. لطفا اتصال خود را بررسی کنید." 
      });
    }
  }, [audioState.isPlaying]);

  return (
    <div className="min-h-screen pb-20 px-4 md:px-8 max-w-4xl mx-auto">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-slate-50/80 backdrop-blur-md py-6 mb-8 border-b border-slate-200">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-800 tracking-tight">
              پروتکل‌های ترمیم رزینی
            </h1>
            <p className="text-slate-500 mt-1">بررسی مقایسه‌ای زمان‌بندی کیورینگ باندینگ</p>
          </div>
          
          <button
            onClick={handlePlayAudio}
            disabled={audioState.isLoading}
            className={`flex items-center justify-center gap-3 px-6 py-3 rounded-full font-bold transition-all shadow-lg active:scale-95 ${
              audioState.isPlaying 
                ? 'bg-red-500 text-white hover:bg-red-600' 
                : 'bg-indigo-600 text-white hover:bg-indigo-700'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {audioState.isLoading ? (
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : audioState.isPlaying ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H10a1 1 0 01-1-1v-4z"></path></svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"></path></svg>
            )}
            <span>{audioState.isPlaying ? 'توقف خواندن' : 'شنیدن متن (صوتی)'}</span>
          </button>
        </div>
        
        {audioState.error && (
          <div className="mt-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"></path></svg>
            {audioState.error}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main>
        <ArticleContent sections={CONTENT} />
      </main>

      {/* Footer */}
      <footer className="mt-16 pt-8 border-t border-slate-200 text-center text-slate-400 text-sm">
        <p>گردآوری شده توسط تیم کلینیکی - ۱۴۰۳</p>
      </footer>
    </div>
  );
};

export default App;
