import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { 
  HelpCircle, Search, ChevronDown, ChevronUp,
  MessageCircle, Phone, Mail, FileText, 
  Shield, CreditCard, Truck, User,
  CheckCircle, AlertCircle, BookOpen, Video
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Aide() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openFaq, setOpenFaq] = useState(null);

  const categories = [
    { icon: User, title: "Compte et profil", color: "from-blue-500 to-cyan-500", count: 4 },
    { icon: CreditCard, title: "Paiements", color: "from-emerald-500 to-teal-500", count: 3 },
    { icon: Truck, title: "Commandes", color: "from-orange-500 to-red-500", count: 4 },
    { icon: Shield, title: "Sécurité", color: "from-purple-500 to-pink-500", count: 2 },
  ];

  const faqs = [
    {
      id: 1,
      question: "Comment créer un compte sur AgroTrust ?",
      answer: "Pour créer un compte, cliquez sur 'Inscription' en haut à droite. Remplissez le formulaire avec vos informations personnelles, choisissez votre rôle (agriculteur ou acheteur), puis validez. Vous recevrez un email de confirmation.",
      category: "Compte"
    },
    {
      id: 2,
      question: "Comment passer une commande ?",
      answer: "Parcourez les offres disponibles, sélectionnez le produit qui vous intéresse, choisissez la quantité, puis cliquez sur 'Commander'. Suivez les étapes de validation et de paiement.",
      category: "Commandes"
    },
    {
      id: 3,
      question: "Comment fonctionne le micro-crédit ?",
      answer: "Le micro-crédit est accessible aux agriculteurs certifiés. Vous pouvez simuler votre prêt, choisir le montant et la durée, puis faire une demande. Notre équipe étudie votre dossier sous 48h.",
      category: "Finance"
    },
    {
      id: 4,
      question: "Comment contacter un vendeur ?",
      answer: "Sur chaque offre, vous trouverez un bouton 'Contacter'. Cliquez dessus pour envoyer un message directement au vendeur. Vous recevrez sa réponse dans votre messagerie.",
      category: "Commandes"
    },
    {
      id: 5,
      question: "Que faire en cas de litige ?",
      answer: "En cas de litige, contactez notre support via la page 'Support' ou par email à support@agrotrust.bj. Notre équipe intervient dans les 24h pour trouver une solution.",
      category: "Support"
    },
    {
      id: 6,
      question: "Comment obtenir une certification ?",
      answer: "Pour être certifié, vous devez suivre nos formations en ligne et passer une évaluation. Une fois certifié, vous bénéficiez de taux préférentiels pour le micro-crédit.",
      category: "Compte"
    }
  ];

  const filteredFaqs = faqs.filter(faq =>
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleFaq = (id) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* En-tête */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-emerald-100 dark:bg-emerald-900/30 px-4 py-2 rounded-full mb-4">
            <HelpCircle className="w-4 h-4 text-emerald-600" />
            <span className="text-sm font-medium text-emerald-600">Centre d'aide</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            Comment pouvons-nous vous aider ?
          </h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Retrouvez toutes les réponses à vos questions
          </p>
        </div>

        {/* Barre de recherche */}
        <div className="max-w-xl mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher une question..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Catégories */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {categories.map((cat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-xl p-4 text-center shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${cat.color} flex items-center justify-center mx-auto mb-3`}>
                <cat.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{cat.title}</h3>
              <p className="text-xs text-gray-500 mt-1">{cat.count} articles</p>
            </motion.div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden mb-10">
          <div className="p-6 border-b border-gray-100 dark:border-gray-700">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Foire aux questions</h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Les questions les plus fréquentes</p>
          </div>
          
          <div className="divide-y divide-gray-100 dark:divide-gray-700">
            {filteredFaqs.length === 0 ? (
              <div className="p-8 text-center">
                <AlertCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">Aucun résultat trouvé</p>
                <p className="text-sm text-gray-400 mt-1">Essayez d'autres mots-clés</p>
              </div>
            ) : (
              filteredFaqs.map((faq) => (
                <div key={faq.id} className="border-b border-gray-100 dark:border-gray-700 last:border-0">
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700/50 transition"
                  >
                    <span className="font-medium text-gray-900 dark:text-white pr-4">
                      {faq.question}
                    </span>
                    {openFaq === faq.id ? (
                      <ChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    )}
                  </button>
                  <AnimatePresence>
                    {openFaq === faq.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="px-6 pb-4"
                      >
                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                          {faq.answer}
                        </p>
                        <div className="mt-3 pt-2">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded-full text-xs text-gray-600 dark:text-gray-400">
                            {faq.category}
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Contact Support */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-6 text-center text-white">
          <h3 className="text-xl font-bold mb-2">Vous n'avez pas trouvé votre réponse ?</h3>
          <p className="text-emerald-100 mb-4">Notre équipe est là pour vous aider</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/support" className="inline-flex items-center gap-2 px-4 py-2 bg-white text-emerald-700 rounded-lg text-sm font-medium hover:shadow-lg transition">
              <MessageCircle className="w-4 h-4" />
              Support en ligne
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-lg text-sm font-medium hover:bg-white/30 transition">
              <Mail className="w-4 h-4" />
              Nous écrire
            </Link>
          </div>
        </div>

        {/* Ressources utiles */}
        <div className="mt-10">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white text-center mb-4">Ressources utiles</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/guide" className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 rounded-lg text-sm text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:shadow-md transition">
              <BookOpen className="w-4 h-4" />
              Guide d'utilisation
            </Link>
            <Link to="/tutoriels" className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 rounded-lg text-sm text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:shadow-md transition">
              <Video className="w-4 h-4" />
              Tutoriels vidéo
            </Link>
            <Link to="/faq" className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 rounded-lg text-sm text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:shadow-md transition">
              <FileText className="w-4 h-4" />
              Documentation
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
