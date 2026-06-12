import React from 'react';
import { motion } from 'motion/react';
import { Book, LogOut, Sparkles, User } from 'lucide-react';
import { auth, signOut, googleProvider, signInWithPopup } from '../lib/firebase';

export const Navbar: React.FC = () => {
  const user = auth.currentUser;

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const handleLogout = () => signOut(auth);

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-white border-b-4 border-[#FFD9B3]">
      <div className="max-w-7xl mx-auto px-4 h-20 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-[#FF8C94] rounded-2xl flex items-center justify-center text-white text-2xl shadow-sm transform rotate-3 transition-transform hover:rotate-0">
            ☀️
          </div>
          <div>
            <h1 className="text-3xl font-black text-[#FF6B6B] tracking-tight leading-none">열매반 수어 사전</h1>
            <p className="text-[10px] font-black text-[#FFD9B3] uppercase tracking-[0.2em] mt-1 ml-0.5">Yeolmae Sign Language</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex gap-2">
            <div className="px-4 py-2 bg-[#E1F7F5] rounded-full text-[#1E5F74] text-xs font-black border-2 border-[#B4D4FF]">비디오 모음</div>
            <div className="px-4 py-2 bg-[#FFF4BD] rounded-full text-[#7D5A50] text-xs font-black border-2 border-[#F6D860]">참여왕 친구들</div>
          </div>
          {user ? (
            <div className="flex items-center gap-3">
              <button 
                onClick={handleLogout}
                className="p-2 hover:bg-[#FFF9F2] rounded-xl transition-all text-[#FFD9B3] hover:text-[#FF8C94]"
              >
                <LogOut className="w-5 h-5" />
              </button>
              <div className="w-12 h-12 rounded-full border-4 border-white shadow-md overflow-hidden bg-[#D0BFFF]">
                {user.photoURL ? (
                  <img src={user.photoURL} alt={user.displayName || ''} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white text-lg font-bold">
                    {user.displayName?.[0] || '?' }
                  </div>
                )}
              </div>
            </div>
          ) : (
            <button
              onClick={handleLogin}
              className="px-6 py-2.5 bg-[#FF8C94] hover:bg-[#FF7A83] text-white font-black rounded-2xl transition-all shadow-[0_4px_0_0_#E0737B] active:translate-y-1 active:shadow-none flex items-center gap-2"
            >
              시작하기
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};
