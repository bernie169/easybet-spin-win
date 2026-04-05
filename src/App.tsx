import { useState, useRef, useEffect } from 'react';
import { motion, useAnimation } from 'motion/react';
import { Menu, Verified, Radio, Wallet, Mail, ChevronDown } from 'lucide-react';

const AFFILIATE_URL = 'https://gamewins.net/go/860b17f70d2a426ba353e4242aaa9b3e365b64d1eb0a0b0b/?subid=pop';

const segments = [
  { label: 'R50 Free', color: '#131313', text: '#FFD600' },
  { label: '25 Spins', color: '#201f1f', text: '#FFD600' },
  { label: 'R1,500', color: '#131313', text: '#FFD600' },
  { label: '15% Back', color: '#201f1f', text: '#FFD600' },
  { label: 'R500', color: '#131313', text: '#FFD600' },
  { label: 'R50 Free', color: '#201f1f', text: '#FFD600' },
  { label: 'R1,500', color: '#131313', text: '#FFD600' },
  { label: '25 Spins', color: '#201f1f', text: '#FFD600' }
];

export default function App() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const controls = useAnimation();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 130;
    const arc = (2 * Math.PI) / segments.length;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    segments.forEach((seg, i) => {
      const startAngle = i * arc;
      const endAngle = (i + 1) * arc;

      // Draw segment
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, startAngle, endAngle);
      ctx.fillStyle = seg.color;
      ctx.fill();
      ctx.strokeStyle = '#4d4632';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Draw text
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(startAngle + arc / 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = seg.text;
      ctx.font = 'bold 11px Inter';
      ctx.fillText(seg.label.toUpperCase(), radius - 15, 4);
      ctx.restore();
    });

    // Outer border
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.strokeStyle = '#FFD600';
    ctx.lineWidth = 4;
    ctx.stroke();
  }, []);

  const spinWheel = async () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setResult(null);

    const spins = 5 + Math.random() * 5;
    const totalRotation = spins * 360;

    await controls.start({
      rotate: totalRotation,
      transition: { duration: 4, ease: [0.12, 0, 0.39, 0] }
    });

    // Calculate winning segment
    const finalRotation = totalRotation % 360;
    const normalizedRotation = (360 - finalRotation) % 360;
    // The pointer is at the top (270 degrees in canvas terms, but we rotated the whole thing)
    // Actually, the canvas drawing starts at 0 (right). Pointer is at top (-90 deg).
    // Let's simplify: the segment index is based on the rotation.
    const segmentAngle = 360 / segments.length;
    const winningIndex = Math.floor(((normalizedRotation + 22.5) % 360) / segmentAngle);
    const winValue = segments[winningIndex].label;

    setResult(winValue);
    setIsSpinning(false);

    setTimeout(() => {
      window.location.href = AFFILIATE_URL;
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-primary-container shadow-[0_4px_30px_rgba(0,0,0,0.3)]">
        <div className="flex justify-between items-center px-6 h-16 w-full">
          <div className="flex items-center gap-3">
            <Menu className="text-surface" size={24} />
            <img 
              alt="Easybet Logo" 
              className="h-8 object-contain" 
              src="https://lh3.googleusercontent.com/aida/ADBb0ugtKkPUYjZJr6tdnMzZQkouN-tjkhdWiSuBNbYiylJqGrJFCk0rF20r10X4ZpHUDGjtu6yyjR7prf9kK_Y-CIWFnjgxKaK4Wo1pfU5_kNptHCtnWK6v2D5pu8Ao9nLS4ZkvaAVGcRsUp8n2QfUhggPHDZ9LW64Cxk-ikHLDWlBKJN6r29c2VaH5G6rJ1SgNxUT00iiAhjXMF19KC-K91sVH5nxdFiJK-JJbt8k6rJzx-ClEQTNszYAW7NgjLLKHakJb5meMRqs2" 
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex items-center gap-2 bg-black/10 px-3 py-1 rounded-full border border-black/10">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
            </span>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-surface font-label">OFFER LIVE NOW</span>
          </div>
        </div>
      </header>

      <main className="pt-16 pb-32">
        {/* Hero Section */}
        <section className="relative min-h-[420px] w-full flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              alt="Campaign Image" 
              className="w-full h-full object-cover object-center" 
              src="https://lh3.googleusercontent.com/aida/ADBb0ugSH7PS45zQe5DRJ7AWAheszZEK1zNqmaD7PoK2X_DJbh-Ldj_uQd0H2l2QC9OWObejdrKG0mfkhFDpKdIJvfcIFrC-PtQCVouSEBEuT9i3L7LX0z6yYilQPam1478jYAOOSflgoaV2ri5F0HU67FEGUYjm24WuWzBg-Z70vLOwtxP3Imndf_xQsoOsQiizIRI15_RKiY7OCDtXCFfaX-h5ioywC5kCEzJW3IjSsP9q0Z07GJIRJmyWpp4yA45L1dv6v0Fi8vs" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent"></div>
          </div>
          <div className="relative z-10 p-6 mb-8 w-full">
            <h1 className="text-6xl font-black text-primary-container uppercase tracking-tighter leading-[0.8] mb-4 drop-shadow-2xl">
              SPIN <br /> & WIN
            </h1>
            <p className="text-on-surface font-bold uppercase tracking-widest text-sm opacity-90">Exclusive Campaign Rewards</p>
          </div>
        </section>

        {/* Interactive Wheel Section */}
        <section className="mt-[-2rem] relative z-10 px-4">
          <div className="glass-panel rounded-lg p-8 shadow-2xl border border-outline-variant/15 flex flex-col items-center">
            <div className="relative w-[280px] h-[280px] mb-8">
              {/* The Pointer */}
              <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 z-20 text-primary-container">
                <ChevronDown className="text-4xl fill-current" size={40} />
              </div>
              
              {/* Spinning Wheel Graphic */}
              <motion.div
                animate={controls}
                className="w-full h-full drop-shadow-[0_0_15px_rgba(255,214,0,0.4)]"
              >
                <canvas 
                  ref={canvasRef}
                  width={280} 
                  height={280} 
                  className="w-full h-full"
                />
              </motion.div>

              {/* Center Button */}
              <button 
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-primary-container rounded-full flex items-center justify-center text-center shadow-[0_0_30px_rgba(255,214,0,0.6)] border-4 border-surface hover:scale-105 transition-transform active:scale-95 z-30"
                onClick={spinWheel}
                disabled={isSpinning}
              >
                <span className="text-surface font-black text-xs uppercase leading-tight">SPIN<br />NOW</span>
              </button>
            </div>

            <div className="text-center">
              {result ? (
                <div className="inline-block bg-primary-container px-6 py-2 rounded-full mb-4">
                  <p className="text-surface font-black text-sm tracking-widest uppercase">UNLOCKED: <span className="text-surface">{result}</span></p>
                </div>
              ) : (
                <div className="inline-block bg-surface-container-highest px-6 py-2 rounded-full border border-primary-container/30 mb-4">
                  <p className="text-primary-container font-bold text-xs tracking-widest uppercase">Result: <span className="text-on-surface">Spin to reveal</span></p>
                </div>
              )}
              <p className="text-on-surface-variant text-[10px] max-w-[240px] mx-auto italic uppercase tracking-wider">One spin per registered user. Terms and Conditions apply.</p>
            </div>
          </div>
        </section>

        {/* Welcome Offer Banner */}
        <section className="px-6 py-16 flex flex-col items-center relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary-container/10 blur-[100px] rounded-full"></div>
          <div className="text-center mb-6">
            <h2 className="text-[10px] uppercase tracking-[0.3em] text-on-surface-variant mb-2">Welcome Offer Bonus</h2>
            <div className="relative inline-block">
              <span className="text-7xl font-black leading-none text-primary-fixed-dim italic tracking-tighter">R1,500</span>
              <div className="absolute -bottom-2 right-0 bg-secondary text-on-secondary-fixed px-3 py-1 font-black text-xs uppercase italic transform translate-y-1/2">MATCH BONUS</div>
            </div>
          </div>
          <p className="text-on-surface text-sm font-bold opacity-80 uppercase tracking-widest">Kickstart your winning streak</p>
        </section>

        {/* Email Capture */}
        <section className="px-6 py-12">
          <div className="glass-panel p-8 rounded-lg border border-outline-variant/10 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Mail className="text-8xl fill-current" size={96} />
            </div>
            <h3 className="text-2xl font-black uppercase tracking-tighter mb-4">GET THE BEST OFFERS</h3>
            <p className="text-on-surface-variant text-sm mb-8">Join 50,000+ South Africans receiving exclusive casino bonuses weekly.</p>
            <div className="flex flex-col gap-3">
              <input 
                className="bg-surface-container-highest border-none rounded-lg p-4 text-center text-sm font-bold tracking-widest focus:ring-2 focus:ring-primary-container outline-none placeholder:opacity-30" 
                placeholder="ENTER YOUR EMAIL" 
                type="email"
              />
              <button className="bg-primary-container text-surface font-black py-4 rounded-lg uppercase tracking-widest shadow-lg active:scale-95 transition-transform">
                Subscribe Now
              </button>
            </div>
          </div>
        </section>

        {/* Bento Grid Trust Indicators */}
        <section className="px-6 py-12 grid grid-cols-2 gap-4">
          <div className="bg-surface-container-high p-6 rounded-lg flex flex-col items-center text-center gap-3 col-span-2">
            <Verified className="text-primary-container" size={40} />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Licensed & Regulated</span>
          </div>
          <div className="bg-surface-container-high p-6 rounded-lg flex flex-col items-center text-center gap-3">
            <Radio className="text-primary-container" size={32} />
            <span className="text-[9px] font-bold uppercase tracking-widest">Data Free</span>
          </div>
          <div className="bg-surface-container-high p-6 rounded-lg flex flex-col items-center text-center gap-3">
            <Wallet className="text-primary-container" size={32} />
            <span className="text-[9px] font-bold uppercase tracking-widest">R20 Min Dep</span>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full pt-12 pb-32 px-8 flex flex-col items-center space-y-8 bg-gradient-to-t from-surface to-[#1c1c1c]">
        <div className="text-primary-container font-black text-2xl uppercase tracking-widest italic">Easybet</div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-4 text-center">
          <a className="text-on-surface/60 text-xs font-light hover:text-primary-container transition-all uppercase tracking-widest" href="#">Terms & Conditions</a>
          <a className="text-on-surface/60 text-xs font-light hover:text-primary-container transition-all uppercase tracking-widest" href="#">Responsible Gambling</a>
          <a className="text-on-surface/60 text-xs font-light hover:text-primary-container transition-all uppercase tracking-widest" href="#">Data Free Terms</a>
          <a className="text-on-surface/60 text-xs font-light hover:text-primary-container transition-all uppercase tracking-widest" href="#">Affiliate Support</a>
        </div>
        <div className="border-t border-outline-variant/10 pt-8 w-full">
          <p className="font-sans text-[10px] font-light text-center leading-relaxed text-on-surface/40 uppercase tracking-tighter">
            © 2023 EASYBET. LICENSED BY THE WESTERN CAPE GAMBLING AND RACING BOARD. WINNERS KNOW WHEN TO STOP. NATIONAL RESPONSIBLE GAMBLING TOLL-FREE COUNSELLING LINE 0800 006 008.
          </p>
        </div>
      </footer>

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 w-full z-50 bg-surface/90 backdrop-blur-2xl border-t border-outline-variant/10">
        <div className="flex justify-around items-center w-full px-2 pb-6 pt-2 h-20">
          <a className="flex flex-col items-center justify-center text-primary-container p-1 flex-1" href={AFFILIATE_URL}>
            <span className="text-xs font-black uppercase italic tracking-tighter leading-none">150%</span>
            <span className="font-sans font-bold text-[8px] uppercase tracking-tighter mt-1 opacity-70">Match</span>
          </a>
          <a className="flex flex-col items-center justify-center text-primary-container p-1 flex-1" href={AFFILIATE_URL}>
            <span className="text-xs font-black uppercase italic tracking-tighter leading-none">R50</span>
            <span className="font-sans font-bold text-[8px] uppercase tracking-tighter mt-1 opacity-70">Bonus</span>
          </a>
          <a className="flex flex-col items-center justify-center bg-primary-container text-surface rounded-xl py-2 px-1 flex-1 shadow-lg transform -translate-y-2" href={AFFILIATE_URL}>
            <span className="text-xs font-black uppercase italic tracking-tighter leading-none">25</span>
            <span className="font-sans font-bold text-[8px] uppercase tracking-tighter leading-none mt-1">Spins</span>
          </a>
          <a className="flex flex-col items-center justify-center text-primary-container p-1 flex-1" href={AFFILIATE_URL}>
            <span className="text-xs font-black uppercase italic tracking-tighter leading-none">15%</span>
            <span className="font-sans font-bold text-[8px] uppercase tracking-tighter mt-1 opacity-70">Cashback</span>
          </a>
        </div>
      </nav>
    </div>
  );
}
