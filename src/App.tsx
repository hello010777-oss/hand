import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Search, Sparkles, BookOpen, MessageCircle } from 'lucide-react';
import { auth, db, collection, query, orderBy, onSnapshot } from './lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { SignEntry } from './types';
import { Navbar } from './components/Navbar';
import { EntryCard } from './components/EntryCard';
import { UploadModal } from './components/UploadModal';

export default function App() {
  const [entries, setEntries] = useState<SignEntry[]>([]);
  const [user, setUser] = useState(auth.currentUser);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      setUser(user);
    });

    const q = query(collection(db, 'signEntries'), orderBy('createdAt', 'desc'));
    const unsubscribeSnapshot = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as SignEntry[];
      setEntries(docs);
      setIsLoading(false);
    });

    return () => {
      unsubscribeAuth();
      unsubscribeSnapshot();
    };
  }, []);

  const filteredEntries = entries.filter(entry => 
    entry.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    entry.meaning.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-gray-900 font-sans selection:bg-yellow-200">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 pt-32 pb-24">
        {/* Hero Section */}
        <div className="mb-16 text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-3 px-6 py-2 bg-[#E1F7F5] text-[#1E5F74] rounded-full text-xs font-black border-2 border-[#B4D4FF]"
          >
            <span>🎈</span>
            우리들만의 특별한 수어 시간
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl sm:text-7xl font-black tracking-tight text-[#FF6B6B] leading-none"
          >
            안녕, 친구야! 👋
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-[#888] max-w-2xl mx-auto font-bold leading-relaxed"
          >
            멋진 수어 영상을 친구들과 함께 나눠봐요. <br className="hidden sm:block" />
            손으로 말하는 따뜻한 마음을 모으는 사전이에요.
          </motion.p>
        </div>

        {/* Action Bar */}
        <div className="flex flex-col md:flex-row gap-6 mb-16">
          <div className="relative flex-1">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-[#FFD9B3] w-6 h-6" />
            <input
              type="text"
              placeholder="무슨 수어를 찾아볼까요?"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-16 pr-8 py-5 bg-white rounded-[32px] border-4 border-[#FFD9B3] focus:outline-none focus:ring-8 ring-[#FF8C94]/10 transition-all text-lg font-black text-[#4A4A4A] placeholder-[#FFD9B3]"
            />
          </div>
          <button
            onClick={() => user ? setIsModalOpen(true) : alert('로그인이 필요해요!')}
            className="px-10 py-5 bg-[#FF8C94] text-white font-black rounded-3xl text-xl shadow-[0_8px_0_0_#E0737B] transition-all hover:bg-[#FF7A83] active:translate-y-1 active:shadow-none flex items-center justify-center gap-3 group"
          >
            <Plus className="w-7 h-7 group-hover:rotate-180 transition-transform duration-500" />
            새 영상 올리기
          </button>
        </div>

        {/* Content Area */}
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Main Grid */}
          <div className="flex-1">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-32 space-y-4">
                <div className="w-16 h-16 border-8 border-[#E1F7F5] border-t-[#1E5F74] rounded-full animate-spin" />
                <p className="text-[#1E5F74] font-black text-xl">사전을 열고 있어요...</p>
              </div>
            ) : filteredEntries.length > 0 ? (
              <motion.div 
                layout
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                <AnimatePresence mode="popLayout">
                  {filteredEntries.map((entry) => (
                    <EntryCard key={entry.id} entry={entry} />
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-32 flex flex-col items-center text-center px-8 bg-white rounded-[48px] border-8 border-[#FFD9B3] border-dashed"
              >
                <div className="w-24 h-24 bg-[#FFF9F2] rounded-full flex items-center justify-center mb-8 text-5xl">
                  🎨
                </div>
                <h3 className="text-3xl font-black text-[#BDBDBD] mb-4">아직 수어가 없어요</h3>
                <p className="text-lg text-[#BDBDBD] font-bold">선생님과 친구들에게 수어를 보여줄 친구, 어디 있나요? ✨</p>
              </motion.div>
            )}
          </div>

          {/* Sidebar Info */}
          <aside className="lg:w-80 flex flex-col gap-6">
            <div className="p-8 bg-[#E1F7F5] rounded-[40px] border-4 border-white shadow-sm flex flex-col items-center text-center">
              <p className="font-black text-[#1E5F74] text-xl mb-4">오늘의 단어</p>
              <div className="w-full aspect-square bg-white rounded-3xl flex items-center justify-center text-7xl mb-6 border-2 border-[#B4D4FF] shadow-inner">
                🍎
              </div>
              <p className="text-3xl font-black text-[#1E5F74] underline decoration-[#B4D4FF] decoration-8 underline-offset-4">사과</p>
              <p className="mt-4 text-sm text-[#1E5F74] font-bold opacity-70">모두 함께 배워봐요!</p>
            </div>
            
            <div className="p-8 bg-[#FFF4BD] rounded-[40px] border-4 border-white shadow-sm">
              <h4 className="font-black text-[#7D5A50] text-lg mb-4 flex items-center gap-2">
                <span>🧸</span> 따뜻한 약속
              </h4>
              <ul className="space-y-3 text-sm font-black text-[#7D5A50]/80">
                <li className="flex gap-2">✨ 예쁜 말만 사용해요</li>
                <li className="flex gap-2">✨ 친구의 노력을 칭찬해요</li>
                <li className="flex gap-2">✨ 매일 하나씩 연습해요</li>
              </ul>
            </div>
          </aside>
        </div>
      </main>

      {/* Bottom Ribbon */}
      <div className="fixed bottom-0 left-0 right-0 h-10 bg-[#FFD9B3] z-30 flex items-center justify-center gap-10 text-[#7D5A50] font-black text-xs overflow-hidden whitespace-nowrap">
        <motion.div 
          animate={{ x: [0, -100, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex gap-20"
        >
          <span>⭐ 열매반 수어 박사를 찾아보세요!</span>
          <span>✨ 새로 올라온 영상이 {entries.length}개 있어요!</span>
          <span>🧸 모두 함께 즐겁게 배워요</span>
          <span>🌈 무지개처럼 다양한 우리들의 언어</span>
        </motion.div>
      </div>

      <UploadModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
}
