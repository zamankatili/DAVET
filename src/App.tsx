import { motion, AnimatePresence } from 'motion/react';
import { Calendar, MapPin, Clock, Phone, Music2, Volume2, VolumeX } from 'lucide-react';
import { useMemo, useState, useEffect, useRef } from 'react';

const StarryBackground = () => {
  // Generate random stars only once
  const stars = useMemo(() => {
    return Array.from({ length: 200 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 3 + 1.5, // 1.5px to 4.5px for clear visibility
      delay: Math.random() * 5,
      duration: Math.random() * 3 + 2,
      opacity: Math.random() * 0.5 + 0.5, // 0.5 to 1.0 (much brighter)
    }));
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 bg-[#020204]">
      {/* Deep night sky gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-zinc-800/10 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] bg-slate-900/20 rounded-full blur-[120px]"></div>
      
      {/* Twinkling Stars */}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute bg-white rounded-full"
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
          }}
          animate={{ opacity: [star.opacity * 0.2, star.opacity, star.opacity * 0.2] }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    // Target date: 16 May 2026, 19:00
    const targetDate = new Date('2026-05-16T19:00:00').getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    };

    updateTimer(); // Initial call
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex justify-center items-center gap-1 md:gap-4 my-10">
      {[
        { label: 'GÜN', value: timeLeft.days },
        { label: 'SAAT', value: timeLeft.hours },
        { label: 'DAKİKA', value: timeLeft.minutes },
        { label: 'SANİYE', value: timeLeft.seconds },
      ].map((item, index, array) => (
        <div key={index} className="flex items-center">
          <div className="flex flex-col items-center w-16 md:w-20">
            <span className="font-cinzel text-3xl md:text-4xl text-zinc-200 font-light tracking-wider">
              {String(item.value).padStart(2, '0')}
            </span>
            <span className="text-[9px] md:text-[10px] text-zinc-500 tracking-[0.2em] mt-2">
              {item.label}
            </span>
          </div>
          {index < array.length - 1 && (
            <span className="text-zinc-700 font-cinzel text-xl md:text-2xl mb-5">:</span>
          )}
        </div>
      ))}
    </div>
  );
};

