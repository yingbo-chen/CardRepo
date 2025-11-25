
import React, { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { TopBar } from './components/TopBar';
import { Home } from './pages/Home';
import { Explore } from './pages/Explore';
import { Collection } from './pages/Collection';
import { Profile } from './pages/Profile';
import { DrawAnimation } from './components/DrawAnimation';
import { GyroCard } from './components/GyroCard';
import { PackDetail } from './components/PackDetail';
import { CardPack, Card } from './types';
import { MOCK_COLLECTION } from './constants';

export default function App() {
  const [currentTab, setCurrentTab] = useState('home');
  
  // Scroll to top whenever tab changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentTab]);

  // State for the flow: Home -> Pack Detail -> Drawing -> Result
  const [selectedPack, setSelectedPack] = useState<CardPack | null>(null);
  const [drawingPack, setDrawingPack] = useState<CardPack | null>(null);
  const [viewingCard, setViewingCard] = useState<Card | null>(null);
  
  // Changed from single newCard to array newCards to support 10x draw
  const [newCards, setNewCards] = useState<Card[]>([]);

  // 1. User clicks a pack from Home list
  const handlePackClick = (pack: CardPack) => {
    setSelectedPack(pack);
  };

  // 2. User confirms purchase in Detail view
  const handleStartDraw = (pack: CardPack, quantity: number) => {
    // In a real app, check balance here
    
    // Generate 'quantity' number of random cards
    const drawnCards: Card[] = [];
    for (let i = 0; i < quantity; i++) {
        // Randomly pick from mocks for demo
        const randomCard = {
            ...MOCK_COLLECTION[Math.floor(Math.random() * MOCK_COLLECTION.length)],
            id: `new-${Date.now()}-${i}` // Ensure unique ID for lists
        };
        drawnCards.push(randomCard);
    }
    
    setNewCards(drawnCards);
    
    // Switch to drawing mode
    setDrawingPack(pack);
  };

  // 3. Animation complete
  const handleDrawComplete = () => {
    setDrawingPack(null);
    setNewCards([]);
    // Return to pack detail
  };

  const handleScan = () => {
    alert("模拟开启摄像头扫描二维码...");
  };

  return (
    <div className="min-h-screen bg-dark text-white font-sans selection:bg-secondary/30">
      
      {/* Top Bar - Only on Home and Explore */}
      {(currentTab === 'home' || currentTab === 'explore') && (
        <TopBar onScan={handleScan} />
      )}

      {/* Main Content Area */}
      <main className="max-w-md mx-auto relative min-h-screen border-x border-white/5">
        {currentTab === 'home' && <Home onPackClick={handlePackClick} />}
        {currentTab === 'explore' && <Explore onPackClick={handlePackClick} />}
        {currentTab === 'collection' && <Collection onSelectCard={setViewingCard} />}
        {currentTab === 'profile' && <Profile />}
      </main>

      <Navigation currentTab={currentTab} onTabChange={setCurrentTab} />

      {/* Overlays / Modals */}
      
      {/* 1. Pack Detail View (Full Screen) */}
      {selectedPack && !drawingPack && (
        <PackDetail 
          pack={selectedPack} 
          onClose={() => setSelectedPack(null)} 
          onDraw={handleStartDraw} 
        />
      )}

      {/* 2. Draw Animation Overlay (Highest Priority) */}
      {drawingPack && newCards.length > 0 && (
        <DrawAnimation 
          pack={drawingPack} 
          resultCards={newCards} 
          onComplete={handleDrawComplete} 
        />
      )}

      {/* 3. Gyro Card Detail View (From Collection) */}
      {viewingCard && (
        <GyroCard 
          card={viewingCard} 
          onClose={() => setViewingCard(null)} 
        />
      )}
    </div>
  );
}
