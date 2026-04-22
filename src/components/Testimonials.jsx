import { motion } from 'framer-motion';
import { Star, Quote, Heart, Users, TrendingUp, Shield } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Jean Kouassi",
    role: "Producteur de maïs",
    region: "Zou",
    content: "Grâce à Glégbé, j'ai augmenté ma production de 40% cette année.",
    rating: 5,
    avatar: "👨‍🌾"
  },
  {
    id: 2,
    name: "Marie Soglo",
    role: "Agricultrice",
    region: "Collines",
    content: "J'ai trouvé des acheteurs directement et à un bon prix.",
    rating: 5,
    avatar: "👩‍🌾"
  },
  {
    id: 3,
    name: "Paul Dossou",
    role: "Producteur",
    region: "Atlantique",
    content: "Le service client est réactif et les formations sont très utiles.",
    rating: 4,
    avatar: "👨‍🌾"
  }
];

export default function Testimonials() {
  const stats = [
    { value: "5000+", label: "Agriculteurs", icon: Users },
    { value: "98%", label: "Satisfaction", icon: Star },
    { value: "50M+", label: "FCFA", icon: TrendingUp }
  ];

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* En-tête */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-emerald-100 dark:bg-emerald-900/30 px-3 py-1.5 rounded-full mb-3">
            <Heart className="w-4 h-4 text-emerald-600" />
            <span className="text-sm font-medium text-emerald-600">Ils nous font confiance</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Témoignages
          </h2>
        </div>

        {/* Stats rapides */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <stat.icon className="w-6 h-6 text-emerald-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
              <p className="text-xs text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Témoignages */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-900 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full flex items-center justify-center text-lg">
                  {t.avatar}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{t.name}</h4>
                  <p className="text-xs text-gray-500">{t.role} • {t.region}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-3 h-3 ${i < t.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                ))}
              </div>
              
              <p className="text-gray-600 dark:text-gray-400 text-sm italic">"{t.content}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
