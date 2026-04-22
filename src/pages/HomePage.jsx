import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight, Leaf, Sprout, ChevronRight, ChevronLeft,
  Users, TrendingUp, Star, Play,
  CreditCard, GraduationCap, Calendar, Handshake, Award, Zap,
  CheckCircle, Heart, Target, MessageCircle, ArrowUpRight,
  Wheat, TreePine, Banana, FlaskConical, Boxes, BadgeCheck,
  CircleDollarSign, Headphones, Map, BookOpen, Tractor, Layers,
  Phone, Mail, MapPin, Droplets, Globe, UserCheck
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';

/* ── Counter hook ── */
function useCountUp(target, duration = 2000) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setStarted(true); observer.disconnect(); }
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [started, target, duration]);

  return [count, ref];
}

function StatCard({ value, suffix, label, icon: Icon }) {
  const numericValue = parseInt(value.replace(/\D/g, ''));
  const [count, ref] = useCountUp(numericValue);
  return (
    <div ref={ref} className="text-center bg-white/10 border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all duration-300">
      <div className="w-11 h-11 mx-auto mb-3 bg-white/20 rounded-xl flex items-center justify-center">
        <Icon className="w-5 h-5 text-white" />
      </div>
      <p className="text-3xl md:text-4xl font-bold text-white">{count.toLocaleString()}{suffix}</p>
      <p className="text-emerald-100 text-sm mt-1">{label}</p>
    </div>
  );
}

