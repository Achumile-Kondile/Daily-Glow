import React, { useState, useEffect } from 'react';
import { 
  Sparkles, Heart, CheckCircle, ScrollText, 
  Moon, Sun, BookOpen, Share2, Volume2, 
  ChevronLeft, ChevronRight 
} from 'lucide-react';
import { generateYearlyData } from './data';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [calendar, setCalendar] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [completedReadings, setCompletedReadings] = useState({});
  const [allNotes, setAllNotes] = useState({});
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    const data = generateYearlyData();
    setCalendar(data);
    setSelectedDate(data[0]); 
    
    // Load local data (Private to the user's browser)
    const savedProgress = localStorage.getItem('glow_progress');
    const savedNotes = localStorage.getItem('glow_notes');
    const savedTheme = localStorage.getItem('glow_theme');
    
    if (savedProgress) setCompletedReadings(JSON.parse(savedProgress));
    if (savedNotes) setAllNotes(JSON.parse(savedNotes));
    if (savedTheme === 'dark') setIsDarkMode(true);
  }, []);

  // Handle Note Auto-Save
  const handleNoteChange = (text) => {
    const updatedNotes = { ...allNotes, [selectedDate.date]: text };
    setAllNotes(updatedNotes);
    localStorage.setItem('glow_notes', JSON.stringify(updatedNotes));
  };

  // Toggle Reading Status
  const toggleReading = (date) => {
    const newProgress = { ...completedReadings, [date]: !completedReadings[date] };
    setCompletedReadings(newProgress);
    localStorage.setItem('glow_progress', JSON.stringify(newProgress));
  };

  // Audio Function
  const speakVerse = (text) => {
    window.speechSynthesis.cancel();
    if (isSpeaking) {
      setIsSpeaking(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.85;
    utterance.onend = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  // Share Function
  const shareVerse = () => {
    const text = `"${selectedDate.text}" — ${selectedDate.ref}\n\nRead today's word on Daily Glow ✨`;
    navigator.clipboard.writeText(text);
    alert("Verse copied to clipboard! Share the light. ✨");
  };

  if (!selectedDate) return <div className="min-h-screen flex items-center justify-center font-serif text-rose-gold italic">Gathering the Word...</div>;

  return (
    <div className={`min-h-screen transition-colors duration-1000 font-serif ${isDarkMode ? 'bg-[#1A1816] text-[#FAF7F2]' : 'bg-[#FAF7F2] text-gray-800'}`}>
      
      {/* Navigation */}
      <nav className="max-w-6xl mx-auto px-6 py-10 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-rose-gold/20 p-2 rounded-xl">
            <BookOpen className="text-rose-gold" size={24} />
          </div>
          <span className="font-bold tracking-tighter text-2xl">Daily Glow</span>
        </div>
        
        <button 
          onClick={() => {
            const nextTheme = !isDarkMode;
            setIsDarkMode(nextTheme);
            localStorage.setItem('glow_theme', nextTheme ? 'dark' : 'light');
          }}
          className={`p-3 rounded-full transition-all ${isDarkMode ? 'bg-white/10 text-rose-gold shadow-lg' : 'bg-white text-gray-400 shadow-sm border border-gray-100'}`}
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </nav>

      <main className="max-w-6xl mx-auto px-6 pb-20 space-y-12">
        
        {/* Horizontal Calendar Slider */}
        <section className="relative">
          <div className="flex gap-4 overflow-x-auto pb-6 no-scrollbar snap-x">
            {calendar.slice(0, 90).map((day) => (
              <button
                key={day.date}
                onClick={() => {
                  setSelectedDate(day);
                  window.speechSynthesis.cancel();
                  setIsSpeaking(false);
                }}
                className={`flex-shrink-0 w-16 h-24 rounded-[2rem] flex flex-col items-center justify-center transition-all border snap-center ${
                  selectedDate.date === day.date 
                  ? 'bg-rose-gold border-rose-gold text-white shadow-xl -translate-y-2' 
                  : isDarkMode ? 'bg-[#2D2A26] border-white/5 text-gray-500' : 'bg-white border-gray-100 text-gray-400'
                }`}
              >
                <span className="text-[9px] uppercase font-bold tracking-tighter">{day.displayDate.substring(0, 3)}</span>
                <span className="text-xl font-bold">{day.date.split('-')[2]}</span>
                {completedReadings[day.date] && <Heart size={8} className="mt-1 fill-current" />}
              </button>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Main Scripture Card */}
          <AnimatePresence mode="wait">
            <motion.div 
              key={selectedDate.date}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className={`${isDarkMode ? 'bg-[#2D2A26]' : 'bg-white'} p-12 rounded-[3.5rem] shadow-sm border border-rose-gold/10 relative overflow-hidden`}>
                 <div className="flex justify-between items-start mb-8">
                    <Sparkles className="text-rose-gold opacity-40" size={28} />
                    <div className="flex gap-2">
                       <button onClick={() => speakVerse(selectedDate.text)} className="p-2 rounded-full hover:bg-rose-gold/10 text-rose-gold transition-colors">
                          <Volume2 size={20} className={isSpeaking ? "animate-pulse" : ""} />
                       </button>
                       <button onClick={shareVerse} className="p-2 rounded-full hover:bg-rose-gold/10 text-rose-gold transition-colors">
                          <Share2 size={20} />
                       </button>
                    </div>
                 </div>

                 <p className="text-3xl md:text-4xl italic leading-tight font-light mb-10 text-balance">
                   "{selectedDate.text}"
                 </p>

                 <p className="font-bold text-luxury-gold text-2xl tracking-tight">— {selectedDate.ref}</p>
              </div>

              <button 
                onClick={() => toggleReading(selectedDate.date)}
                className={`w-full flex items-center justify-center gap-4 p-8 rounded-[2.5rem] border-2 font-bold text-xl transition-all active:scale-95 ${
                  completedReadings[selectedDate.date] 
                  ? 'bg-green-500 border-green-500 text-white shadow-xl' 
                  : 'bg-transparent border-rose-gold text-rose-gold hover:bg-rose-gold hover:text-white'
                }`}
              >
                {completedReadings[selectedDate.date] ? (
                  <><CheckCircle size={28} /> Word Received</>
                ) : (
                  "Mark as Read"
                )}
              </button>
            </motion.div>
          </AnimatePresence>

          {/* Reflection Sanctuary */}
          <div className={`${isDarkMode ? 'bg-[#262320]' : 'bg-[#FFFDFB]'} p-12 rounded-[3.5rem] shadow-inner flex flex-col min-h-[500px] border border-rose-gold/5`}>
            <div className="flex items-center gap-3 mb-10">
              <ScrollText size={24} className="text-rose-gold" />
              <h2 className="text-2xl font-bold tracking-tight">Daily Reflection</h2>
            </div>
            
            <textarea 
              value={allNotes[selectedDate.date] || ""}
              onChange={(e) => handleNoteChange(e.target.value)}
              placeholder="What is God speaking to your heart today? Your notes are private and saved only on this device."
              className={`flex-grow bg-transparent border-none focus:ring-0 text-xl md:text-2xl leading-relaxed resize-none placeholder-gray-400 italic outline-none ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}
            />

            <div className="mt-8 pt-8 border-t border-rose-gold/10 flex justify-between items-center">
              <span className="text-[10px] text-rose-gold font-bold uppercase tracking-[0.3em]">Privacy Guaranteed</span>
              <Heart size={16} className={allNotes[selectedDate.date] ? "text-rose-gold fill-rose-gold" : "text-gray-200"} />
            </div>
          </div>

        </div>

        <footer className="pt-32 pb-10 text-center opacity-40">
           <div className="h-px w-12 bg-rose-gold/40 mx-auto mb-6" />
           <p className="text-[10px] tracking-[0.6em] font-bold uppercase">Consistency over Perfection • Built with Love</p>
        </footer>

      </main>
    </div>
  );
}

export default App;