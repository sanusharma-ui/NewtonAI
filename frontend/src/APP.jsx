import { useState, useEffect, useRef } from "react";
import { Send, Brain, BookOpen, X, Search, Moon, Sun, Volume2, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function QuillWriter({ text, onFinish }) {
  const [displayed, setDisplayed] = useState("");
  const letters = text.split("");
  const intervalRef = useRef(null);

  useEffect(() => {
    setDisplayed("");
    let index = 0;
    intervalRef.current = setInterval(() => {
      if (index < letters.length) {
        setDisplayed((prev) => prev + letters[index]);
        index++;
      } else {
        clearInterval(intervalRef.current);
        onFinish?.();
      }
    }, 25);
    return () => clearInterval(intervalRef.current);
  }, [text, onFinish]);

  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="inline-block relative font-serif"
    >
      {displayed}
      <motion.span
        className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
        animate={{ width: displayed.length > 0 ? "100%" : "0%" }}
        transition={{ duration: 0.3 }}
      />
      <span className="animate-pulse ml-1 text-cyan-400">|</span>
    </motion.span>
  );
}

function NewtonAvatar() {
  return (
    <motion.div
      className="relative w-full h-48 sm:h-64 md:h-80 bg-gradient-to-br from-charcoal-900 via-blue-900/20 to-charcoal-900 rounded-xl border border-amber-500/30 shadow-xl overflow-hidden"
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-amber-500/10 animate-pulse">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Portrait_of_Sir_Isaac_Newton%2C_1689_%28brightened%29.jpg/996px-Portrait_of_Sir_Isaac_Newton%2C_1689_%28brightened%29.jpg"
          alt="Sir Isaac Newton"
          className="w-full h-full object-cover opacity-70"
        />
      </div>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-amber-400 font-serif tracking-wider uppercase">
        Sir Isaac Newton
      </div>
    </motion.div>
  );
}