export default function HomePage() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [videoModal, setVideoModal] = useState(false);
  
  const [rendementCount, setRendementCount] = useState(0);
  const [creditsCount, setCreditsCount] = useState(0);
  const [farmersCount, setFarmersCount] = useState(0);
  const [rendementStarted, setRendementStarted] = useState(false);
  const [creditsStarted, setCreditsStarted] = useState(false);
  const [farmersStarted, setFarmersStarted] = useState(false);
  const rendementRef = useRef(null);
  const creditsRef = useRef(null);
  const farmersRef = useRef(null);

  useEffect(() => {
    const observer1 = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setRendementStarted(true); observer1.disconnect(); }
    }, { threshold: 0.3 });
    if (rendementRef.current) observer1.observe(rendementRef.current);
    return () => observer1.disconnect();
  }, []);

  useEffect(() => {
    const observer2 = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setCreditsStarted(true); observer2.disconnect(); }
    }, { threshold: 0.3 });
    if (creditsRef.current) observer2.observe(creditsRef.current);
    return () => observer2.disconnect();
  }, []);

  useEffect(() => {
    const observer3 = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setFarmersStarted(true); observer3.disconnect(); }
    }, { threshold: 0.3 });
    if (farmersRef.current) observer3.observe(farmersRef.current);
    return () => observer3.disconnect();
  }, []);

  useEffect(() => {
    if (!rendementStarted) return;
    let start = 0;
    const target = 45;
    const step = target / (2000 / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setRendementCount(target); clearInterval(timer); }
      else setRendementCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [rendementStarted]);

  useEffect(() => {
    if (!creditsStarted) return;
    let start = 0;
    const target = 98;
    const step = target / (2000 / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCreditsCount(target); clearInterval(timer); }
      else setCreditsCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [creditsStarted]);

  useEffect(() => {
    if (!farmersStarted) return;
    let start = 0;
    const target = 5000;
    const step = target / (2000 / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setFarmersCount(target); clearInterval(timer); }
      else setFarmersCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [farmersStarted]);

  const slideshowImages = [
    { src: "/images/agri1.jpg", alt: "Agriculture", title: "Champ de maïs",     tag: "Céréales"   },
    { src: "/images/agri2.jpg", alt: "Agriculture", title: "Récolte abondante", tag: "Récolte"     },
    { src: "/images/mais.jpg",  alt: "Maïs",        title: "Maïs bio",          tag: "Bio"         },
    { src: "/images/riz.jpg",   alt: "Riz",          title: "Riz local",         tag: "Local"       },
    { src: "/images/tomate.jpg",alt: "Tomate",       title: "Tomate fraîche",    tag: "Maraîchage"  },
  ];

  useEffect(() => {
    const id = setInterval(() => setCurrentImageIndex(p => (p + 1) % slideshowImages.length), 4500);
    return () => clearInterval(id);
  }, []);

  const nextImage = () => setCurrentImageIndex(p => (p + 1) % slideshowImages.length);
  const prevImage = () => setCurrentImageIndex(p => (p - 1 + slideshowImages.length) % slideshowImages.length);

  const stats = [
    { value: "5000", suffix: "+",     label: "Agriculteurs actifs",    icon: Users            },
    { value: "50",   suffix: "M+",    label: "FCFA distribués",        icon: CircleDollarSign },
    { value: "98",   suffix: "%",     label: "Taux de satisfaction",   icon: Star             },
    { value: "12",   suffix: " dép.", label: "Départements couverts",  icon: Map              },
  ];

  const services = [
    { icon: CreditCard,    title: "Micro-crédit Agricole",  description: "Financements sur mesure avec des taux adaptés à la saison agricole, sans garantie bancaire.",           color: "from-emerald-500 to-teal-500",  tag: "Populaire",  link: "/micro-credit",   features: ["Remboursement flexible", "Taux compétitifs", "Réponse 48h"]          },
    { icon: Calendar,      title: "Calendrier de Semis",    description: "Planifiez vos cultures avec notre calendrier basé sur la météo locale et les données de terrain.",       color: "from-blue-500 to-cyan-500",     tag: "IA intégré", link: "/conseils-semis", features: ["Alertes météo", "Variétés adaptées", "Suivi parcelles"]             },
    { icon: Handshake,     title: "Mise en Relation",       description: "Connectez-vous directement aux acheteurs, grossistes et exportateurs pour vendre au meilleur prix.",     color: "from-purple-500 to-pink-500",   tag: "Nouveau",    link: "/offres",          features: ["500+ acheteurs", "Négociation directe", "Contrats sécurisés"]      },
    { icon: GraduationCap, title: "Formation & Coaching",   description: "Apprenez les techniques agro-écologiques modernes avec nos experts locaux et internationaux.",           color: "from-orange-500 to-red-500",    tag: "Certifiant", link: "/formation",       features: ["Modules vidéo", "Ateliers terrain", "Certificats"]                  },
    { icon: Tractor,       title: "Mécanisation Agricole",  description: "Louez ou achetez des équipements agricoles modernes à prix accessibles sur la plateforme.",             color: "from-teal-500 to-green-500",    tag: "",           link: "#",                features: ["Tracteurs, moissonneuses", "Maintenance incluse", "Livraison"]       },
    { icon: CheckCircle,   title: "Assurance Récolte",      description: "Protégez votre exploitation contre les aléas climatiques et les pertes de récoltes imprévues.",          color: "from-indigo-500 to-purple-500", tag: "",           link: "#",                features: ["Couverture complète", "Déclaration en ligne", "Indemnisation rapide"] },
  ];

  const avantages = [
    { icon: Zap,         title: "Rapide & Simple",    description: "Inscription en 5 min, réponse crédit sous 48h",           color: "text-yellow-500", bg: "bg-yellow-50 dark:bg-yellow-900/20"   },
    { icon: CheckCircle, title: "100% Sécurisé",      description: "Transactions protégées, données cryptées",                color: "text-emerald-500",bg: "bg-emerald-50 dark:bg-emerald-900/20" },
    { icon: Users,       title: "Communauté Active",  description: "5 000+ agriculteurs qui s'entraident chaque jour",        color: "text-blue-500",   bg: "bg-blue-50 dark:bg-blue-900/20"       },
    { icon: BadgeCheck,  title: "Qualité Certifiée",  description: "Produits et partenaires vérifiés sur le terrain",         color: "text-purple-500", bg: "bg-purple-50 dark:bg-purple-900/20"   },
    { icon: Headphones,  title: "Support 24/7",       description: "Équipe disponible par téléphone, WhatsApp ou chat",       color: "text-pink-500",   bg: "bg-pink-50 dark:bg-pink-900/20"       },
    { icon: Map,         title: "Présence Nationale", description: "Agents et partenaires dans les 12 départements du Bénin", color: "text-teal-500",   bg: "bg-teal-50 dark:bg-teal-900/20"       },
  ];

  const process = [
    { step: "01", icon: BookOpen,   title: "Inscrivez-vous",        description: "Créez votre profil en 5 minutes avec votre numéro de téléphone."           },
    { step: "02", icon: Target,     title: "Choisissez un service", description: "Crédit, mise en marché, formation — sélectionnez votre besoin."             },
    { step: "03", icon: Layers,     title: "Recevez votre offre",   description: "Nos experts personnalisent la solution adaptée à votre exploitation."       },
    { step: "04", icon: TrendingUp, title: "Développez votre ferme",description: "Accédez aux ressources, suivez vos performances, augmentez vos revenus."   },
  ];

  const produits = [
    { icon: Wheat,        label: "Céréales",         count: "1 240 offres", color: "from-yellow-400 to-amber-500"  },
    { icon: Leaf,         label: "Légumes",           count: "890 offres",   color: "from-green-400 to-emerald-500" },
    { icon: Banana,       label: "Fruits",            count: "670 offres",   color: "from-orange-400 to-yellow-500" },
    { icon: TreePine,     label: "Cultures pérennes", count: "340 offres",   color: "from-teal-400 to-green-600"    },
    { icon: Droplets,     label: "Maraîchage",        count: "520 offres",   color: "from-cyan-400 to-blue-500"     },
    { icon: FlaskConical, label: "Intrants bio",      count: "210 offres",   color: "from-purple-400 to-indigo-500" },
  ];

  const temoignages = [
    { name: "Jean Kouassi", role: "Producteur de maïs, Parakou", content: "Grâce au micro-crédit Glégbé, j'ai pu acheter une motopompe et tripler ma production en une saison.", avatar: "👨‍🌾", note: 5, gain: "+180% revenus"      },
    { name: "Marie Soglo",  role: "Maraîchère, Cotonou",         content: "Je vends maintenant directement à 3 supermarchés grâce à la mise en relation. Mes marges ont explosé.", avatar: "👩‍🌾", note: 5, gain: "+60% marge"         },
    { name: "Paul Dossou",  role: "Riziculteur, Glazoué",        content: "La formation sur les nouvelles variétés de riz m'a permis d'éviter deux mauvaises récoltes cette année.", avatar: "👨‍🌾", note: 5, gain: "2 récoltes sauvées" },
  ];

  const partenaires = [
    { name: "FAO", flag: "🇺🇳", color: "from-green-600 to-emerald-600", bg: "bg-green-50 dark:bg-green-950/30" },
    { name: "USAID", flag: "🇺🇸", color: "from-blue-600 to-cyan-600", bg: "bg-blue-50 dark:bg-blue-950/30" },
    { name: "AFD", flag: "🇫🇷", color: "from-blue-700 to-indigo-700", bg: "bg-blue-50 dark:bg-blue-950/30" },
    { name: "PNUD", flag: "🇺🇳", color: "from-emerald-600 to-teal-600", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
    { name: "IFAD", flag: "🇺🇳", color: "from-green-500 to-lime-600", bg: "bg-green-50 dark:bg-green-950/30" },
    { name: "GIZ", flag: "🇩🇪", color: "from-yellow-600 to-amber-600", bg: "bg-yellow-50 dark:bg-yellow-950/30" },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 overflow-x-hidden">

      {/* ══════════════════════════════════════════════
          HERO 
      ══════════════════════════════════════════════ */}
      <section className="relative bg-white dark:bg-gray-950 min-h-screen flex items-center pt-8 lg:pt-12 pb-12 lg:pb-16 overflow-hidden">

        <div className="absolute top-0 right-0 w-[520px] h-[520px] bg-emerald-50 dark:bg-emerald-950/40 rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">

            {/* Texte à gauche */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-[1.1] tracking-tight mb-5">
                L'agriculture béninoise,{' '}
                <span className="text-emerald-600 dark:text-emerald-400">
                  enfin connectée
                </span>
              </h1>

              <p className="text-base sm:text-lg text-gray-500 dark:text-gray-400 leading-relaxed mb-8 max-w-lg">
                Glégbé connecte les agriculteurs béninois aux marchés, au micro-crédit
                et aux formations pour développer leurs revenus durablement.
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-8">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold text-sm transition-colors duration-200 shadow-sm shadow-emerald-500/20"
                >
                  Commencer gratuitement
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  onClick={() => setVideoModal(true)}
                  className="inline-flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 font-semibold text-sm transition-colors duration-200"
                >
                  <span className="w-8 h-8 bg-gray-100 dark:bg-gray-800 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 rounded-full flex items-center justify-center transition-colors">
                    <Play className="w-3 h-3 fill-current ml-0.5" />
                  </span>
                  Voir la démo
                </button>
              </div>

              {/* Preuve sociale améliorée - visible sans scroll */}
              <motion.div
                ref={farmersRef}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-5 pt-6 border-t border-gray-100 dark:border-gray-800"
              >
                {/* Avatars avec badge */}
                <div className="relative">
                  <div className="flex -space-x-2">
                    <div className="w-10 h-10 rounded-full border-2 border-white dark:border-gray-950 bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-base shadow-md">👨‍🌾</div>
                    <div className="w-10 h-10 rounded-full border-2 border-white dark:border-gray-950 bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-base shadow-md">👩‍🌾</div>
                    <div className="w-10 h-10 rounded-full border-2 border-white dark:border-gray-950 bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-base shadow-md">👨‍🌾</div>
                    <div className="w-10 h-10 rounded-full border-2 border-white dark:border-gray-950 bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-base shadow-md">👩‍🌾</div>
                    <div className="w-10 h-10 rounded-full border-2 border-white dark:border-gray-950 bg-emerald-600 flex items-center justify-center text-white text-[10px] font-bold shadow-md shadow-emerald-500/30">
                      <UserCheck className="w-4 h-4" />
                    </div>
                  </div>
                  {/* Badge animé */}
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-gray-950"
                  />
                </div>

                {/* Texte avec compteur dynamique */}
                <div>
                  <div className="flex items-center gap-1 mb-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                    ))}
                    <span className="text-xs font-semibold text-gray-500 ml-1">(4.9/5)</span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-xl font-bold text-gray-900 dark:text-white">
                      {farmersCount.toLocaleString()}
                    </span>
                    <span className="text-sm font-semibold text-emerald-600">+</span>
                    <span className="text-sm text-gray-600 dark:text-gray-400">agriculteurs nous font confiance</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5">Communauté active et engagée</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Image à droite */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
              className="relative flex justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-md">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-xl shadow-gray-200/60 dark:shadow-black/40">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentImageIndex}
                      src={slideshowImages[currentImageIndex].src}
                      alt={slideshowImages[currentImageIndex].alt}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5 }}
                      className="w-full h-full object-cover"
                    />
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center gap-1 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm text-emerald-700 dark:text-emerald-300 text-xs font-semibold px-2.5 py-1 rounded-lg">
                      <Leaf className="w-2.5 h-2.5" />
                      {slideshowImages[currentImageIndex].tag}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3">
                    <p className="text-white text-xs font-medium drop-shadow">
                      {slideshowImages[currentImageIndex].title}
                    </p>
                  </div>

                  <button onClick={prevImage} className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 bg-white/80 hover:bg-white dark:bg-gray-800/80 dark:hover:bg-gray-800 rounded-lg flex items-center justify-center text-gray-700 dark:text-gray-200 transition-colors shadow-sm">
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={nextImage} className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 bg-white/80 hover:bg-white dark:bg-gray-800/80 dark:hover:bg-gray-800 rounded-lg flex items-center justify-center text-gray-700 dark:text-gray-200 transition-colors shadow-sm">
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex justify-center gap-1.5 mt-3">
                  {slideshowImages.map((_, i) => (
                    <button key={i} onClick={() => setCurrentImageIndex(i)}
                      className={`rounded-full transition-all duration-300 ${i === currentImageIndex ? 'w-4 h-1.5 bg-emerald-600' : 'w-1.5 h-1.5 bg-gray-300 dark:bg-gray-600'}`}
                    />
                  ))}
                </div>

                <motion.div
                  ref={rendementRef}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
                  className="absolute -bottom-4 -left-5 bg-white dark:bg-gray-800 rounded-xl px-3 py-2 shadow-lg border border-gray-100 dark:border-gray-700 flex items-center gap-2"
                >
                  <div className="w-8 h-8 bg-emerald-50 dark:bg-emerald-900/40 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 leading-none mb-0.5">Rendement moyen</p>
                    <p className="text-base font-bold text-gray-900 dark:text-white leading-none">+{rendementCount}%</p>
                  </div>
                </motion.div>

                <motion.div
                  ref={creditsRef}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}
                  className="absolute -top-4 -right-5 bg-white dark:bg-gray-800 rounded-xl px-3 py-2 shadow-lg border border-gray-100 dark:border-gray-700 flex items-center gap-2"
                >
                  <div className="w-8 h-8 bg-blue-50 dark:bg-blue-900/40 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-3.5 h-3.5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 leading-none mb-0.5">Crédits approuvés</p>
                    <p className="text-base font-bold text-gray-900 dark:text-white leading-none">{creditsCount}%</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ══════════════════════ FIN HERO ══════════════════════ */}

      {/* ── Stats ── */}
      <section className="py-20 bg-gradient-to-br from-emerald-700 via-teal-600 to-green-700 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-white">Glégbé en chiffres</h2>
            <p className="text-emerald-200 text-sm mt-1">Des résultats concrets pour les agriculteurs</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {stats.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <StatCard {...s} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Catégories Marketplace ── */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 bg-emerald-100 dark:bg-emerald-900/30 px-4 py-2 rounded-full mb-4">
                <Boxes className="w-4 h-4 text-emerald-600" />
                <span className="text-sm font-semibold text-emerald-600">Marketplace</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Explorez nos catégories</h2>
              <p className="text-gray-500 mt-2">Des milliers d'offres de produits agricoles disponibles</p>
            </div>
            <Link to="/offres" className="inline-flex items-center gap-2 text-emerald-600 font-semibold hover:gap-3 transition-all">
              Voir toutes les offres <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {produits.map((p, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} whileHover={{ y: -5 }} className="cursor-pointer">
                <div className="bg-gray-50 dark:bg-gray-800 hover:bg-white dark:hover:bg-gray-700 rounded-2xl p-5 text-center transition-all duration-300 shadow-sm hover:shadow-lg border border-gray-100 dark:border-gray-700">
                  <div className={`w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center shadow`}>
                    <p.icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="font-bold text-gray-900 dark:text-white text-sm">{p.label}</p>
                  <p className="text-xs text-gray-400 mt-1">{p.count}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-emerald-100 dark:bg-emerald-900/30 px-4 py-2 rounded-full mb-4">
              <Sprout className="w-4 h-4 text-emerald-600" />
              <span className="text-sm font-semibold text-emerald-600">Nos services</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">Des solutions complètes</h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">Tout ce dont vous avez besoin pour faire prospérer votre exploitation agricole</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -6 }}
                className="group bg-white dark:bg-gray-800 rounded-3xl p-7 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 relative overflow-hidden">
                {s.tag && (
                  <span className="absolute top-5 right-5 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 text-xs font-bold px-3 py-1 rounded-full">{s.tag}</span>
                )}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-5 shadow-md group-hover:scale-110 group-hover:rotate-2 transition-all duration-300`}>
                  <s.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{s.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-5 leading-relaxed">{s.description}</p>
                <ul className="space-y-1.5 mb-6">
                  {s.features.map((f, fi) => (
                    <li key={fi} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />{f}
                    </li>
                  ))}
                </ul>
                <Link to={s.link} className="inline-flex items-center gap-1 text-emerald-600 text-sm font-semibold hover:gap-2 transition-all">
                  Découvrir <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Comment ça marche ── */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900/30 px-4 py-2 rounded-full mb-4">
              <Target className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-semibold text-blue-600">Comment ça marche</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">4 étapes simples</h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">Commencez à bénéficier de Glégbé en moins de 10 minutes</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-emerald-200 via-teal-300 to-emerald-200 dark:from-emerald-800 dark:to-emerald-800" />
            {process.map((p, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="text-center relative">
                <div className="relative w-20 h-20 mx-auto mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/25 rotate-3">
                    <p.icon className="w-8 h-8 text-white" />
                  </div>
                  <span className="absolute -top-2.5 -right-2.5 w-7 h-7 bg-white dark:bg-gray-900 border-2 border-emerald-500 rounded-full flex items-center justify-center text-[10px] font-bold text-emerald-600">{p.step}</span>
                </div>
                <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2">{p.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{p.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pourquoi nous ── */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="inline-flex items-center gap-2 bg-emerald-100 dark:bg-emerald-900/30 px-4 py-2 rounded-full mb-5">
                <Heart className="w-4 h-4 text-emerald-600" />
                <span className="text-sm font-semibold text-emerald-600">Pourquoi Glégbé ?</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
                Une plateforme construite<br />
                <span className="text-emerald-600">par et pour les agriculteurs</span>
              </h2>
              <p className="text-gray-500 dark:text-gray-400 mb-8 leading-relaxed">
                Nous avons rencontré plus de 2 000 agriculteurs dans tout le Bénin pour comprendre leurs défis réels. Glégbé est la réponse technologique à ces enjeux du quotidien.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {avantages.map((a, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                    className={`flex items-start gap-3 p-4 ${a.bg} rounded-2xl`}>
                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-gray-800 flex items-center justify-center shadow-sm flex-shrink-0">
                      <a.icon className={`w-5 h-5 ${a.color}`} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white text-sm">{a.title}</h4>
                      <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{a.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img src="/images/agri2.jpg" alt="Agriculture" className="w-full h-[480px] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: "Rendement",    value: "+45%", icon: TrendingUp       },
                      { label: "Revenus",      value: "+60%", icon: CircleDollarSign },
                      { label: "Agriculteurs", value: "5K+",  icon: Users            },
                    ].map((s, i) => (
                      <div key={i} className="bg-white/15 backdrop-blur-md rounded-xl p-3 text-center border border-white/20">
                        <s.icon className="w-4 h-4 text-white mx-auto mb-1 opacity-80" />
                        <p className="text-lg font-bold text-white">{s.value}</p>
                        <p className="text-xs text-white/70">{s.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="absolute -top-5 -right-5 bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-xl border border-gray-100 dark:border-gray-700">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl flex items-center justify-center">
                    <Award className="w-5 h-5 text-yellow-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Certifié par</p>
                    <p className="text-sm font-bold text-gray-900 dark:text-white">FAO & USAID</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Partenaires ── */}
      <section className="py-16 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-emerald-100 dark:bg-emerald-900/30 px-4 py-2 rounded-full mb-4">
              <Globe className="w-4 h-4 text-emerald-600" />
              <span className="text-sm font-semibold text-emerald-600">Ils nous accompagnent</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">Nos partenaires institutionnels</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-2">Des organisations internationales engagées à nos côtés</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
            {partenaires.map((p, index) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, type: "spring", stiffness: 300 }}
                whileHover={{ y: -6, scale: 1.05 }}
                className="group"
              >
                <div className={`flex items-center gap-3 px-6 py-3 ${p.bg} rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer`}>
                  <span className="text-2xl">{p.flag}</span>
                  <span className={`text-base font-bold bg-gradient-to-r ${p.color} bg-clip-text text-transparent group-hover:opacity-80 transition-all`}>
                    {p.name}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="relative mt-12">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200 dark:border-gray-800"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white dark:bg-gray-950 px-4 text-xs text-gray-400">Partenariat de confiance</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Témoignages ── */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-yellow-100 dark:bg-yellow-900/30 px-4 py-2 rounded-full mb-4">
              <MessageCircle className="w-4 h-4 text-yellow-600" />
              <span className="text-sm font-semibold text-yellow-600">Témoignages</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">Ils ont transformé leur exploitation</h2>
            <p className="text-gray-500 dark:text-gray-400">Des vrais résultats, des vrais agriculteurs béninois</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {temoignages.map((t, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="group bg-white dark:bg-gray-800 rounded-3xl p-7 hover:bg-white dark:hover:bg-gray-700 hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 relative overflow-hidden">
                <span className="absolute top-4 right-5 text-6xl font-black text-emerald-100 dark:text-emerald-900/50 leading-none select-none">"</span>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} className={`w-3.5 h-3.5 ${j < t.note ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />)}
                </div>
                <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-6 relative z-10">{t.content}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center text-xl shadow">{t.avatar}</div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white text-sm">{t.name}</h4>
                      <p className="text-xs text-gray-500">{t.role}</p>
                    </div>
                  </div>
                  <span className="bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 text-xs font-bold px-3 py-1.5 rounded-full">{t.gain}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact rapide ── */}
      <section className="py-14 bg-white dark:bg-gray-950 border-y border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { icon: Phone,  title: "Appelez-nous",  info: "+229 97 00 00 00",  sub: "Lun–Sam, 7h–19h",  color: "text-emerald-600", bg: "bg-emerald-50 dark:bg-emerald-900/20" },
              { icon: Mail,   title: "Écrivez-nous",  info: "contact@glegbe.bj", sub: "Réponse sous 24h", color: "text-blue-600",    bg: "bg-blue-50 dark:bg-blue-900/20"       },
              { icon: MapPin, title: "Rendez-vous",   info: "Cotonou, Bénin",    sub: "12 départements",  color: "text-purple-600",  bg: "bg-purple-50 dark:bg-purple-900/20"   },
            ].map((c, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className={`flex items-center gap-5 p-6 ${c.bg} rounded-2xl`}>
                <div className="w-12 h-12 bg-white dark:bg-gray-800 rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
                  <c.icon className={`w-5 h-5 ${c.color}`} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">{c.title}</p>
                  <p className="font-bold text-gray-900 dark:text-white">{c.info}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{c.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA final ── */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-br from-emerald-700 via-teal-700 to-green-800">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="inline-flex items-center gap-2 bg-white/20 border border-white/30 px-4 py-2 rounded-full mb-6">
              <Zap className="w-4 h-4 text-yellow-300" />
              <span className="text-sm font-semibold text-white">Inscription gratuite · Sans engagement</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
              Prêt à développer<br />votre exploitation ?
            </h2>
            <p className="text-emerald-100 text-lg mb-10 max-w-xl mx-auto">
              Rejoignez 5 000+ agriculteurs qui utilisent Glégbé pour augmenter leurs revenus et sécuriser leurs récoltes.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/register"
                className="group inline-flex items-center gap-2 px-10 py-4 bg-white text-emerald-700 rounded-xl font-bold text-base hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
                Créer mon compte gratuitement
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/a-propos"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 border border-white/30 text-white rounded-xl font-semibold text-base hover:bg-white/20 transition-all duration-300">
                En savoir plus
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Modal vidéo */}
      <AnimatePresence>
        {videoModal && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setVideoModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }}
              className="bg-white dark:bg-gray-900 rounded-2xl p-8 max-w-md w-full text-center shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-900/40 rounded-full flex items-center justify-center mx-auto mb-4">
                <Play className="w-6 h-6 text-emerald-600 fill-emerald-600 ml-0.5" />
              </div>
              <h3 className="text-gray-900 dark:text-white font-bold text-lg mb-2">Démo Glégbé</h3>
              <p className="text-gray-500 text-sm mb-5">La vidéo de présentation sera disponible très prochainement.</p>
              <button onClick={() => setVideoModal(false)} className="px-6 py-2.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                Fermer
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
