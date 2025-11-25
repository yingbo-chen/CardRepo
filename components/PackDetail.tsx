
import React from 'react';
import { CardPack } from '../types';
import { ChevronLeft, Share2, Info, Star, CheckCircle2 } from 'lucide-react';

interface PackDetailProps {
  pack: CardPack;
  onClose: () => void;
  onDraw: (pack: CardPack, quantity: number) => void;
}

export const PackDetail: React.FC<PackDetailProps> = ({ pack, onClose, onDraw }) => {
  return (
    <div className="fixed inset-0 z-50 bg-dark flex flex-col animate-[slideUp_0.3s_ease-out]">
      {/* Top Navigation */}
      <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-10 bg-gradient-to-b from-black/60 to-transparent">
        <button 
          onClick={onClose}
          className="p-2 bg-black/20 backdrop-blur-md rounded-full text-white hover:bg-black/40 transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <button className="p-2 bg-black/20 backdrop-blur-md rounded-full text-white hover:bg-black/40 transition-colors">
          <Share2 size={20} />
        </button>
      </div>

      {/* Main Scrollable Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-32">
        {/* Cover Image */}
        <div className="relative w-full aspect-[9/12]">
          <img src={pack.coverUrl} alt={pack.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent" />
          
          <div className="absolute bottom-0 p-5 w-full">
            <div className="flex flex-wrap gap-2 mb-2">
                {pack.tags.map(tag => (
                    <span key={tag} className="px-2 py-1 bg-white/10 backdrop-blur-md rounded text-[10px] text-gray-200 border border-white/5">
                        #{tag}
                    </span>
                ))}
            </div>
            <h1 className="text-3xl font-bold text-white mb-2 shadow-black drop-shadow-lg">{pack.title}</h1>
            <p className="text-gray-300 text-sm">{pack.category}</p>
          </div>
        </div>

        {/* Creator Info Section - NEW */}
        <div className="px-5 mt-2 mb-6">
           <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
              <div className="relative">
                <img src={pack.creator.avatarUrl} alt={pack.creator.name} className="w-12 h-12 rounded-full border border-white/20" />
                <div className="absolute -bottom-1 -right-1 bg-secondary text-white rounded-full p-0.5 border border-dark">
                   <CheckCircle2 size={12} />
                </div>
              </div>
              <div className="flex-1">
                 <p className="text-[10px] text-gray-400 uppercase tracking-wider">Creator</p>
                 <h3 className="font-bold text-white text-sm">{pack.creator.name}</h3>
              </div>
              <button className="px-4 py-1.5 bg-white text-dark text-xs font-bold rounded-full">
                 关注
              </button>
           </div>
        </div>

        {/* Details Section */}
        <div className="px-5 space-y-6">
           {/* Price & Stats */}
           <div className="flex items-center justify-between bg-card/50 p-4 rounded-xl border border-white/5">
              <div>
                  <p className="text-xs text-gray-400 mb-1">单抽价格</p>
                  <p className="text-2xl font-bold text-secondary">¥{pack.price}</p>
              </div>
              <div className="h-8 w-[1px] bg-white/10" />
              <div>
                  <p className="text-xs text-gray-400 mb-1">包含卡数</p>
                  <p className="text-xl font-bold text-white">1 张</p>
              </div>
              <div className="h-8 w-[1px] bg-white/10" />
              <div>
                  <p className="text-xs text-gray-400 mb-1">SSR 概率</p>
                  <p className="text-xl font-bold text-yellow-400">5%</p>
              </div>
           </div>

           {/* Description */}
           <div>
              <h3 className="font-bold text-white mb-2 flex items-center gap-2">
                 <Info size={16} className="text-primary" />
                 卡包介绍
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                  {pack.description || "暂无描述。"}
              </p>
           </div>

           {/* Drop Rates Preview */}
           <div className="pb-10">
              <h3 className="font-bold text-white mb-3 flex items-center gap-2">
                 <Star size={16} className="text-yellow-500" />
                 稀有度分布
              </h3>
              <div className="space-y-2">
                  <div className="flex items-center text-xs">
                      <span className="w-8 text-yellow-400 font-bold">UR</span>
                      <div className="flex-1 h-2 bg-white/5 rounded-full mx-2 overflow-hidden">
                          <div className="h-full bg-yellow-400 w-[1%]"></div>
                      </div>
                      <span className="text-gray-400">1%</span>
                  </div>
                  <div className="flex items-center text-xs">
                      <span className="w-8 text-pink-400 font-bold">SSR</span>
                      <div className="flex-1 h-2 bg-white/5 rounded-full mx-2 overflow-hidden">
                          <div className="h-full bg-pink-400 w-[5%]"></div>
                      </div>
                      <span className="text-gray-400">5%</span>
                  </div>
                  <div className="flex items-center text-xs">
                      <span className="w-8 text-blue-400 font-bold">SR</span>
                      <div className="flex-1 h-2 bg-white/5 rounded-full mx-2 overflow-hidden">
                          <div className="h-full bg-blue-400 w-[20%]"></div>
                      </div>
                      <span className="text-gray-400">20%</span>
                  </div>
                  <div className="flex items-center text-xs">
                      <span className="w-8 text-gray-400 font-bold">R</span>
                      <div className="flex-1 h-2 bg-white/5 rounded-full mx-2 overflow-hidden">
                          <div className="h-full bg-gray-400 w-[74%]"></div>
                      </div>
                      <span className="text-gray-400">74%</span>
                  </div>
              </div>
           </div>
        </div>
      </div>

      {/* Bottom Action Bar - Updated for 1x and 10x */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-dark/95 border-t border-white/10 pb-safe z-20">
          <div className="flex gap-3">
            <button 
                onClick={() => onDraw(pack, 1)}
                className="flex-1 py-3 bg-white/10 border border-white/10 hover:bg-white/20 text-white font-bold rounded-xl active:scale-95 transition-transform flex flex-col items-center justify-center"
            >
                <span className="text-sm">抽一包</span>
                <span className="text-xs text-secondary">¥{pack.price}</span>
            </button>
            <button 
                onClick={() => onDraw(pack, 10)}
                className="flex-[2] py-3 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-xl shadow-[0_0_20px_rgba(139,92,246,0.3)] active:scale-95 transition-transform flex flex-col items-center justify-center relative overflow-hidden"
            >
                <span className="text-sm">十连抽</span>
                <span className="text-xs opacity-90">¥{(pack.price * 10).toFixed(2)}</span>
                <div className="absolute top-0 right-0 bg-yellow-400 text-black text-[8px] px-1.5 py-0.5 rounded-bl font-bold">
                    保底SR
                </div>
            </button>
          </div>
      </div>
    </div>
  );
};
