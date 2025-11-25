
import React from 'react';
import { Settings, CreditCard, ChevronRight, Bell, HelpCircle, LogOut, Wallet } from 'lucide-react';

export const Profile: React.FC = () => {
  return (
    <div className="pb-24 min-h-screen">
      
      {/* Header Background */}
      <div className="h-48 bg-gradient-to-b from-primary/30 to-dark relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        {/* Settings Button moved to top right */}
        <div className="absolute top-4 right-4 z-20">
            <button className="p-2 bg-black/20 backdrop-blur-md rounded-full text-white hover:bg-black/30 transition-colors">
                <Settings className="w-5 h-5" />
            </button>
        </div>
      </div>

      {/* Profile Card */}
      <div className="px-4 -mt-16 relative z-10">
        <div className="bg-card rounded-2xl p-4 border border-white/10 shadow-xl flex items-center gap-4">
          <div className="w-16 h-16 rounded-full border-2 border-secondary p-0.5 bg-dark">
            <img 
              src="https://picsum.photos/200?random=user" 
              className="w-full h-full rounded-full object-cover" 
              alt="Avatar" 
            />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-white">ACG_Master</h2>
            <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs text-gray-400">ID: 88482077</span>
                <span className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded text-gray-300">Lv.12</span>
            </div>
          </div>
        </div>
      </div>

      {/* Balance & Recharge */}
      <div className="px-4 mt-6">
        <div className="bg-gradient-to-r from-purple-900 to-primary rounded-2xl p-5 shadow-lg border border-white/10 relative overflow-hidden">
          <div className="absolute right-0 top-0 p-10 bg-white/5 rounded-full -mr-8 -mt-8"></div>
          
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div>
               <p className="text-purple-200 text-sm mb-1">当前余额 (次元币)</p>
               <h3 className="text-3xl font-bold text-white">2,450</h3>
            </div>
            <Wallet className="text-purple-200 opacity-50 w-8 h-8" />
          </div>
          
          <button className="w-full py-3 bg-white text-primary font-bold rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-transform">
             <CreditCard className="w-4 h-4" />
             立即充值
          </button>
        </div>
      </div>

      {/* Menu List */}
      <div className="px-4 mt-8 space-y-3">
        {[
          { icon: Bell, label: '消息通知', value: '3' },
          { icon: HelpCircle, label: '帮助与反馈' },
          { icon: LogOut, label: '退出登录' },
        ].map((item, idx) => (
          <button 
            key={idx}
            className="w-full bg-card/50 hover:bg-card p-4 rounded-xl flex items-center justify-between border border-white/5 transition-colors"
          >
            <div className="flex items-center gap-3">
              <item.icon className="w-5 h-5 text-gray-400" />
              <span className="text-sm font-medium text-gray-200">{item.label}</span>
            </div>
            <div className="flex items-center gap-2">
              {item.value && (
                <span className="bg-red-500 text-white text-[10px] px-1.5 rounded-full min-w-[1.2rem] text-center">{item.value}</span>
              )}
              <ChevronRight className="w-4 h-4 text-gray-600" />
            </div>
          </button>
        ))}
      </div>

    </div>
  );
};