function ObservationJournal({ messages, onNoteSelect }) {
  const [search, setSearch] = useState("");
  const notes = [
    { id: 1, title: "On Gravitation", content: "Every body attracts every other...", category: "Physics" },
    { id: 2, title: "Fluxions Method", content: "The infinitesimal calculus...", category: "Mathematics" },
    { id: 3, title: "Opticks Notes", content: "Refraction through prisms...", category: "Optics" },
    { id: 4, title: "Laws of Motion", content: "An object persists in its state...", category: "Physics" },
  ];

  const filteredNotes = notes.filter(note => 
    note.title.toLowerCase().includes(search.toLowerCase()) || 
    note.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-serif font-semibold text-amber-300 uppercase tracking-wide">Observation Journal</h3>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search notes..."
          className="w-full pl-10 pr-4 py-2 bg-charcoal-800/50 border border-amber-500/30 rounded-lg text-ivory-100 placeholder-amber-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/30 text-sm"
        />
      </div>
      <div className="space-y-3 max-h-[50vh] overflow-y-auto pr-2">
        {filteredNotes.map((note) => (
          <motion.button
            key={note.id}
            whileHover={{ x: 4, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onNoteSelect(note)}
            className="w-full p-4 bg-ivory-50/80 border border-amber-400/30 rounded-lg text-charcoal-900 hover:bg-amber-100/50 transition-all duration-300 shadow-sm hover:shadow-amber-200/20"
          >
            <p className="font-serif text-sm font-medium text-charcoal-900">{note.title}</p>
            <p className="text-xs text-charcoal-900/70 mt-1">{note.content.slice(0, 50)}...</p>
            <span className="inline-block mt-2 px-2 py-1 bg-amber-100/50 text-amber-600 text-xs font-sans rounded-full">
              {note.category}
            </span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

function ExperimentPanel({ onExperimentSelect }) {
  const [activeExperiment, setActiveExperiment] = useState(null);

  const experiments = [
    { id: "prism", title: "Prism Refraction", icon: <Zap className="w-4 h-4" /> },
    { id: "pendulum", title: "Pendulum Motion", icon: <Zap className="w-4 h-4" rotate={45} /> },
  ];

  return (
    <div className="mt-6 p-4 bg-charcoal-900/50 border border-amber-500/20 rounded-lg shadow-md">
      <h4 className="text-sm font-serif text-amber-300 mb-3 uppercase tracking-wide flex items-center gap-2">
        <Zap className="w-4 h-4" />
        Experimental Apparatus
      </h4>
      <div className="space-y-2">
        {experiments.map((exp) => (
          <motion.button
            key={exp.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              setActiveExperiment(exp.id === activeExperiment ? null : exp.id);
              onExperimentSelect(exp.id === activeExperiment ? null : exp.id);
            }}
            className="w-full flex items-center justify-between p-3 bg-ivory-50/30 border border-amber-400/20 rounded-lg text-charcoal-900 hover:bg-amber-100/30 transition-all duration-200"
          >
            <div className="flex items-center gap-2">
              {exp.icon}
              <span className="font-sans text-xs">{exp.title}</span>
            </div>
            {activeExperiment === exp.id && <Zap className="w-3 h-3 text-cyan-400 animate-pulse" />}
          </motion.button>
        ))}
      </div>
      {activeExperiment && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 p-3 bg-charcoal-800/50 rounded-lg border border-amber-500/20"
        >
          {activeExperiment === "prism" ? (
            <motion.div
              className="h-16 bg-gradient-to-r from-red-500 via-green-500 to-blue-500 rounded-md"
              animate={{ x: [-20, 20, -20] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          ) : (
            <motion.div
              className="w-8 h-8 bg-amber-400 rounded-full mx-auto"
              animate={{ rotate: [0, 45, -45, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
          )}
        </motion.div>
      )}
    </div>
  );
}

function ThemeToggle({ theme, onToggle }) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onToggle}
      className="p-2 rounded-lg bg-charcoal-900/50 border border-amber-500/30 text-amber-300 hover:bg-cyan-500/20 hover:border-cyan-400/30 transition-all duration-200"
      title={theme === "classic" ? "Switch to AI Mode" : "Switch to Classic Mode"}
    >
      {theme === "classic" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
    </motion.button>
  );
}

function App() {
  const [messages, setMessages] = useState([
    {
      text: "Good morrow, seeker of knowledge. I am Sir Isaac Newton, summoned from the aether. Pose thy inquiries on the calculus, the heavens, or the prism's secrets.",
      sender: "newton",
      done: true,
      timestamp: Date.now(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [theme, setTheme] = useState("classic");
  const [voiceMode, setVoiceMode] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);
  const [isJournalOpen, setIsJournalOpen] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Voice mode setup
  useEffect(() => {
    if (voiceMode) {
      const voices = speechSynthesis.getVoices();
      if (!voices.find(voice => voice.lang.includes('en-GB'))) {
        console.warn("British English voice not available");
      }
    }
  }, [voiceMode]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setMessages((prev) => [...prev, { text: userMsg, sender: "user", done: true, timestamp: Date.now() }]);
    setInput("");
    setLoading(true);

    // Prism flash effect
    const prismFlash = document.createElement("div");
    prismFlash.className = "fixed inset-0 pointer-events-none z-50";
    prismFlash.innerHTML = '<div class="absolute inset-0 bg-gradient-to-r from-cyan-400/20 via-transparent to-cyan-400/20 animate-flash"></div>';
    document.body.appendChild(prismFlash);
    setTimeout(() => prismFlash.remove(), 600);

    try {
      const res = await fetch("http://localhost:8000/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: userMsg }),
      });
      const data = await res.json();

      const newMsg = { text: data.answer, sender: "newton", done: false, timestamp: Date.now() };
      setMessages((prev) => [...prev, newMsg]);

      if (voiceMode) {
        const utterance = new SpeechSynthesisUtterance(data.answer);
        utterance.voice = speechSynthesis.getVoices().find(voice => voice.lang.includes('en-GB')) || speechSynthesis.getVoices()[0];
        utterance.rate = 0.9;
        utterance.pitch = 1;
        speechSynthesis.speak(utterance);
      }
    } catch (err) {
      const errorMsg = "Alas, the aether is disturbed. Pray, retry thy query.";
      setMessages((prev) => [...prev, { text: errorMsg, sender: "newton", done: true, timestamp: Date.now() }]);
      if (voiceMode) {
        const utterance = new SpeechSynthesisUtterance(errorMsg);
        utterance.voice = speechSynthesis.getVoices().find(voice => voice.lang.includes('en-GB')) || speechSynthesis.getVoices()[0];
        utterance.rate = 0.9;
        speechSynthesis.speak(utterance);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleTypingDone = (index) => {
    setMessages((prev) => prev.map((m, i) => (i === index ? { ...m, done: true } : m)));
  };

  const onNoteSelect = (note) => {
    setSelectedNote(note);
    setMessages((prev) => [
      ...prev,
      {
        text: `From my journal: "${note.title}". ${note.content.slice(0, 100)}... Contemplate this wisdom.`,
        sender: "newton",
        done: true,
        timestamp: Date.now(),
        note,
      },
    ]);
    if (voiceMode) {
      const utterance = new SpeechSynthesisUtterance(`From my journal: ${note.title}. ${note.content.slice(0, 100)}... Contemplate this wisdom.`);
      utterance.voice = speechSynthesis.getVoices().find(voice => voice.lang.includes('en-GB')) || speechSynthesis.getVoices()[0];
      utterance.rate = 0.9;
      speechSynthesis.speak(utterance);
    }
    setIsJournalOpen(false);
  };

  const onExperimentSelect = (expId) => {
    setMessages((prev) => [
      ...prev,
      {
        text: `Initiating experiment: ${expId === "prism" ? "Prism Refraction" : "Pendulum Motion"}. Observe the phenomena.`,
        sender: "newton",
        done: true,
        timestamp: Date.now(),
      },
    ]);
  };

  const isClassic = theme === "classic";

  return (
    <div className={`min-h-screen relative overflow-hidden transition-all duration-500 ${
      isClassic ? "bg-gradient-to-br from-ivory-50 via-amber-50 to-rose-50" : "bg-gradient-to-br from-charcoal-900 via-cyan-900/20 to-charcoal-900"
    }`}>
      {/* Ambient particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-10 -left-20 w-40 h-40 bg-amber-500/10 rounded-full blur-2xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-10 -right-20 w-48 h-48 bg-cyan-400/10 rounded-full blur-2xl"
          animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
      </div>

      {/* Mobile Journal Toggle */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsJournalOpen(!isJournalOpen)}
        className="lg:hidden fixed top-4 right-4 z-50 p-3 bg-charcoal-900/50 border border-amber-500/30 rounded-lg text-amber-300 hover:bg-cyan-500/20"
      >
        <BookOpen className="w-5 h-5" />
      </motion.button>

      {/* Main Layout */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 h-screen flex flex-col lg:flex-row gap-4 sm:gap-6">
        {/* Left: Newton Avatar */}
        <motion.aside
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="w-full lg:w-64 flex-shrink-0"
        >
          <NewtonAvatar />
          <div className="mt-4 flex flex-col sm:flex-row gap-2">
            <ThemeToggle theme={theme} onToggle={() => setTheme(theme === "classic" ? "ai" : "classic")} />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setVoiceMode(!voiceMode)}
              className={`p-2 rounded-lg bg-charcoal-900/50 border border-amber-500/30 text-amber-300 hover:bg-cyan-500/20 transition-all duration-200 ${voiceMode ? "border-cyan-400/30 text-cyan-400" : ""}`}
              title={voiceMode ? "Disable Voice Mode" : "Enable Voice Mode"}
            >
              <Volume2 className="w-5 h-5" />
            </motion.button>
          </div>
        </motion.aside>

        {/* Center: Chat Area */}
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex-1 flex flex-col"
        >
          {/* Header */}
          <header className="mb-4 sm:mb-6 p-4 bg-ivory-50/10 backdrop-blur-xl border border-amber-500/20 rounded-xl">
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-amber-300 uppercase tracking-wider text-center">
              Sir Isaac Newton
            </h1>
            <p className={`text-xs sm:text-sm text-center font-sans ${isClassic ? "text-charcoal-900/70" : "text-cyan-300/70"}`}>
              Reborn in India • 1642 - ∞
            </p>
          </header>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto space-y-4 sm:space-y-6 px-2 sm:px-4 mb-4 sm:mb-6 bg-ivory-50/20 backdrop-blur-xl rounded-xl border border-amber-400/30">
            <AnimatePresence>
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] sm:max-w-2xl px-4 sm:px-6 py-3 sm:py-4 rounded-xl shadow-md relative ${
                      msg.sender === "user"
                        ? "bg-gradient-to-r from-cyan-600 to-blue-600 text-ivory-100 font-sans"
                        : isClassic
                        ? "bg-gradient-to-br from-ivory-50/90 to-amber-100/50 text-charcoal-900 border border-amber-400/50"
                        : "bg-gradient-to-br from-charcoal-900/80 to-cyan-900/30 text-ivory-100 border border-cyan-400/30"
                    }`}
                  >
                    <p className={`text-sm sm:text-base leading-relaxed whitespace-pre-wrap ${
                      msg.sender === "newton" ? "font-serif" : "font-sans"
                    }`}>
                      {msg.sender === "newton" && !msg.done ? (
                        <QuillWriter text={msg.text} onFinish={() => handleTypingDone(i)} />
                      ) : (
                        msg.text
                      )}
                    </p>
                    <div className={`absolute -top-2 ${msg.sender === "user" ? "-right-2" : "-left-2"} w-5 h-5 bg-amber-500 rounded-full flex items-center justify-center text-xs font-serif text-ivory-100`}>
                      {msg.sender === "user" ? "Q" : "N"}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {loading && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                <div className={`${isClassic ? "bg-ivory-50/90 text-charcoal-900" : "bg-charcoal-900/80 text-ivory-100"} px-4 sm:px-6 py-3 sm:py-4 rounded-xl border border-amber-400/30 shadow-md`}>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce" />
                    <span className="italic font-serif text-sm">Pondering the cosmos...</span>
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 bg-charcoal-900/20 backdrop-blur-xl rounded-xl border border-amber-500/20">
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Inquire of Nature's secrets..."
                className={`flex-1 px-4 sm:px-6 py-3 sm:py-4 rounded-xl text-sm sm:text-base font-sans border-2 ${
                  isClassic
                    ? "bg-ivory-50/80 border-amber-400/50 text-charcoal-900 placeholder-charcoal-900/50 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20"
                    : "bg-charcoal-900/50 border-cyan-500/30 text-ivory-100 placeholder-ivory-100/50 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                } transition-all duration-200 focus:outline-none`}
              />
              <motion.button
                whileHover={{ scale: 1.05, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                onClick={sendMessage}
                disabled={loading || !input.trim()}
                className="p-3 sm:p-4 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 text-ivory-100 shadow-md hover:shadow-amber-500/25 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
              >
                <Send className="w-4 h-4 sm:w-5 h-5" />
              </motion.button>
            </div>
            <p className={`mt-2 text-center text-xs font-serif italic ${isClassic ? "text-charcoal-900/60" : "text-ivory-100/60"}`}>
              Precision in query, as in experiment.
            </p>
          </div>
        </motion.main>

        {/* Right: Journal (Desktop) or Mobile Overlay */}
        <motion.aside
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className={`${
            isJournalOpen ? "fixed inset-0 z-50 bg-charcoal-900/95 p-4 sm:p-6" : "hidden"
          } lg:block lg:static lg:w-64 lg:flex-shrink-0 lg:bg-transparent`}
        >
          <div className="lg:h-full flex flex-col">
            {isJournalOpen && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsJournalOpen(false)}
                className="lg:hidden self-end p-2 bg-charcoal-900/50 border border-amber-500/30 rounded-lg text-amber-300 hover:bg-cyan-500/20 mb-4"
              >
                <X className="w-5 h-5" />
              </motion.button>
            )}
            <ObservationJournal messages={messages} onNoteSelect={onNoteSelect} />
            <ExperimentPanel onExperimentSelect={onExperimentSelect} />
            {selectedNote && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 p-3 bg-amber-100/30 border border-amber-400/50 rounded-lg text-sm text-charcoal-900"
              >
                <p className="font-serif italic">Selected: {selectedNote.title}</p>
                <p className="text-xs mt-1">{selectedNote.content.slice(0, 100)}...</p>
              </motion.div>
            )}
          </div>
        </motion.aside>
      </div>

      <style jsx>{`
        @keyframes flash {
          0% { opacity: 1; transform: scale(1); }
          100% { opacity: 0; transform: scale(1.5); }
        }
        .animate-flash { animation: flash 0.6s ease-out forwards; }
      `}</style>
    </div>
  );
}

export default App;