import { Link } from 'react-router-dom';
import { MessageSquare, Users, ArrowRight, Github, Twitter, Linkedin, Database, BotMessageSquare } from 'lucide-react';
import { ContactForm, Navbar } from '../components';
import { useTranslation } from 'react-i18next';

export default function LandingPage() {
  const { t } = useTranslation();

  return (
    <div className="bg-transparent">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              {t('landing.hero.title')} <br />
              <span className="bg-gradient-to-r from-blue-600 to-blue-400 dark:from-blue-500 dark:to-blue-300 bg-clip-text text-transparent">
                {t('landing.hero.subtitle')}
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              {t('landing.hero.description')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/chat"
                className="inline-flex items-center justify-center gap-2 
                  bg-blue-600 dark:bg-blue-700 text-white 
                  px-8 py-3 rounded-lg 
                  hover:bg-blue-700 dark:hover:bg-blue-600 
                  transition-colors text-lg font-medium
                  shadow-lg shadow-blue-500/20 dark:shadow-blue-800/30"
              >
                {t('landing.hero.tryNow')}
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="#features"
                className="inline-flex items-center justify-center gap-2 
                  bg-gray-100 dark:bg-gray-800 
                  text-gray-900 dark:text-white 
                  px-8 py-3 rounded-lg 
                  hover:bg-gray-200 dark:hover:bg-gray-700 
                  transition-colors text-lg font-medium
                  border border-gray-200 dark:border-gray-700"
              >
                {t('landing.hero.learnMore')}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            {t('landing.features.title')}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-4">
                <MessageSquare className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {t('landing.features.naturalLanguage.title')}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {t('landing.features.naturalLanguage.description')}
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mb-4">
                <Database className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {t('landing.features.smartAnalysis.title')}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {t('landing.features.smartAnalysis.description')}
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {t('landing.features.teamFriendly.title')}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {t('landing.features.teamFriendly.description')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Section */}
      <section id="product" className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                {t('landing.product.title')}
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400"></div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                      {t('landing.product.visualInsights.title')}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      {t('landing.product.visualInsights.description')}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-green-600 dark:bg-green-400"></div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                      {t('landing.product.optimization.title')}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      {t('landing.product.optimization.description')}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-purple-600 dark:bg-purple-400"></div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                      {t('landing.product.export.title')}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      {t('landing.product.export.description')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gray-900 dark:bg-gray-950 rounded-lg p-0 aspect-video overflow-hidden flex items-center justify-center">
              <iframe
              width="100%"
              height="100%"
              // src="https://www.youtube.com/embed/lcPc_tiTanQ"
              title={t('landing.product.demoVideo')}
              style={{ border: 0 }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              {t('landing.contact.title')}
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              {t('landing.contact.description')}
            </p>
            <div className="flex justify-center gap-6 mb-12">
              <a href="https://github.com/abdoulsalamally" target='_blank' className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
                <Github className="w-6 h-6" />
              </a>
              <a href="https://x.com/abdoulsalamally" target='_blank' className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="https://www.linkedin.com/in/abdoulsalamally/" target='_blank' className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <Link to="/" className="flex items-center gap-2 group">
              <BotMessageSquare className="w-5 h-5 text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors" />
              <span className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors">
                Agentic SQL
              </span>
            </Link>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {t('landing.footer.copyright', { year: new Date().getFullYear() })}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}