export default function App() {
  const [isEntered, setIsEntered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleEnter = () => {
    setIsEntered(true);
    if (audioRef.current) {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
        setAudioError(null);
      }).catch(e => {
        console.error("Audio play failed:", e);
        setAudioError(e.message || "Müzik başlatılamadı.");
      });
    }
  };

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play().then(() => {
          setIsPlaying(true);
          setAudioError(null);
        }).catch(e => {
          console.error("Audio play failed:", e);
          setAudioError(e.message || "Müzik başlatılamadı.");
        });
      }
    }
  };

  return (
    <>
      {/* Audio Element */}
      <audio 
        ref={audioRef} 
        src="/music.mp3" 
        loop 
        preload="auto"
        onError={(e) => {
          const error = e.currentTarget.error;
          console.error("Audio loading error:", error);
          if (error?.code === 4) {
            setAudioError("Müzik dosyası desteklenmiyor veya bozuk. Lütfen farklı bir MP3 dosyası yükleyin.");
          } else {
            setAudioError(`Ses yükleme hatası (Kod: ${error?.code})`);
          }
        }}
      />

      <AnimatePresence>
        {!isEntered && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#020204] text-zinc-100"
          >
            <StarryBackground />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="z-10 flex flex-col items-center space-y-8"
            >
              <div className="font-cinzel text-2xl md:text-4xl tracking-[0.2em] text-zinc-300">
                BERNA & MELİH
              </div>
              <button
                onClick={handleEnter}
                className="px-8 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-full font-cinzel tracking-widest text-sm transition-all duration-300 backdrop-blur-sm flex items-center gap-3 cursor-pointer"
              >
                <Music2 className="w-4 h-4" />
                Davetiyeyi Aç
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="min-h-screen text-zinc-100 flex flex-col items-center justify-center p-4 md:p-8 font-montserrat overflow-hidden relative selection:bg-zinc-800">
        <StarryBackground />
        
        {/* Floating Music Control */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: isEntered ? 1 : 0 }}
          transition={{ delay: 1 }}
          onClick={togglePlay}
          className="fixed top-4 right-4 md:top-8 md:right-8 z-50 w-10 h-10 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full flex items-center justify-center backdrop-blur-md transition-all cursor-pointer"
        >
          {isPlaying ? <Volume2 className="w-4 h-4 text-zinc-200" /> : <VolumeX className="w-4 h-4 text-zinc-400" />}
        </motion.button>

        {/* Audio Error Notification */}
        <AnimatePresence>
          {audioError && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-20 right-4 md:right-8 z-50 max-w-xs bg-red-500/80 text-white text-xs p-3 rounded-lg backdrop-blur-md border border-red-400/50"
            >
              {audioError}
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="max-w-2xl w-[calc(100%-1rem)] md:w-full text-center z-10 space-y-10 p-6 md:p-14 border border-white/10 bg-black/30 backdrop-blur-[2px] rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] relative my-4"
      >
        {/* Decorative Corner Borders */}
        <div className="absolute top-4 left-4 w-12 h-12 md:w-16 md:h-16 border-t border-l border-white/20 rounded-tl-xl"></div>
        <div className="absolute top-4 right-4 w-12 h-12 md:w-16 md:h-16 border-t border-r border-white/20 rounded-tr-xl"></div>
        <div className="absolute bottom-4 left-4 w-12 h-12 md:w-16 md:h-16 border-b border-l border-white/20 rounded-bl-xl"></div>
        <div className="absolute bottom-4 right-4 w-12 h-12 md:w-16 md:h-16 border-b border-r border-white/20 rounded-br-xl"></div>

        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4, duration: 1.2 }}
          className="space-y-6"
        >
          <div className="flex justify-center items-center gap-4 text-zinc-500 mb-8">
            <span className="h-[1px] w-12 bg-zinc-700"></span>
            <span className="font-cinzel tracking-[0.2em] text-xs uppercase">Mutlu Sonsuz</span>
            <span className="h-[1px] w-12 bg-zinc-700"></span>
          </div>

          <div className="relative inline-flex flex-col items-start font-cinzel text-5xl md:text-7xl text-zinc-100 tracking-[0.2em] mx-auto py-6 md:py-10 gap-3 md:gap-5">
            {/* Giant Ampersand in the background */}
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-zinc-500/30 font-script text-[180px] md:text-[280px] z-0 pointer-events-none select-none">
              &
            </span>
            
            {/* Names in the foreground */}
            <span className="relative z-10 drop-shadow-md">BERNA</span>
            <span className="relative z-10 ml-[1.2em] drop-shadow-md">MELİH</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="space-y-10 text-zinc-300 font-light text-sm md:text-base leading-relaxed"
        >
          <p className="max-w-md mx-auto text-lg md:text-xl font-cinzel leading-loose">
            Sevgiyle dolu bu günümüzde sizleri de aramızda görmekten onur duyarız.
          </p>

          <div className="flex justify-between items-center max-w-md mx-auto text-sm md:text-base pt-4">
            <div className="text-center">
              <p className="font-medium text-zinc-200">İlknur & Hasan</p>
              <p className="text-zinc-500 tracking-widest text-xs mt-1">PEHLİVAN</p>
            </div>
            <div className="w-px h-12 bg-zinc-800"></div>
            <div className="text-center">
              <p className="font-medium text-zinc-200">Fatma & İbrahim</p>
              <p className="text-zinc-500 tracking-widest text-xs mt-1">TÜSÜZ</p>
            </div>
          </div>

          <Countdown />

          <div className="py-10 border-y border-white/10 my-10 relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black/60 backdrop-blur-[2px] border border-white/10 rounded-full px-6 py-1.5">
              <span className="font-cinzel tracking-[0.3em] text-xs text-zinc-300 uppercase">Düğün - Kına</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col items-center space-y-3">
                <Calendar className="w-6 h-6 text-zinc-400 stroke-[1.5]" />
                <div className="text-center">
                  <p className="font-cinzel text-xl text-zinc-100">16 Mayıs 2026</p>
                  <p className="font-script text-3xl text-zinc-400 mt-1">Cumartesi</p>
                </div>
              </div>
              
              <div className="flex flex-col items-center space-y-3">
                <Clock className="w-6 h-6 text-zinc-400 stroke-[1.5]" />
                <div className="text-center">
                  <p className="font-cinzel text-xl text-zinc-100">Saat: 19.00</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col items-center space-y-3">
              <MapPin className="w-6 h-6 text-zinc-400 stroke-[1.5]" />
              <div className="text-center space-y-1">
                <p className="font-cinzel text-lg text-zinc-100">Başka Düğün Salonları</p>
                <p className="text-zinc-400">Bozüyük / Bilecik</p>
                <p className="text-xs text-zinc-500 max-w-xs mx-auto mt-2">
                  Çarşı Mah. Çevre Yolu Cad. 250 Sk. No: 38<br/>
                  (Yeni Sarar Avm Yol Boyu Lezzetler Altı)
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6 text-xs md:text-sm text-zinc-300 text-left bg-white/5 p-6 rounded-xl border border-white/10">
            <div className="flex items-start gap-3">
              <div className="mt-1 min-w-[4px] h-4 bg-zinc-600"></div>
              <p>
                <strong className="text-zinc-200 font-medium">Gelin Alma:</strong> 16 Mayıs Cumartesi Saat: 14.00'da Erkek Evinden Hareket Edilecektir.
              </p>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="mt-1 min-w-[4px] h-4 bg-zinc-600"></div>
              <div className="space-y-1">
                <p><strong className="text-zinc-200 font-medium">Kız Evi:</strong> Yediler Mah. 705 Sk. No: 16 Kat: 2</p>
                <p className="flex items-center gap-2 text-zinc-500"><Phone className="w-3 h-3" /> İrt: 0536 689 0036</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-1 min-w-[4px] h-4 bg-zinc-600"></div>
              <div className="space-y-1">
                <p><strong className="text-zinc-200 font-medium">Erkek Evi:</strong> Yediler Mah. Çortuk Cad. 590 Sk. No: 1 Kat: 2</p>
                <p className="flex items-center gap-2 text-zinc-500"><Phone className="w-3 h-3" /> İrt: 0546 684 2696</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="pt-4 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="https://maps.google.com/?q=Başka+Düğün+Salonları+Bozüyük+Bilecik"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-full font-cinzel tracking-widest text-xs md:text-sm transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-sm"
          >
            <MapPin className="w-4 h-4" />
            Yol Tarifi Al
          </a>
        </motion.div>
      </motion.div>
    </div>
    </>
  );
}
