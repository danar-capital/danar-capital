
import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  TrendingUp, 
  ShieldCheck, 
  BookOpen, 
  Activity, 
  MessageCircle,
  Instagram,
  Twitter,
  Send,
  ExternalLink,
  ChevronLeft
} from 'lucide-react';

// --- Custom TikTok Icon ---
const TikTokIcon = ({ size = 22 }: { size?: number }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.89-.6-4.13-1.42-.15-.1-.3-.21-.45-.32-.03 3.31-.01 6.62-.02 9.93-.05 1.59-.46 3.25-1.52 4.46-1.12 1.34-2.86 2.05-4.59 2.19-2.07.24-4.32-.26-5.83-1.81-1.63-1.59-2.19-4.13-1.39-6.26.78-2.22 3.08-3.87 5.43-3.83.69-.01 1.39.11 2.05.34v4.07c-.51-.23-1.07-.35-1.63-.33-.94-.03-1.92.35-2.52 1.08-.66.72-.81 1.77-.47 2.67.34.99 1.36 1.65 2.41 1.56 1.05.02 2.08-.55 2.51-1.51.27-.61.27-1.28.27-1.94V.02h.01z" />
  </svg>
);

const Logo = () => (
  <div className="flex items-center gap-2">
    <span className="text-base md:text-lg font-black tracking-widest text-white uppercase flex items-center gap-2">
      DANAR CAPITAL
      <div className="w-6 h-6 relative">
         <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M30 20 H55 C75 20 85 35 85 50 C85 65 75 80 55 80 H30 V20 Z M45 35 V65 H55 C65 65 70 60 70 50 C70 40 65 35 55 35 H45 Z" fill="#d4af37"/>
          <rect x="20" y="10" width="4" height="80" fill="#d4af37" rx="2"/>
         </svg>
      </div>
    </span>
  </div>
);

const BrokerModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl">
      <div className="bg-[#0c111d] border border-white/10 w-full max-w-sm rounded-[1.5rem] overflow-hidden shadow-2xl">
        <div className="flex justify-between items-center p-5 border-b border-white/5">
          <h3 className="text-lg font-black gold-gradient">شركاء التداول</h3>
          <button onClick={onClose} className="text-gray-400 p-2"><X size={22} /></button>
        </div>
        <div className="p-5 space-y-3">
          <a href="https://portal.ingotbrokers.com/en/accounts/open-account/individual/eyJhcHBfaWQiOjc3NjkyMX0=" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl hover:border-[#d4af37] transition-all">
            <span className="text-base font-bold text-white">INGOT BROKERS</span>
            <ExternalLink size={18} className="text-[#d4af37]" />
          </a>
          <a href="https://www.axi.com/int/live-account?promocode=4689474" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl hover:border-[#d4af37] transition-all">
            <span className="text-base font-bold text-white">AXI</span>
            <ExternalLink size={18} className="text-[#d4af37]" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, id: string) => {
    e.preventDefault();
    setIsMenuOpen(false);
    const element = document.getElementById(id.replace('#', ''));
    if (element) {
      const offset = 80; // height of fixed header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navLinks = [
    { name: 'الرئيسية', href: '#home' },
    { name: 'من نحن', href: '#about' },
    { name: 'خدماتنا', href: '#services' },
    { name: 'المحفظة الاستثمارية', href: '#portfolio' },
    { name: 'تواصل معنا', href: '#contact' },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'nav-blur py-2.5' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-3 lg:gap-8">
            <button className="text-white lg:hidden p-2" onClick={() => setIsMenuOpen(true)}>
              <Menu size={24} />
            </button>
            <button onClick={() => setIsModalOpen(true)} className="hidden lg:block gold-btn px-5 py-1.5 rounded-md text-[13px] tracking-tight">
              افتح حساب تداول
            </button>
          </div>
          
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-gray-400 hover:text-[#d4af37] transition-colors text-[13px] font-black uppercase tracking-wide"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <Logo />
        </div>
      </header>

      {/* Mobile Sidebar */}
      <div className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] lg:hidden transition-opacity duration-300 ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsMenuOpen(false)}>
        <div className={`absolute top-0 right-0 h-full w-[75%] bg-[#05070a] shadow-2xl transition-transform duration-300 transform ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`} onClick={e => e.stopPropagation()}>
          <div className="p-5 flex justify-between items-center border-b border-white/5">
             <Logo />
             <button onClick={() => setIsMenuOpen(false)} className="text-white p-2"><X size={26} /></button>
          </div>
          <nav className="p-6 flex flex-col gap-5 text-right">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-xl font-black text-white hover:text-[#d4af37]"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-6">
               <button onClick={() => { setIsMenuOpen(false); setIsModalOpen(true); }} className="gold-btn w-full py-3.5 rounded-xl text-base">
                 افتح حساب تداول
               </button>
            </div>
          </nav>
        </div>
      </div>

      <main>
        {/* Section 1: Hero */}
        <section id="home" className="min-h-screen flex flex-col justify-center items-center text-center px-4 pt-20 bg-split-1 relative">
          <div className="max-w-3xl w-full space-y-6 md:space-y-10 animate-in fade-in slide-in-from-bottom-10 duration-1000">
            <h1 className="text-4xl md:text-[85px] font-black leading-[1.1] gold-gradient">
              ابدأ رحلتك الاستثمارية
            </h1>
            <p className="text-lg md:text-2xl font-black text-[#d4af37]">
              تداول بوعي بخبرة خليجية منذ 2018
            </p>
            <p className="text-sm md:text-lg text-gray-400 font-bold leading-relaxed max-w-xl mx-auto opacity-80">
              فريق خليجي متخصص في الفوركس والأسواق العالمية، نقدّم توصيات بيع وشراء، تحليل يومي، محافظ استثمارية، وتعليم من التأسيس حتى الاحتراف.
            </p>
            <div className="flex flex-col gap-3.5 w-full max-w-[260px] mx-auto pt-4">
              <button onClick={(e) => scrollToSection(e, '#about')} className="gold-btn py-3.5 rounded-xl text-base shadow-lg cursor-pointer">
                تعرف على Danar Capital
              </button>
              <a href="https://t.me/Danarcapital" target="_blank" rel="noopener noreferrer" className="outline-btn py-3.5 rounded-xl text-base flex items-center justify-center gap-2">
                تواصل معنا عبر تيليجرام
                <Send size={16} />
              </a>
            </div>
          </div>
        </section>

        {/* Section 2: Stats */}
        <section className="py-16 bg-split-2 border-y border-white/5">
          <div className="container mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
            {[
              { val: '+2018', label: 'سنة الانطلاق' },
              { val: '+1000', label: 'متابع ومستفيد' },
              { val: 'عدة أسواق', label: 'تداول متعدد الأصول' },
              { val: 'خبرة عملية', label: 'في إدارة المخاطر' }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl md:text-4xl font-black gold-gradient mb-1">{stat.val}</div>
                <div className="text-gray-500 font-black text-[10px] md:text-xs uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: About */}
        <section id="about" className="py-20 bg-split-1">
          <div className="container mx-auto px-4 max-w-2xl text-center space-y-10">
             <h2 className="text-2xl md:text-5xl font-black gold-gradient leading-tight">خبرة خليجية في إدارة التداول والاستثمار</h2>
            <div className="space-y-6 text-base md:text-xl text-gray-300 font-bold leading-relaxed">
              <p>عام 2018، انطلقت Danar Capital كفريق خليجي متخصص في الأسواق المالية، بهدف تقديم نموذج احترافي للتداول والاستثمار يعتمد على الوعي والانضباط.</p>
              <p>لم نكن يومًا مجرد محللين نظريين، بل متداولين خضنا تقلبات السوق بأنفسنا وصنعنا من التجربة منهجًا عمليًا.</p>
              <p className="text-[#d4af37] font-black">نقدّم خدمات التداول والتحليل والتعليم، مبنية على إدارة مخاطر صارمة.</p>
              <p className="font-black text-[#d4af37] text-2xl pt-2">جميع الخدمات مجانية</p>
            </div>
            <div className="pt-4">
              <button onClick={(e) => scrollToSection(e, '#services')} className="gold-btn px-9 py-3.5 rounded-xl text-lg cursor-pointer">استكشف خدماتنا</button>
            </div>
          </div>
        </section>

        {/* Section 4: Services */}
        <section id="services" className="py-20 bg-split-2">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12 space-y-3">
              <h2 className="text-3xl md:text-5xl font-black">خدماتنا في <span className="gold-gradient">Danar Capital</span></h2>
              <p className="text-gray-400 text-base md:text-lg font-bold max-w-xl mx-auto opacity-70">نقدّم مجموعة خدمات عملية في التداول والتحليل مبنية على منهج واقعي.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
              {[
                { title: 'توصيات في الأسواق (بيع وشراء)', icon: <Activity className="text-[#d4af37]" size={24} /> },
                { title: 'تعليم من الصفر للاحتراف', icon: <BookOpen className="text-[#d4af37]" size={24} /> },
                { title: 'محفظة استثمارية لمحبين الاستثمار الآمن', icon: <ShieldCheck className="text-[#d4af37]" size={24} /> },
                { title: 'تحليلات وبثوث مباشرة للأسواق', icon: <TrendingUp className="text-[#d4af37]" size={24} /> },
              ].map((service, idx) => (
                <div key={idx} className="card-bg p-5 md:p-7 rounded-[1.25rem] flex items-center justify-between">
                  <div className="text-lg md:text-xl font-black text-white pr-3 leading-snug">{service.title}</div>
                  <div className="flex-shrink-0 p-2.5 bg-white/5 rounded-lg">
                    {service.icon}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
               <h3 className="text-2xl font-black gold-gradient mb-6">جميع الخدمات مجانية</h3>
              <a href="https://wa.me/XXXXXXXXXX" target="_blank" rel="noopener noreferrer" className="gold-btn px-10 py-3.5 rounded-xl text-lg inline-flex items-center gap-3">
                 تواصل معنا واتساب
                 <MessageCircle size={22} />
              </a>
            </div>
          </div>
        </section>

        {/* Section 5: Portfolio */}
        <section id="portfolio" className="py-20 bg-split-1">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-6xl font-black gold-gradient mb-12">المحفظة الاستثمارية الآمنة</h2>
            <div className="max-w-xl mx-auto space-y-3.5 text-right mb-12">
              {[
                "حد خسارة كلي للمحفظة",
                "ضمانات على الخسائر",
                "مستوى أمان عالٍ جدًا",
                "يتم التداول على أسواق مختلفة داخل المحفظة",
                "نمو تراكمي داخل المحفظة بإدارة فريق خليجي محترف"
              ].map((item, idx) => (
                <div key={idx} className="card-bg p-4 md:p-5 rounded-xl flex items-center justify-between">
                  <span className="text-base md:text-xl font-black text-gray-200">{item}</span>
                  <ShieldCheck className="text-[#d4af37]" size={20} />
                </div>
              ))}
            </div>
            <a href="https://t.me/Danarcapital" target="_blank" rel="noopener noreferrer" className="gold-btn px-10 py-4 rounded-xl text-lg">
                عرض نتائج المحفظة
            </a>
          </div>
        </section>

        {/* Section 6: Social Media */}
        <section className="py-20 bg-split-2 border-t border-white/5">
          <div className="container mx-auto px-4 text-center space-y-10">
            <h2 className="text-3xl font-black gold-gradient uppercase tracking-widest">تابع Danar Capital</h2>
            <div className="flex justify-center flex-wrap gap-5 md:gap-8">
              {[
                { icon: <Instagram size={24} />, href: 'https://www.instagram.com/danarcapital/' },
                { icon: <Twitter size={24} />, href: 'https://x.com/Danar_Capital' },
                { icon: <Send size={24} />, href: 'https://t.me/Danarcapital' },
                { icon: <TikTokIcon size={24} />, href: 'https://www.tiktok.com/@danar.capital' },
              ].map((social, idx) => (
                <a key={idx} href={social.href} target="_blank" rel="noopener noreferrer" className="w-14 h-14 md:w-16 md:h-16 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#d4af37] hover:border-[#d4af37] transition-all bg-white/5 shadow-sm">
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer / Contact */}
      <footer id="contact" className="py-16 bg-[#05070a] border-t border-white/5">
        <div className="container mx-auto px-4 text-center md:text-right">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="space-y-3 text-right">
              <Logo />
              <p className="text-gray-500 font-black text-[12px] md:text-xs max-w-xs mx-auto md:mr-0 opacity-80">
                فريق خليجي متخصص في الأسواق المالية العالمية. <br />
                © 2020 Danar Capital. All Rights Reserved.
              </p>
            </div>
            
            <div className="flex flex-col items-center md:items-end gap-3.5">
              <h4 className="text-lg font-black gold-gradient tracking-tight uppercase">الروابط السريعة</h4>
              <div className="flex flex-col items-center md:items-end gap-2 text-gray-400 font-black text-sm">
                <button onClick={() => setIsModalOpen(true)} className="hover:text-[#d4af37] transition-colors">افتح حساب تداول مع شركائنا</button>
                <a href="https://t.me/Danarcapital" target="_blank" rel="noopener noreferrer" className="hover:text-[#d4af37] transition-colors">قناة تيليجرام (النتائج)</a>
                <a href="https://wa.me/XXXXXXXXXX" target="_blank" rel="noopener noreferrer" className="hover:text-[#d4af37] transition-colors">تواصل واتساب</a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <BrokerModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
