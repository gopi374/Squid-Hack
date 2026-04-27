import React, { useState } from 'react';
import MainLayout from '../components/layout/MainLayout';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface SubEvent {
  time: string;
  title: string;
  description: string;
}

interface Round {
  id: string;
  number: string;
  title: string;
  dateRange: string;
  color: 'pink' | 'teal' | 'white';
  subEvents: SubEvent[];
}

const rounds: Round[] = [
  {
    id: 'round-1',
    number: '01',
    title: 'QUALIFICATION',
    dateRange: 'Jun 01 - Jun 03',
    color: 'pink',
    subEvents: [
      { time: 'Jun 01, 09:00', title: 'Applications open', description: 'Final submissions reviewed by committee' },
      { time: 'Jun 03, 18:00', title: 'Team announcements', description: 'Accepted teams notified via dashboard' },
      { time: 'Jun 03, 10:00', title: 'Kickoff briefing', description: 'Virtual orientation session with all teams' },
      { time: 'Jun 04, 23:59', title: 'Prototype deadline', description: '3-minute demo submitted to judges' },
    ]
  },
  {
    id: 'round-2',
    number: '02',
    title: 'COMPETITION',
    dateRange: 'Jun 05 - Jun 07',
    color: 'teal',
    subEvents: [
      { time: 'Jun 05, 06:00', title: 'Build begins', description: 'Theme and constraints revealed live' },
      { time: 'Jun 06, 12:00', title: 'Mentor sessions open', description: '1:1 slots with industry experts' },
      { time: 'Jun 07, 03:00', title: 'Build sprint ends', description: 'All submissions locked' },
      { time: 'Jun 07, 04:00', title: 'Top 10 announced', description: 'Finalists contacted directly' },
    ]
  },
  {
    id: 'final-round',
    number: '03',
    title: 'FINALE',
    dateRange: 'Jun 07',
    color: 'white',
    subEvents: [
      { time: 'Jun 07, 06:00', title: 'Live presentations begin', description: 'Each team gets 8 minutes + Q&A' },
      { time: 'Jun 07, 09:00', title: 'Judge deliberation', description: 'Closed scoring panel session' },
      { time: 'Jun 07, 12:00', title: 'Awards ceremony', description: 'Winners announced, prizes distributed' },
      { time: 'Jun 07, 15:00', title: 'Networking reception', description: 'Open to all participants and sponsors' },
    ]
  }
];

const RoundCard = ({ round, isOpen, onToggle }: { round: Round, isOpen: boolean, onToggle: () => void }) => {
  const colorClasses = {
    pink: 'border-squid-pink shadow-[0_0_15px_rgba(255,0,91,0.2)]',
    teal: 'border-squid-teal shadow-[0_0_15px_rgba(0,191,165,0.2)]',
    white: 'border-white shadow-[0_0_15px_rgba(255,255,255,0.2)]'
  };

  const textClasses = {
    pink: 'text-squid-pink',
    teal: 'text-squid-teal',
    white: 'text-white'
  };

  const bgClasses = {
    pink: 'bg-squid-pink/5',
    teal: 'bg-squid-teal/5',
    white: 'bg-white/5'
  };

  return (
    <div className={`mb-6 transition-all duration-500 ${isOpen ? 'scale-[1.02]' : 'scale-100'}`}>
      <button
        onClick={onToggle}
        className={`w-full text-left border rounded-lg p-5 flex items-center justify-between transition-all duration-300 bg-black/40 backdrop-blur-md ${isOpen ? colorClasses[round.color] : 'border-white/10 hover:border-white/30'}`}
      >
        <div className="flex items-center gap-6">
          <div className={`font-cyber text-lg px-3 py-1 border rounded ${isOpen ? colorClasses[round.color] + ' ' + textClasses[round.color] : 'border-white/20 text-gray-400'}`}>
            {round.number}
          </div>
          <div>
            <div className={`text-xs font-cyber tracking-tighter mb-1 ${isOpen ? textClasses[round.color] : 'text-gray-500'}`}>
              {round.id === 'final-round' ? 'FINAL ROUND' : `ROUND ${parseInt(round.number)}`}
            </div>
            <div className={`text-2xl md:text-3xl font-cyber tracking-wider ${isOpen ? 'text-white' : 'text-gray-300'}`}>
              {round.title}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className={`hidden sm:block font-cyber text-sm tracking-tight ${isOpen ? 'text-white' : 'text-gray-500'}`}>
            {round.dateRange}
          </div>
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            className={isOpen ? textClasses[round.color] : 'text-gray-500'}
          >
            <ChevronDown size={24} />
          </motion.div>
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className={`mt-2 p-6 rounded-lg border border-white/5 grid grid-cols-1 md:grid-cols-2 gap-8 ${bgClasses[round.color]}`}>
              {round.subEvents.map((event, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="space-y-1"
                >
                  <div className={`font-cyber text-xs tracking-tighter ${textClasses[round.color]}`}>
                    {event.time}
                  </div>
                  <div className="text-white font-cyber text-lg tracking-wide">
                    {event.title}
                  </div>
                  <div className="text-gray-400 text-sm font-light leading-relaxed">
                    {event.description}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Schedule = () => {
  const [openRound, setOpenRound] = useState<string | null>('round-1');

  return (
    <MainLayout>
      <section className="pt-32 pb-20 min-h-screen relative overflow-hidden bg-[#050505]">
        {/* Background elements */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
          <div className="absolute top-1/4 left-[-10%] w-[500px] h-[500px] bg-squid-pink/20 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-1/4 right-[-10%] w-[500px] h-[500px] bg-squid-teal/20 rounded-full blur-[120px]"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16 text-center mx-auto"
          >
            <h1 className="text-5xl md:text-8xl font-cyber tracking-tighter mb-4">
              THE <span className="text-squid-pink drop-shadow-[0_0_15px_rgba(255,0,91,0.5)]">ROUNDS</span>
            </h1>
            <p className="text-gray-400 font-cyber text-sm md:text-base tracking-widest max-w-lg uppercase mx-auto">
              Scroll-triggered progression. Expand each round for full event details.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {rounds.map((round) => (
              <RoundCard
                key={round.id}
                round={round}
                isOpen={openRound === round.id}
                onToggle={() => setOpenRound(openRound === round.id ? null : round.id)}
              />
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mt-20 border-t border-white/10 pt-10 flex flex-col md:flex-row justify-center items-center gap-6"
          >
            <div className="text-gray-500 font-code text-xs uppercase tracking-[0.3em] text-center">
              All times are in UTC+5:30 (IST)
            </div>
            <div className="flex items-center gap-4 justify-center">
              <span className="w-12 h-[1px] bg-white/20"></span>
              <span className="font-cyber text-xs text-white tracking-widest uppercase text-center">Subject to modification</span>
              <span className="w-12 h-[1px] bg-white/20"></span>
            </div>
          </motion.div>
        </div>
      </section>
    </MainLayout>
  );
};

export default Schedule;
