import { useState, useEffect } from 'react';

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);
  const [showTermsConditions, setShowTermsConditions] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const [contactSuccess, setContactSuccess] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.08 }
    );
    document.querySelectorAll('[data-animate]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const honeypot = (form.elements.namedItem('website') as HTMLInputElement)?.value;
    if (honeypot) return;
    const formData = new FormData(form);
    formData.delete('website');
    try {
      const formEndpoint = import.meta.env.VITE_FORM_ENDPOINT_CONTACT || 'https://readdy.ai/api/form/d6kcqjagaju8afbceo2g';
      const response = await fetch(formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData as any).toString(),
      });
      if (response.ok) {
        setContactSuccess(true);
        form.reset();
      }
    } catch (error) {
      console.error('Contact form submission error:', error);
    }
  };

  const handleBookingSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const honeypot = (form.elements.namedItem('website') as HTMLInputElement)?.value;
    if (honeypot) return;
    const formData = new FormData(form);
    formData.delete('website');
    try {
      const formEndpoint = import.meta.env.VITE_FORM_ENDPOINT_BOOKING || 'https://readdy.ai/api/form/d6kcqjagaju8afbceo30';
      const response = await fetch(formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData as any).toString(),
      });
      if (response.ok) {
        setBookingSuccess(true);
        form.reset();
      }
    } catch (error) {
      console.error('Booking form submission error:', error);
    }
  };

  const animClass = (id: string) =>
    `transition-all duration-700 ease-out ${visibleSections.has(id) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`;

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-stone-800 overflow-x-hidden" style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* ── HEADER ── */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-[#FAF8F5]/97 backdrop-blur-md shadow-[0_1px_0_0_rgba(0,0,0,0.06)]' : 'bg-transparent'}`}>
        <div className="px-5 sm:px-8 lg:px-16">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <button onClick={scrollToTop} className="cursor-pointer group leading-none flex items-center pt-1">
              <img 
                src="/images/eb51edc2e1c5.webp" 
                alt="Casa de Bijuterii Știrbei" 
                className={`w-auto transition-all duration-500 object-contain ${scrolled ? 'h-[48px] sm:h-[78px] lg:h-[99px]' : 'h-[56px] sm:h-[120px] lg:h-[156px]'}`}
                style={{ 
                  maxWidth: '500px',
                  filter: scrolled ? 'none' : 'brightness(0) invert(1)'
                }}
              />
            </button>

            <nav className="hidden lg:flex items-center gap-10">
              {['servicii', 'showroom', 'proces', 'contact'].map((s) => (
                <button key={s} onClick={() => scrollToSection(s)}
                  className={`text-[13px] tracking-[0.12em] uppercase transition-colors relative group whitespace-nowrap cursor-pointer ${
                    scrolled ? 'text-stone-600 hover:text-stone-900' : 'text-white/90 hover:text-white'
                  }`}>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                  <span className={`absolute -bottom-0.5 left-0 w-0 h-px group-hover:w-full transition-all duration-300 ${
                    scrolled ? 'bg-amber-700' : 'bg-amber-400'
                  }`}></span>
                </button>
              ))}
              <a href="tel:0766466102"
                className={`ml-4 border text-[12px] tracking-[0.14em] uppercase px-6 py-2.5 transition-all duration-300 whitespace-nowrap ${
                  scrolled 
                    ? 'border-stone-800 text-stone-800 hover:bg-stone-900 hover:text-[#FAF8F5]' 
                    : 'border-white/80 text-white hover:bg-white hover:text-stone-900'
                }`}>
                Sună acum
              </a>
            </nav>

            <button
              className="lg:hidden w-10 h-10 flex flex-col justify-center items-center gap-1.5 cursor-pointer"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Meniu"
            >
              <span className={`block w-6 h-px transition-all duration-300 ${
                scrolled ? 'bg-stone-800' : 'bg-white'
              } ${isMenuOpen ? 'rotate-45 translate-y-[7px]' : ''}`}></span>
              <span className={`block w-6 h-px transition-all duration-300 ${
                scrolled ? 'bg-stone-800' : 'bg-white'
              } ${isMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block w-6 h-px transition-all duration-300 ${
                scrolled ? 'bg-stone-800' : 'bg-white'
              } ${isMenuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`}></span>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden bg-[#FAF8F5] border-t border-stone-200/60 px-5 sm:px-8 py-8">
            <div className="flex flex-col gap-6">
              {['servicii', 'showroom', 'proces', 'contact'].map((s) => (
                <button key={s} onClick={() => scrollToSection(s)}
                  className="text-[13px] tracking-[0.14em] uppercase text-stone-700 text-left whitespace-nowrap cursor-pointer">
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
              <a href="tel:0766466102" className="border border-stone-800 text-stone-800 text-[12px] tracking-[0.14em] uppercase px-6 py-3 text-center whitespace-nowrap">
                Sună acum
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ── HERO ── */}
      <section id="hero" className="relative min-h-screen flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/3150003634f7.webp"
            alt="Interior elegant Casa de Bijuterii Știrbei"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/80 via-stone-950/50 to-stone-950/20"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent"></div>
        </div>

        <div className="relative w-full px-5 sm:px-8 lg:px-16 pb-16 sm:pb-24 pt-32 sm:pt-40">
          <div className="max-w-2xl">
            <p className="text-[11px] tracking-[0.28em] uppercase text-amber-400/90 mb-5 sm:mb-6 font-medium">
              Calea Victoriei 21–23 · București
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-6xl text-white leading-[1.1] mb-6 sm:mb-8" style={{ fontFamily: "'Crimson Text', serif", fontWeight: 400 }}>
              Evaluare profesională pentru bijuterii, aur și diamante
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-stone-300 leading-relaxed mb-8 sm:mb-10 max-w-xl font-light">
              Expertiză și evaluare realizată într-o casă de bijuterii tradițională din centrul Bucureștiului.
              Discreție, explicații clare și consultare directă.
            </p>

            <div className="flex flex-col xs:flex-row gap-3 sm:gap-4 mb-10 sm:mb-14">
              <button onClick={() => setShowBookingForm(true)}
                className="group inline-flex items-center gap-3 text-white text-[12px] tracking-[0.18em] uppercase whitespace-nowrap cursor-pointer transition-all duration-300 hover:text-amber-400">
                <span className="relative">
                  Programează o evaluare
                  <span className="absolute -bottom-0.5 left-0 w-full h-px bg-amber-500/60 group-hover:bg-amber-400 transition-colors duration-300"></span>
                </span>
                <span className="w-5 h-5 flex items-center justify-center border border-white/30 group-hover:border-amber-400/60 transition-colors duration-300 flex-shrink-0">
                  <i className="ri-arrow-right-line text-[11px]"></i>
                </span>
              </button>

              <span className="hidden xs:block w-px h-5 bg-white/20 self-center"></span>

              <a href="tel:0766466102"
                className="group inline-flex items-center gap-2.5 text-white/70 text-[12px] tracking-[0.18em] uppercase whitespace-nowrap transition-all duration-300 hover:text-white">
                <span className="w-4 h-4 flex items-center justify-center flex-shrink-0">
                  <i className="ri-phone-line text-[13px] text-amber-500/80 group-hover:text-amber-400 transition-colors duration-300"></i>
                </span>
                Sună acum
              </a>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap gap-x-8 gap-y-3">
              {['Evaluare clară, pe înțeles', 'Locație reală, consultare directă', 'Discreție și abordare profesionistă'].map((b) => (
                <div key={b} className="flex items-center gap-2.5">
                  <span className="w-1 h-1 bg-amber-500 rounded-full flex-shrink-0"></span>
                  <span className="text-[13px] text-stone-300 font-light">{b}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 lg:right-16 hidden lg:flex flex-col items-center gap-2">
          <span className="text-[10px] tracking-[0.2em] uppercase text-white/40 rotate-90 origin-center mb-4">Scroll</span>
          <div className="relative w-px h-16 overflow-hidden">
            <div className="absolute inset-0 bg-white/15"></div>
            <div
              className="absolute left-0 w-full"
              style={{
                background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.7), transparent)',
                height: '50%',
                animation: 'scrollLine 1.8s ease-in-out infinite',
              }}
            ></div>
          </div>
        </div>
      </section>

      {/* ── SITUAȚIILE CLIENTULUI ── */}
      <section className="py-20 sm:py-32 bg-[#FAF8F5]">
        <div className="px-5 sm:px-8 lg:px-16 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-20 items-start">
            <div id="s-situatii-left" data-animate className={animClass('s-situatii-left')}>
              <p className="text-[10px] tracking-[0.28em] uppercase text-amber-700/70 mb-5 font-medium">Clienții noștri</p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl text-stone-900 leading-tight mb-8" style={{ fontFamily: "'Crimson Text', serif" }}>
                În ce situații ne caută clienții
              </h2>
              <p className="text-[15px] text-stone-600 leading-relaxed mb-10 font-light">
                Majoritatea oamenilor ajung la noi într-un moment în care au nevoie de o evaluare corectă
                și de o discuție calmă, cu cineva care înțelege domeniul.
              </p>
              <div className="w-12 h-px bg-amber-700/40"></div>
              <p className="text-stone-500 leading-relaxed mt-8 italic font-light" style={{ fontFamily: "'Crimson Text', serif", fontSize: '17px' }}>
                „De multe ori, obiectele au și valoare sentimentală — tratăm fiecare caz cu respect și discreție."
              </p>
            </div>

            <div id="s-situatii-right" data-animate className={animClass('s-situatii-right')}>
              <div className="space-y-0 divide-y divide-stone-200/60">
                {[
                  'Ai moștenit bijuterii și vrei să știi valoarea lor reală',
                  'Vrei să vinzi aur sau obiecte din metale prețioase',
                  'Vrei să verifici dacă un diamant este natural sau sintetic',
                  'Ai o bijuterie deteriorată care trebuie reparată',
                  'Vrei să transformi o bijuterie veche într-un model nou',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-5 sm:gap-6 py-6 sm:py-7 group cursor-default">
                    <span className="text-[11px] text-amber-700/50 font-medium tracking-widest mt-1 flex-shrink-0 group-hover:text-amber-700 transition-colors">
                      0{i + 1}
                    </span>
                    <p className="text-[15px] sm:text-[16px] text-stone-700 leading-relaxed font-light group-hover:text-stone-900 transition-colors">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-10 sm:mt-12 pl-8 sm:pl-12 pr-2 sm:pr-4">
                <p className="text-[15px] text-stone-600 leading-relaxed font-light">
                  Mulți clienți ajung aici după ce au moștenit bijuterii sau obiecte din aur și vor să înțeleagă valoarea reală a pieselor.
                  Evaluarea este explicată clar și pe înțeles, ținând cont că unele bijuterii pot avea valoare sentimentală, nu doar materială.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICII ── */}
      <section id="servicii" className="py-20 sm:py-32 bg-stone-900 overflow-hidden">
        <div className="px-5 sm:px-8 lg:px-16 max-w-7xl mx-auto">
          <div id="s-servicii-head" data-animate className={`${animClass('s-servicii-head')} mb-12 sm:mb-16`}>
            <p className="text-[10px] tracking-[0.28em] uppercase text-amber-500/70 mb-5 font-medium">Expertiza noastră</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl text-stone-100 leading-tight" style={{ fontFamily: "'Crimson Text', serif" }}>
              Serviciile noastre
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-px bg-stone-700/30">
            {[
              {
                title: 'Evaluare bijuterii',
                text: 'Evaluăm bijuterii din aur, diamante și piese de valoare, cu explicații clare și evaluare realistă. Fiecare evaluare este explicată clar clientului, pas cu pas.',
                img: '/images/evaluare-bijuterii-1.webp',
                icon: 'ri-award-line',
              },
              {
                title: 'Cumpărăm aur și metale prețioase',
                text: 'Cumpărăm cu plata pe loc bijuterii din aur, fragmente, obiecte deteriorate, argint și platină, de la persoane fizice și juridice. Plata se face pe loc, iar evaluarea este transparentă.',
                img: '/images/cumparare-aur-1.webp',
                icon: 'ri-copper-coin-line',
              },
              {
                title: 'Expertiză diamante',
                text: 'Identificăm diamante naturale, HPHT, CVD și moissanite cu echipamente profesionale și specialist instruit. Analiza se face cu echipamente profesionale de ultimă generație.',
                img: '/images/expertiza-diamante-1.webp',
                icon: 'ri-focus-3-line',
              },
              {
                title: 'Reparații și remodelare bijuterii',
                text: 'Maestrul nostru bijutier poate repara sau remodela piesa deteriorată, cu atenție la detalii. Bijuteriile vechi pot fi reparate sau transformate în modele noi, moderne.',
                img: '/images/reparatii-bijuterii-1.webp',
                icon: 'ri-tools-line',
              },
            ].map((svc, i) => (
              <div
                key={i}
                className={`relative overflow-hidden cursor-pointer group bg-stone-900 transition-all duration-500 ${activeService === i ? 'ring-1 ring-amber-700/40' : ''}`}
                onClick={() => setActiveService(i)}
              >
                <div className="relative h-56 sm:h-72 overflow-hidden">
                  <img
                    src={svc.img}
                    alt={svc.title}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/30 to-transparent"></div>
                  <div className="absolute top-4 left-4 w-9 h-9 flex items-center justify-center border border-amber-700/40 bg-stone-900/60">
                    <i className={`${svc.icon} text-amber-500 text-base`}></i>
                  </div>
                </div>
                <div className="p-6 sm:p-8">
                  <h3 className="text-lg sm:text-xl text-stone-100 mb-3 leading-snug" style={{ fontFamily: "'Crimson Text', serif" }}>
                    {svc.title}
                  </h3>
                  <p className="text-[14px] text-stone-400 leading-relaxed font-light">{svc.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div id="s-servicii-cta" data-animate className={`${animClass('s-servicii-cta')} mt-12 sm:mt-16 flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-6`}>
            <p className="text-[13px] text-stone-400 tracking-wide">Pentru programare sau întrebări:</p>
            <div className="flex flex-wrap gap-3 sm:gap-4">
              <a href="tel:0766466102"
                className="bg-amber-700 text-white text-[12px] tracking-[0.14em] uppercase px-6 sm:px-7 py-3 hover:bg-amber-600 transition-all whitespace-nowrap">
                Sună acum
              </a>
              <button onClick={() => setShowBookingForm(true)}
                className="border border-stone-600 text-stone-300 text-[12px] tracking-[0.14em] uppercase px-6 sm:px-7 py-3 hover:border-stone-400 hover:text-white transition-all whitespace-nowrap cursor-pointer">
                Programează o evaluare
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── DE CE SĂ ALEGI ── */}
      <section className="py-20 sm:py-32 bg-[#FAF8F5]">
        <div className="px-5 sm:px-8 lg:px-16 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-[1fr_1.6fr] gap-12 lg:gap-20 items-center">
            <div id="s-dece-left" data-animate className={animClass('s-dece-left')}>
              <p className="text-[10px] tracking-[0.28em] uppercase text-amber-700/70 mb-5 font-medium">Reputație</p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl text-stone-900 leading-tight mb-8" style={{ fontFamily: "'Crimson Text', serif" }}>
                De ce să alegi Casa de Bijuterii Știrbei
              </h2>
              <div className="w-12 h-px bg-amber-700/40 mb-8"></div>
              <p className="text-[15px] text-stone-600 leading-relaxed mb-6 font-light">
                Pentru mulți clienți este important să discute direct cu un specialist care le poate explica clar ce au și ce opțiuni există.
              </p>
              <p className="text-stone-500 leading-relaxed font-light italic" style={{ fontFamily: "'Crimson Text', serif", fontSize: '17px' }}>
                Mulți dintre clienții noștri vin prin recomandări sau revin atunci când au nevoie de o nouă evaluare.
              </p>
            </div>

            <div id="s-dece-right" data-animate className={animClass('s-dece-right')}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                {[
                  { icon: 'ri-user-star-line', text: 'Evaluări făcute de persoane cu experiență reală' },
                  { icon: 'ri-microscope-line', text: 'Echipamente profesionale pentru analiza diamantelor' },
                  { icon: 'ri-eye-line', text: 'Transparență și explicații pe înțeles' },
                  { icon: 'ri-chat-smile-3-line', text: 'Discuție directă, fără presiune' },
                  { icon: 'ri-map-pin-2-line', text: 'Locație centrală, într-un spațiu respectabil' },
                ].map((item, i) => (
                  <div key={i} className="p-5 sm:p-6 bg-white border border-stone-100 hover:border-amber-200 hover:shadow-sm transition-all duration-300">
                    <div className="w-8 h-8 flex items-center justify-center mb-4">
                      <i className={`${item.icon} text-amber-700 text-lg`}></i>
                    </div>
                    <p className="text-[14px] text-stone-700 leading-relaxed font-light">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SHOWROOM ── */}
      <section id="showroom" className="py-20 sm:py-32 bg-stone-50 overflow-hidden">
        <div className="px-5 sm:px-8 lg:px-16 max-w-7xl mx-auto">
          <div id="s-showroom-head" data-animate className={`${animClass('s-showroom-head')} mb-12 sm:mb-20`}>
            <p className="text-[10px] tracking-[0.28em] uppercase text-amber-700/70 mb-5 font-medium">Locație</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl text-stone-900 leading-tight max-w-xl" style={{ fontFamily: "'Crimson Text', serif" }}>
              Showroom și atelier în centrul Bucureștiului
            </h2>
          </div>

          <div className="grid lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16 items-start mb-16">
            <div id="s-showroom-img" data-animate className={animClass('s-showroom-img')}>
              <div className="relative">
                <div className="h-72 sm:h-[420px] lg:h-[520px] overflow-hidden">
                  <img
                    src="/images/d3beae67ebfd.webp"
                    alt="Interior Casa de Bijuterii Știrbei"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-36 sm:w-48 h-36 sm:h-48 overflow-hidden hidden lg:block">
                  <img
                    src="/images/3150003634f7.webp"
                    alt="Vitrine bijuterii"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div id="s-showroom-text" data-animate className={`${animClass('s-showroom-text')} lg:pt-8`}>
              <p className="text-stone-700 leading-relaxed mb-6 font-light" style={{ fontFamily: "'Crimson Text', serif", fontSize: '18px' }}>
                Oferim un spațiu confortabil pentru discuții așezate și tranzacții sigure.
                La cerere, consultarea poate fi făcută în mod privat, într-un cadru discret.
              </p>
              <p className="text-[15px] text-stone-600 leading-relaxed mb-10 font-light">
                Există un spațiu real unde evaluările sunt realizate în siguranță, iar clienții pot discuta liniștit despre piesele lor.
                Consultarea poate fi făcută discret, într-un cadru profesional.
              </p>

              <div className="space-y-6 sm:space-y-7 mb-10 sm:mb-12">
                {[
                  { icon: 'ri-map-pin-line', label: 'Adresă', lines: ['Calea Victoriei 21–23', 'Casa de Modă Venus, București', 'Parter, lângă Raiffeisen Bank'] },
                  { icon: 'ri-time-line', label: 'Program', lines: ['Luni – Vineri: 10:00 – 18:00', 'Sâmbătă: 10:00 – 14:00', 'Duminică: Închis'] },
                  { icon: 'ri-phone-line', label: 'Telefon', lines: ['0766 466 102'] },
                ].map((info) => (
                  <div key={info.label} className="flex gap-5">
                    <div className="w-5 h-5 flex items-center justify-center mt-0.5 flex-shrink-0">
                      <i className={`${info.icon} text-amber-700 text-base`}></i>
                    </div>
                    <div>
                      <p className="text-[11px] tracking-[0.16em] uppercase text-stone-400 mb-1.5 font-medium">{info.label}</p>
                      {info.lines.map((l, li) => (
                        <p key={li} className={`text-[14px] leading-relaxed ${li === 0 ? 'text-stone-800' : 'text-stone-500'} font-light`}>{l}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <button onClick={() => setShowBookingForm(true)}
                className="border border-stone-800 text-stone-800 text-[12px] tracking-[0.14em] uppercase px-7 sm:px-8 py-3.5 hover:bg-stone-900 hover:text-white transition-all duration-300 whitespace-nowrap cursor-pointer">
                Programează o vizită
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROCESUL EVALUĂRII ── */}
      <section id="proces" className="py-20 sm:py-32 bg-[#FAF8F5]">
        <div className="px-5 sm:px-8 lg:px-16 max-w-7xl mx-auto">
          <div id="s-proces-head" data-animate className={`${animClass('s-proces-head')} mb-14 sm:mb-20`}>
            <p className="text-[10px] tracking-[0.28em] uppercase text-amber-700/70 mb-5 font-medium">Transparență</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl text-stone-900 leading-tight" style={{ fontFamily: "'Crimson Text', serif" }}>
              Cum decurge evaluarea
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-stone-200/60">
            {[
              { n: '01', title: 'Ne arăți obiectul / bijuteria și discutăm ce dorești să afli', desc: 'Îți explicăm ce putem evalua și ce informații îți putem oferi, în funcție de tipul obiectului pe care îl aduci.' },
              { n: '02', title: 'Facem evaluarea și îți explicăm clar ce ai și ce valoare are', desc: 'Folosim echipamente profesionale și îți oferim explicații pe înțeles despre materialele, calitatea și valoarea obiectului.' },
              { n: '03', title: 'Decizi liniștit ce vrei să faci mai departe (fără presiune)', desc: 'Îți dai seama în liniște ce dorești să faci: să păstrezi obiectul, să îl vinzi, să îl repari sau să îl transformi.' },
            ].map((step, i) => (
              <div key={i} id={`s-step-${i}`} data-animate className={`${animClass(`s-step-${i}`)} px-0 lg:px-12 py-10 sm:py-12 lg:py-0 first:pl-0 last:pr-0`}>
                <span className="block text-[38px] sm:text-[42px] text-stone-200 font-light mb-6 leading-none" style={{ fontFamily: "'Crimson Text', serif" }}>{step.n}</span>
                <h3 className="text-[17px] sm:text-[18px] text-stone-900 leading-snug mb-5" style={{ fontFamily: "'Crimson Text', serif" }}>{step.title}</h3>
                <p className="text-[14px] text-stone-500 leading-relaxed font-light">{step.desc}</p>
              </div>
            ))}
          </div>

          <div id="s-proces-note" data-animate className={`${animClass('s-proces-note')} mt-16 sm:mt-20`}>
            <div className="flex items-center gap-6 mb-6">
              <div className="w-12 h-px bg-amber-700/40 flex-shrink-0"></div>
              <p className="text-stone-500 font-light italic" style={{ fontFamily: "'Crimson Text', serif", fontSize: '18px' }}>
                Scopul este o evaluare corectă și o discuție clară.
              </p>
            </div>
            <p className="text-[15px] text-stone-600 leading-relaxed font-light pl-0 sm:pl-18">
              Scopul evaluării este ca fiecare client să plece cu o înțelegere clară a valorii obiectelor sale și a opțiunilor disponibile.
            </p>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="py-20 sm:py-32 bg-stone-900 text-stone-100">
        <div className="px-5 sm:px-8 lg:px-16 max-w-7xl mx-auto">
          <div id="s-contact-head" data-animate className={`${animClass('s-contact-head')} mb-14 sm:mb-20`}>
            <p className="text-[10px] tracking-[0.28em] uppercase text-amber-500/70 mb-5 font-medium">Ajungeți la noi</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl text-stone-100 leading-tight mb-4" style={{ fontFamily: "'Crimson Text', serif" }}>
              Contact și programare
            </h2>
            <p className="text-[15px] text-stone-300 leading-relaxed font-light mb-2">
              Pentru o evaluare sau pentru orice întrebare legată de bijuterii, aur sau diamante, ne poți contacta telefonic sau prin formular.
            </p>
            <p className="text-[14px] text-stone-400 font-light">CBS Bijuterii / Casa de Bijuterii Știrbei</p>
          </div>

          <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-16">
            <div id="s-contact-info" data-animate className={animClass('s-contact-info')}>
              <div className="space-y-7 sm:space-y-8 mb-10 sm:mb-12">
                {[
                  { icon: 'ri-phone-line', label: 'Telefon', content: <a href="tel:0766466102" className="text-amber-400 hover:text-amber-300 transition-colors text-lg">0766 466 102</a> },
                  { icon: 'ri-map-pin-line', label: 'Adresă', content: <><p className="text-stone-200">Calea Victoriei 21–23</p><p className="text-stone-200">Casa de Modă Venus, București</p><p className="text-stone-400 text-sm mt-1">Parter, lângă Raiffeisen Bank</p></> },
                  { icon: 'ri-time-line', label: 'Program', content: <><p className="text-stone-200">Luni – Vineri: 10:00 – 18:00</p><p className="text-stone-200">Sâmbătă: 10:00 – 14:00</p><p className="text-stone-400">Duminică: Închis</p></> },
                  { icon: 'ri-facebook-line', label: 'Facebook', content: <p className="text-stone-200">Casa de Bijuterii Știrbei</p> },
                ].map((info) => (
                  <div key={info.label} className="flex gap-5">
                    <div className="w-5 h-5 flex items-center justify-center mt-0.5 flex-shrink-0">
                      <i className={`${info.icon} text-amber-500 text-base`}></i>
                    </div>
                    <div>
                      <p className="text-[10px] tracking-[0.18em] uppercase text-stone-500 mb-2 font-medium">{info.label}</p>
                      {info.content}
                    </div>
                  </div>
                ))}
              </div>

              <button onClick={() => setShowContactForm(true)}
                className="w-full border border-stone-600 text-stone-300 text-[12px] tracking-[0.14em] uppercase px-6 py-4 hover:border-amber-700 hover:text-amber-400 transition-all duration-300 whitespace-nowrap cursor-pointer">
                Trimite un mesaj
              </button>
              <p className="text-[12px] text-stone-500 mt-4 text-center font-light">
                Pentru evaluare sau întrebări, cel mai simplu este să ne suni.
              </p>
            </div>

            <div id="s-contact-map" data-animate className={animClass('s-contact-map')}>
              <div className="h-72 sm:h-[380px] lg:h-[480px] overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2847.8944444!2d26.0973!3d44.4378!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b1ff4770bb4c91%3A0x123456789!2sCalea%20Victoriei%2021-23%2C%20Bucure%C8%99ti!5e0!3m2!1sro!2sro!4v1234567890"
                  width="100%" height="100%"
                  style={{ border: 0, filter: 'grayscale(30%) contrast(1.05)' }}
                  allowFullScreen loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Casa de Bijuterii Știrbei - Calea Victoriei"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#1C1A17] text-stone-500 py-12 sm:py-16">
        <div className="px-5 sm:px-8 lg:px-16 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-10 lg:gap-16 mb-10 sm:mb-12">
            
            {/* LEFT AREA */}
            <div>
              <img 
                src="/images/eb51edc2e1c5.webp" 
                alt="Casa de Bijuterii Știrbei" 
                className="h-9 sm:h-10 w-auto mb-6"
                style={{ maxWidth: '260px', filter: 'brightness(0) invert(0.6)' }}
              />
              <p className="text-[14px] text-stone-400 leading-relaxed mb-6 font-light">
                Expertiză și evaluare realizată într-o casă de bijuterii tradițională din centrul Bucureștiului.
              </p>
              <p className="text-[11px] tracking-[0.2em] uppercase text-stone-600 font-medium">
                EST. BUCUREȘTI
              </p>
            </div>

            {/* MIDDLE AREA — CONTACT */}
            <div>
              <h4 className="text-[11px] tracking-[0.2em] uppercase text-stone-400 mb-5 font-medium">Contact</h4>
              <div className="space-y-3 text-[14px]">
                <p className="text-stone-400 leading-relaxed">Calea Victoriei 21–23, București</p>
                <p className="text-stone-400 leading-relaxed">Casa de Modă Venus, parter</p>
                <a href="tel:0766466102" className="block text-amber-500/80 hover:text-amber-400 transition-colors mt-4">
                  0766 466 102
                </a>
                <p className="text-stone-400 pt-2">Casa de Bijuterii Știrbei</p>
              </div>
            </div>

            {/* RIGHT AREA — SERVICII */}
            <div>
              <h4 className="text-[11px] tracking-[0.2em] uppercase text-stone-400 mb-5 font-medium">Servicii</h4>
              <div className="space-y-2.5 text-[14px]">
                <p className="text-stone-400">Evaluare bijuterii</p>
                <p className="text-stone-400">Cumpărare aur și metale prețioase</p>
                <p className="text-stone-400">Expertiză diamante</p>
                <p className="text-stone-400">Reparații și remodelare</p>
              </div>
            </div>

          </div>

          <div className="border-t border-stone-800 pt-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] mb-6">
              <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 tracking-[0.1em]">
                <button onClick={() => setShowPrivacyPolicy(true)} className="text-stone-500 hover:text-stone-300 transition-colors text-left whitespace-nowrap cursor-pointer">
                  Politică de Confidențialitate
                </button>
                <button onClick={() => setShowTermsConditions(true)} className="text-stone-500 hover:text-stone-300 transition-colors text-left whitespace-nowrap cursor-pointer">
                  Termeni și Condiții
                </button>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px]">
              <p className="text-stone-600">© {new Date().getFullYear()} Casa de Bijuterii Știrbei</p>
              <p className="text-stone-600">
                Website creat de{' '}
                <a href="https://websiteon.ro" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-600/70 hover:text-amber-500 transition-colors">
                  WebsiteON
                </a>
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* ── MODAL: CONTACT FORM ── */}
      {showContactForm && (
        <div className="fixed inset-0 bg-stone-950/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#FAF8F5] max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center px-6 sm:px-8 py-6 border-b border-stone-200">
              <h3 className="text-xl text-stone-900" style={{ fontFamily: "'Crimson Text', serif" }}>Trimite un mesaj</h3>
              <button onClick={() => { setShowContactForm(false); setContactSuccess(false); }} className="w-8 h-8 flex items-center justify-center text-stone-400 hover:text-stone-700 cursor-pointer">
                <i className="ri-close-line text-xl"></i>
              </button>
            </div>
            <div className="px-6 sm:px-8 py-8">
              {contactSuccess ? (
                <div className="text-center py-8">
                  <div className="w-12 h-12 flex items-center justify-center mx-auto mb-4 border border-amber-700">
                    <i className="ri-check-line text-amber-700 text-xl"></i>
                  </div>
                  <p className="text-stone-800 font-light" style={{ fontFamily: "'Crimson Text', serif", fontSize: '18px' }}>Mesajul a fost trimis cu succes.</p>
                  <p className="text-[13px] text-stone-500 mt-2">Vă vom contacta în cel mai scurt timp.</p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} data-readdy-form id="contact_general">
                  {/* Honeypot anti-spam */}
                  <div style={{ position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }} aria-hidden="true">
                    <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                  </div>
                  <div className="space-y-5">
                    {[
                      { label: 'Nume', name: 'nume', type: 'text', required: true },
                      { label: 'Email', name: 'email', type: 'email', required: true },
                      { label: 'Telefon', name: 'telefon', type: 'tel', required: false },
                    ].map((f) => (
                      <div key={f.name}>
                        <label className="block text-[11px] tracking-[0.14em] uppercase text-stone-500 mb-2">{f.label}{f.required && ' *'}</label>
                        <input type={f.type} name={f.name} required={f.required}
                          className="w-full px-4 py-3 border border-stone-200 bg-white text-stone-800 text-sm focus:outline-none focus:border-amber-600 transition-colors" />
                      </div>
                    ))}
                    <div>
                      <label className="block text-[11px] tracking-[0.14em] uppercase text-stone-500 mb-2">Mesaj *</label>
                      <textarea name="mesaj" required maxLength={500} rows={4}
                        className="w-full px-4 py-3 border border-stone-200 bg-white text-stone-800 text-sm focus:outline-none focus:border-amber-600 transition-colors resize-none"
                        placeholder="Descrieți pe scurt necesitățile dumneavoastră..."></textarea>
                      <p className="text-[11px] text-stone-400 mt-1">Maxim 500 caractere</p>
                    </div>
                    <div className="flex items-start gap-3 pt-1">
                      <input type="checkbox" name="gdpr_consent" id="contact_gdpr" required className="mt-1 h-3.5 w-3.5 accent-amber-700 flex-shrink-0" />
                      <label htmlFor="contact_gdpr" className="text-[12px] text-stone-500 leading-relaxed">
                        Sunt de acord ca datele personale să fie prelucrate conform{' '}
                        <button type="button" onClick={() => setShowPrivacyPolicy(true)} className="text-amber-700 underline cursor-pointer">Politicii de Confidențialitate</button>. *
                      </label>
                    </div>
                  </div>
                  <div className="flex gap-3 mt-8">
                    <button type="button" onClick={() => setShowContactForm(false)}
                      className="flex-1 px-5 py-3 border border-stone-200 text-stone-600 text-[12px] tracking-[0.1em] uppercase hover:bg-stone-100 transition-colors whitespace-nowrap cursor-pointer">
                      Anulează
                    </button>
                    <button type="submit"
                      className="flex-1 px-5 py-3 bg-amber-700 text-white text-[12px] tracking-[0.1em] uppercase hover:bg-amber-600 transition-colors whitespace-nowrap cursor-pointer">
                      Trimite
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL: BOOKING FORM ── */}
      {showBookingForm && (
        <div className="fixed inset-0 bg-stone-950/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#FAF8F5] max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center px-6 sm:px-8 py-6 border-b border-stone-200">
              <h3 className="text-xl text-stone-900" style={{ fontFamily: "'Crimson Text', serif" }}>Programează o evaluare</h3>
              <button onClick={() => { setShowBookingForm(false); setBookingSuccess(false); }} className="w-8 h-8 flex items-center justify-center text-stone-400 hover:text-stone-700 cursor-pointer">
                <i className="ri-close-line text-xl"></i>
              </button>
            </div>
            <div className="px-6 sm:px-8 py-8">
              {bookingSuccess ? (
                <div className="text-center py-8">
                  <div className="w-12 h-12 flex items-center justify-center mx-auto mb-4 border border-amber-700">
                    <i className="ri-check-line text-amber-700 text-xl"></i>
                  </div>
                  <p className="text-stone-800 font-light" style={{ fontFamily: "'Crimson Text', serif", fontSize: '18px' }}>Programarea a fost înregistrată.</p>
                  <p className="text-[13px] text-stone-500 mt-2">Vă vom contacta pentru confirmare.</p>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} data-readdy-form id="programare_evaluare">
                  {/* Honeypot anti-spam */}
                  <div style={{ position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }} aria-hidden="true">
                    <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                  </div>
                  <div className="space-y-5">
                    {[
                      { label: 'Nume complet', name: 'nume', type: 'text', required: true },
                      { label: 'Email', name: 'email', type: 'email', required: true },
                      { label: 'Telefon', name: 'telefon', type: 'tel', required: true },
                    ].map((f) => (
                      <div key={f.name}>
                        <label className="block text-[11px] tracking-[0.14em] uppercase text-stone-500 mb-2">{f.label} *</label>
                        <input type={f.type} name={f.name} required
                          className="w-full px-4 py-3 border border-stone-200 bg-white text-stone-800 text-sm focus:outline-none focus:border-amber-600 transition-colors" />
                      </div>
                    ))}
                    <div>
                      <label className="block text-[11px] tracking-[0.14em] uppercase text-stone-500 mb-2">Tipul serviciului *</label>
                      <select name="serviciu" required className="w-full px-4 py-3 border border-stone-200 bg-white text-stone-800 text-sm focus:outline-none focus:border-amber-600 transition-colors">
                        <option value="">Selectează serviciul</option>
                        <option value="evaluare_bijuterii">Evaluare bijuterii</option>
                        <option value="cumparare_aur">Cumpărare aur</option>
                        <option value="expertiza_diamante">Expertiză diamante</option>
                        <option value="reparatii">Reparații bijuterii</option>
                      </select>
                    </div>
                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                      <div>
                        <label className="block text-[11px] tracking-[0.14em] uppercase text-stone-500 mb-2">Data preferată</label>
                        <input type="date" name="data_preferata" className="w-full px-3 sm:px-4 py-3 border border-stone-200 bg-white text-stone-800 text-sm focus:outline-none focus:border-amber-600 transition-colors" />
                      </div>
                      <div>
                        <label className="block text-[11px] tracking-[0.14em] uppercase text-stone-500 mb-2">Ora preferată</label>
                        <select name="ora_preferata" className="w-full px-3 sm:px-4 py-3 border border-stone-200 bg-white text-stone-800 text-sm focus:outline-none focus:border-amber-600 transition-colors">
                          <option value="">—</option>
                          {['10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00'].map(h => <option key={h} value={h}>{h}</option>)}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-[11px] tracking-[0.14em] uppercase text-stone-500 mb-2">Detalii suplimentare</label>
                      <textarea name="detalii" maxLength={500} rows={3}
                        className="w-full px-4 py-3 border border-stone-200 bg-white text-stone-800 text-sm focus:outline-none focus:border-amber-600 transition-colors resize-none"
                        placeholder="Descrieți pe scurt obiectele pentru evaluare..."></textarea>
                      <p className="text-[11px] text-stone-400 mt-1">Maxim 500 caractere</p>
                    </div>
                    <div className="flex items-start gap-3 pt-1">
                      <input type="checkbox" name="gdpr_consent" id="booking_gdpr" required className="mt-1 h-3.5 w-3.5 accent-amber-700 flex-shrink-0" />
                      <label htmlFor="booking_gdpr" className="text-[12px] text-stone-500 leading-relaxed">
                        Sunt de acord ca datele personale să fie prelucrate conform{' '}
                        <button type="button" onClick={() => setShowPrivacyPolicy(true)} className="text-amber-700 underline cursor-pointer">Politicii de Confidențialitate</button>. *
                      </label>
                    </div>
                  </div>
                  <div className="flex gap-3 mt-8">
                    <button type="button" onClick={() => setShowBookingForm(false)}
                      className="flex-1 px-5 py-3 border border-stone-200 text-stone-600 text-[12px] tracking-[0.1em] uppercase hover:bg-stone-100 transition-colors whitespace-nowrap cursor-pointer">
                      Anulează
                    </button>
                    <button type="submit"
                      className="flex-1 px-5 py-3 bg-amber-700 text-white text-[12px] tracking-[0.1em] uppercase hover:bg-amber-600 transition-colors whitespace-nowrap cursor-pointer">
                      Programează
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL: PRIVACY POLICY ── */}
      {showPrivacyPolicy && (
        <div className="fixed inset-0 bg-stone-950/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#FAF8F5] max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center px-6 sm:px-8 py-6 border-b border-stone-200 sticky top-0 bg-[#FAF8F5]">
              <h3 className="text-xl text-stone-900" style={{ fontFamily: "'Crimson Text', serif" }}>Politică de Confidențialitate</h3>
              <button onClick={() => setShowPrivacyPolicy(false)} className="w-8 h-8 flex items-center justify-center text-stone-400 hover:text-stone-700 cursor-pointer">
                <i className="ri-close-line text-xl"></i>
              </button>
            </div>
            <div className="px-6 sm:px-8 py-8 text-[14px] text-stone-600 leading-relaxed font-light space-y-6">
              <p><strong className="text-stone-800 font-medium">Data ultimei actualizări:</strong> {new Date().getFullYear()}</p>
              {[
                { title: '1. Informații generale', body: 'Casa de Bijuterii Știrbei respectă confidențialitatea datelor dumneavoastră personale și se angajează să le protejeze în conformitate cu Regulamentul General privind Protecția Datelor (GDPR).' },
                { title: '2. Date colectate', body: 'Colectăm: date de identificare (nume, prenume), date de contact (email, telefon) și informații privind serviciile solicitate.' },
                { title: '3. Scopul prelucrării', body: 'Datele sunt prelucrate pentru: răspunsul la solicitările dumneavoastră, programarea consultațiilor și evaluărilor, comunicarea cu privire la serviciile noastre.' },
                { title: '4. Drepturile dumneavoastră', body: 'Aveți dreptul de acces, rectificare, ștergere și opoziție la prelucrarea datelor personale. Ne puteți contacta oricând pentru exercitarea acestor drepturi.' },
                { title: '5. Politica privind Cookie-urile', body: 'Acest website utilizează doar cookie-uri tehnice esențiale pentru funcționarea corectă. Nu folosim cookie-uri de analiză, marketing sau tracking.' },
                { title: '6. Contact', body: 'Telefon: 0766 466 102 · Adresă: Calea Victoriei 21–23, București' },
              ].map((s) => (
                <div key={s.title}>
                  <h4 className="text-[13px] tracking-[0.1em] uppercase text-stone-700 font-medium mb-2">{s.title}</h4>
                  <p>{s.body}</p>
                </div>
              ))}
            </div>
            <div className="px-6 sm:px-8 pb-8">
              <button onClick={() => setShowPrivacyPolicy(false)}
                className="border border-stone-800 text-stone-800 text-[12px] tracking-[0.12em] uppercase px-7 py-3 hover:bg-stone-900 hover:text-white transition-all whitespace-nowrap cursor-pointer">
                Închide
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL: TERMS ── */}
      {showTermsConditions && (
        <div className="fixed inset-0 bg-stone-950/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#FAF8F5] max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center px-6 sm:px-8 py-6 border-b border-stone-200 sticky top-0 bg-[#FAF8F5]">
              <h3 className="text-xl text-stone-900" style={{ fontFamily: "'Crimson Text', serif" }}>Termeni și Condiții</h3>
              <button onClick={() => setShowTermsConditions(false)} className="w-8 h-8 flex items-center justify-center text-stone-400 hover:text-stone-700 cursor-pointer">
                <i className="ri-close-line text-xl"></i>
              </button>
            </div>
            <div className="px-6 sm:px-8 py-8 text-[14px] text-stone-600 leading-relaxed font-light space-y-6">
              <p><strong className="text-stone-800 font-medium">Data ultimei actualizări:</strong> {new Date().getFullYear()}</p>
              {[
                { title: '1. Acceptarea termenilor', body: 'Prin utilizarea acestui website și a serviciilor Casa de Bijuterii Știrbei, acceptați acești termeni și condiții.' },
                { title: '2. Serviciile oferite', body: 'Casa de Bijuterii Știrbei oferă: evaluare bijuterii și metale prețioase, expertiză diamante, cumpărarea aurului și metalelor prețioase, reparații și remodelare bijuterii.' },
                { title: '3. Evaluările și consultațiile', body: 'Evaluările sunt realizate cu bună credință, pe baza experienței și echipamentelor profesionale. Evaluările nu constituie garanții de valoare pe piața liberă.' },
                { title: '4. Confidențialitate', body: 'Respectăm discreția și confidențialitatea în toate tranzacțiile și consultațiile.' },
                { title: '5. Programări', body: 'Programările se fac telefonic sau prin formularul de contact. Ne rezervăm dreptul de a reprograma consultațiile în cazuri excepționale.' },
                { title: '6. Limitarea răspunderii', body: 'Casa de Bijuterii Știrbei nu își asumă răspunderea pentru pierderi indirecte sau consecvențe ale utilizării serviciilor noastre.' },
                { title: '7. Legea aplicabilă', body: 'Acești termeni sunt guvernați de legea română. Orice litigii vor fi soluționate de instanțele competente din București.' },
                { title: '8. Contact', body: 'Telefon: 0766 466 102 · Adresă: Calea Victoriei 21–23, București' },
              ].map((s) => (
                <div key={s.title}>
                  <h4 className="text-[13px] tracking-[0.1em] uppercase text-stone-700 font-medium mb-2">{s.title}</h4>
                  <p>{s.body}</p>
                </div>
              ))}
            </div>
            <div className="px-6 sm:px-8 pb-8">
              <button onClick={() => setShowTermsConditions(false)}
                className="border border-stone-800 text-stone-800 text-[12px] tracking-[0.12em] uppercase px-7 py-3 hover:bg-stone-900 hover:text-white transition-all whitespace-nowrap cursor-pointer">
                Închide
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
