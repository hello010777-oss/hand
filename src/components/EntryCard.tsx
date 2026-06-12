import React from 'react';
import { motion } from 'motion/react';
import { Video, Trash2, Heart } from 'lucide-react';
import { SignEntry } from '../types';
import { auth, db, doc, deleteDoc } from '../lib/firebase';

interface EntryCardProps {
  entry: SignEntry;
}

export const EntryCard: React.FC<EntryCardProps> = ({ entry }) => {
  const isOwner = auth.currentUser?.uid === entry.userId;

  const handleDelete = async () => {
    if (confirm('이 수어를 사전에서 지울까요?')) {
      try {
        if (entry.id) {
          await deleteDoc(doc(db, 'signEntries', entry.id));
        }
      } catch (error) {
        console.error("Error deleting entry:", error);
      }
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-[40px] p-4 shadow-sm border-4 border-[#FF8C94] flex flex-col group transition-transform hover:scale-[1.02]"
    >
      <div className="relative aspect-square bg-[#F0F0F0] rounded-[32px] overflow-hidden">
        {entry.videoUrl && entry.videoUrl !== "placeholder_url_too_large_for_firestore" ? (
          <video 
            src={entry.videoUrl} 
            className="w-full h-full object-cover"
            controls
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-[#BDBDBD]">
            <Video className="w-12 h-12 mb-2 opacity-50" />
            <p className="text-xs px-6 text-center font-bold">
              {entry.videoUrl === "placeholder_url_too_large_for_firestore" 
                ? "용량이 커서 미리보기만 가능해요!" 
                : "영상이 없어요"}
            </p>
          </div>
        )}
        
        <div className="absolute bottom-3 left-3 bg-[#FF8C94] text-white px-4 py-1.5 rounded-full text-xs font-black shadow-sm">
          {entry.userName} 친구
        </div>

        {isOwner && (
          <button 
            onClick={handleDelete}
            className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur rounded-full text-red-400 hover:text-red-500 hover:bg-white transition-all shadow-md opacity-0 group-hover:opacity-100"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="pt-5 pb-2 text-center space-y-2">
        <h3 className="text-3xl font-black text-[#4A4A4A] tracking-tight">{entry.title}</h3>
        <p className="text-sm text-[#888] font-bold leading-relaxed px-2">
          {entry.meaning}
        </p>
        
        <div className="pt-4 flex justify-between items-center px-2">
          <span className="text-[10px] text-[#FFD9B3] font-black uppercase tracking-widest">
            {entry.createdAt ? new Date(entry.createdAt.toDate()).toLocaleDateString() : '방금 전'}
          </span>
          <button className="flex items-center gap-1.5 text-sm font-black text-[#FF8C94] hover:scale-110 transition-transform">
            <Heart className="w-4 h-4 fill-current" />
            최고!
          </button>
        </div>
      </div>
    </motion.div>
  );
};
