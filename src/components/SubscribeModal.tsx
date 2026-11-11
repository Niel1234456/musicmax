import React, { useState, useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';
import confirmationBg from '../assets/images/public/confirmation.jpg';

// Eagerly preload into the browser cache as soon as the module loads
if (typeof window !== 'undefined') {
  const preloadImg = new Image();
  preloadImg.src = confirmationBg;
}

interface SubscribeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubscribed?: () => void;
}

export const SubscribeModal: React.FC<SubscribeModalProps> = ({ isOpen, onClose, onSubscribed }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Also ensure high-priority preloading link in document head
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = confirmationBg;
    document.head.appendChild(link);

    return () => {
      if (document.head.contains(link)) {
        document.head.removeChild(link);
      }
    };
  }, []);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitted(true);
    if (onSubscribed) {
      onSubscribed();
    }
  };

  const handleClose = () => {
    setIsSubmitted(false);
    setName('');
    setEmail('');
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      {!isSubmitted ? (
        /* Form Card */
        <div className="bg-white rounded-[28px] max-w-[420px] w-full p-8 sm:p-10 relative shadow-2xl text-slate-900 border border-slate-100">
          {/* Close Button */}
          <button
            onClick={handleClose}
            type="button"
            className="absolute top-6 right-6 text-slate-400 hover:text-slate-800 transition-colors p-1.5 rounded-full hover:bg-slate-100 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5 stroke-[2.5]" />
          </button>

          {/* Title */}
          <h2 className="text-2xl sm:text-[26px] font-extrabold text-black text-center tracking-tight mb-2 font-display">
            Be the First to Know
          </h2>

          {/* Subtitle */}
          <p className="text-center text-slate-600 text-sm leading-relaxed mb-7 max-w-[280px] mx-auto">
            Join our mailing list and receive launch updates, announcements, and exclusive news.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
            <div>
              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-5 py-3.5 bg-[#f4f4f5] border-0 rounded-2xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all"
              />
            </div>

            <div>
              <input
                type="email"
                required
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-5 py-3.5 bg-[#f4f4f5] border-0 rounded-2xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3.5 px-6 bg-[#ff5500] hover:bg-[#e04b00] active:scale-[0.99] text-white font-bold text-sm rounded-2xl transition-all shadow-md shadow-orange-500/20 flex items-center justify-center gap-2 group cursor-pointer"
            >
              <span>Submit</span>
              <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-1 transition-transform shrink-0" />
            </button>
          </form>
        </div>
      ) : (
        /* Custom Confirmation Pop-up Modal Card */
        <div 
          className="rounded-[32px] max-w-[420px] w-full p-8 sm:p-10 relative shadow-2xl text-slate-950 border border-white/20 text-center flex flex-col items-center justify-between min-h-[380px] overflow-hidden animate-scaleIn bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${confirmationBg})` }}
        >
          {/* Top Right Close Button */}
          <button
            onClick={handleClose}
            type="button"
            className="absolute top-6 right-6 text-slate-950/80 hover:text-black transition-colors p-2 rounded-full hover:bg-black/10 cursor-pointer z-10"
            aria-label="Close modal"
          >
            <X className="w-6 h-6 stroke-[2.5]" />
          </button>

          {/* Title and Message */}
          <div className="pt-2 flex flex-col items-center gap-3 my-auto">
            <h2 className="text-3xl sm:text-[34px] font-black text-slate-950 tracking-tight font-display text-center">
              You're In!
            </h2>

            <p className="text-slate-900 text-sm sm:text-[15px] leading-relaxed font-medium max-w-[310px] mx-auto">
              Thanks for subscribing{name ? `, ${name}` : ''}! We'll keep you updated with launch announcements, exclusive news, and exciting updates from <span className="font-bold text-slate-950">Music Max</span>.
            </p>
          </div>

          {/* Bottom Action Button */}
          <button
            onClick={handleClose}
            className="w-full py-3.5 px-6 bg-slate-950 hover:bg-slate-900 active:scale-[0.99] text-white font-bold text-sm rounded-2xl transition-all shadow-xl flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Got it, thanks!</span>
          </button>
        </div>
      )}
    </div>
  );
};
