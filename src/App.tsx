/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, CheckCircle2, Info, AlertTriangle, X, PhoneCall, Calculator } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeScreen from './components/HomeScreen';
import ProductsScreen from './components/ProductsScreen';
import FactoryScreen from './components/FactoryScreen';
import TechCertScreen from './components/TechCertScreen';
import QuoteScreen from './components/QuoteScreen';
import InquiryModal from './components/InquiryModal';
import { Product, Inquiry } from './types';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

export default function App() {
  const [activeScreen, setActiveScreen] = useState<string>('home');
  const [selectedProductSpec, setSelectedProductSpec] = useState<Product | null>(null);
  const [inquiryProduct, setInquiryProduct] = useState<Product | null>(null);
  const [isInquiryOpen, setIsInquiryOpen] = useState<boolean>(false);
  const [allInquiries, setAllInquiries] = useState<Inquiry[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const triggerToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    return (saved === 'light' || saved === 'dark') ? saved : 'dark';
  });

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    } else {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
      localStorage.setItem('theme', 'dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
    triggerToast(`Theme switched to ${theme === 'dark' ? 'light' : 'dark'} mode`, 'info');
  };

  // Smooth scroll back to top on screen transitions
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeScreen]);

  const handleOpenInquiry = (product: Product) => {
    setInquiryProduct(product);
    setIsInquiryOpen(true);
  };

  const handleOpenGeneralInquiry = () => {
    setInquiryProduct(null);
    setIsInquiryOpen(true);
  };

  const handleSelectProductSpec = (product: Product) => {
    setSelectedProductSpec(product);
    setActiveScreen('products');
  };

  const handleSubmitInquiry = (inquiryData: {
    senderName: string;
    senderCompany: string;
    senderEmail: string;
    senderPhone: string;
    projectDetail: string;
    priority: 'High' | 'Standard';
  }) => {
    const newInquiry: Inquiry = {
      id: `ASHN-INQ-${Math.floor(100000 + Math.random() * 900000)}`,
      productId: inquiryProduct?.id,
      productName: inquiryProduct ? inquiryProduct.name : 'General Corporate Inquiry',
      senderName: inquiryData.senderName,
      senderCompany: inquiryData.senderCompany,
      senderEmail: inquiryData.senderEmail,
      senderPhone: inquiryData.senderPhone,
      projectDetail: inquiryData.projectDetail,
      priority: inquiryData.priority,
      timestamp: new Date().toLocaleTimeString()
    };
    
    // Save to active local state
    setAllInquiries(prev => [newInquiry, ...prev]);
    triggerToast(`Inquiry ${newInquiry.id} submitted securely into the B2B portal.`, 'success');
  };

  return (
    <div className="min-h-screen bg-background text-on-surface selection:bg-primary-container selection:text-white flex flex-col justify-between overflow-x-hidden pt-12 relative">
      
      {/* 1. Header Navigation Control */}
      <Header 
        activeScreen={activeScreen} 
        setActiveScreen={setActiveScreen} 
        openQuoteBuilder={() => setActiveScreen('quote')}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      {/* 2. Primary Layout Render Window with Transitions */}
      <main className="flex-grow transition-all duration-300 relative">
        <AnimatePresence mode="wait">
          {activeScreen === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <HomeScreen 
                onNavigate={setActiveScreen}
                onOpenQuote={() => setActiveScreen('quote')}
                onSelectProduct={handleSelectProductSpec}
              />
            </motion.div>
          )}

          {activeScreen === 'products' && (
            <motion.div
              key="products"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <ProductsScreen 
                onOpenInquiry={handleOpenInquiry}
                selectedProduct={selectedProductSpec}
                setSelectedProduct={setSelectedProductSpec}
                onOpenQuote={() => setActiveScreen('quote')}
              />
            </motion.div>
          )}

          {activeScreen === 'factory' && (
            <motion.div
              key="factory"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <FactoryScreen />
            </motion.div>
          )}

          {activeScreen === 'certifications' && (
            <motion.div
              key="certifications"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <TechCertScreen />
            </motion.div>
          )}

          {activeScreen === 'quote' && (
            <motion.div
              key="quote"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <QuoteScreen />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* 3. Global Footer block */}
      <Footer 
        setActiveScreen={setActiveScreen} 
        openQuoteBuilder={() => setActiveScreen('quote')}
        triggerToast={triggerToast}
      />

      {/* 3.5 Sticky Mobile-First Thumb Action Bar for Ultimate B2B Routing */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-black/95 border-t border-[#2e2e2e] py-3 px-4 grid grid-cols-2 gap-3 backdrop-blur-md shadow-2xl">
        <button
          onClick={() => setActiveScreen('quote')}
          className="bg-primary-container text-white py-3 text-center font-mono text-[10px] uppercase font-black tracking-widest flex items-center justify-center gap-1.5"
          style={{ borderRadius: '0px' }}
        >
          <Calculator className="w-3.5 h-3.5" />
          <span>SIZING QUOTE</span>
        </button>
        <a
          href="https://wa.me/1234567890"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-emerald-500 hover:bg-emerald-600 text-white py-3 text-center font-mono text-[10px] uppercase font-black tracking-widest flex items-center justify-center gap-1.5"
          style={{ borderRadius: '0px' }}
        >
          <PhoneCall className="w-3.5 h-3.5" />
          <span>HOTLINE B2B</span>
        </a>
      </div>

      {/* 4. Overlay Modal Dialog for Technical B2B Inquiries */}
      {isInquiryOpen && (
        <InquiryModal 
          product={inquiryProduct}
          onClose={() => setIsInquiryOpen(false)}
          onSubmitInquiry={handleSubmitInquiry}
        />
      )}

      {/* 5. Custom Geometric Toast Stack Overlay */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
        <AnimatePresence>
          {toasts.map(t => (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, x: 50, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 30, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className={`pointer-events-auto p-4 border flex items-start gap-4 shadow-xl backdrop-blur-md relative overflow-hidden ${
                theme === 'light'
                  ? 'bg-white border-black text-black shadow-black/10'
                  : 'bg-[#141414] border-[#2e2e2e] text-white shadow-black/80'
              }`}
              style={{ borderRadius: '0px' }}
            >
              {/* Left Colored Accent Bar */}
              <div className={`absolute top-0 left-0 bottom-0 w-1 ${
                t.type === 'success' ? 'bg-emerald-500' :
                t.type === 'error' ? 'bg-red-500' : 'bg-primary-container'
              }`} />

              <div className="flex-shrink-0 mt-0.5">
                {t.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                {t.type === 'error' && <AlertTriangle className="w-4 h-4 text-red-500" />}
                {t.type === 'info' && <Info className="w-4 h-4 text-primary-container" />}
              </div>

              <div className="flex-grow space-y-0.5">
                <div className="font-mono text-[9px] uppercase tracking-widest text-[#888] font-black">
                  {t.type === 'success' ? 'TRANSMISSION PASS' : 'SYSTEM PROTOCOL'}
                </div>
                <div className="font-sans text-xs leading-relaxed font-semibold">
                  {t.message}
                </div>
              </div>

              <button
                onClick={() => removeToast(t.id)}
                className="flex-shrink-0 text-[#666] hover:text-primary-container transition-colors p-0.5"
                style={{ cursor: 'pointer' }}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

    </div>
  );
}
