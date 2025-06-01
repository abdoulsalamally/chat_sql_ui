import { Link } from 'react-router-dom';
import { MessageSquare, Users, ArrowRight, Github, Twitter, Linkedin, Database, BotMessageSquare } from 'lucide-react';
import { ContactForm, Navbar } from '../components';

export default function LandingPage() {
  return (
    <div className="bg-transparent">
      <Navbar />

      {/* Hero Section - Updated to match working Features section structure */}
      <section className="pt-32 pb-20 px-4 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Talk to Your Database <br />
              <span className="bg-gradient-to-r from-blue-600 to-blue-400 dark:from-blue-500 dark:to-blue-300 bg-clip-text text-transparent">
                Like a Human
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              Transform your database interactions with natural language queries.
              Get insights faster, easier, and more intuitively than ever before.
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
                Try It Now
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
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Why Choose Agentic SQL?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-4">
                <MessageSquare className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Natural Language Queries</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Ask questions in plain English and get your answers instantly. No SQL knowledge required.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mb-4">
                <Database className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Smart Data Analysis</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Get intelligent insights and visualizations from your data automatically.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Team Friendly</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Perfect for teams of all technical levels. Democratize data access in your organization.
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
                Powerful Features for Data Analysis
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400"></div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                      Instant Visual Insights
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Automatically generate charts and graphs from your query results.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-green-600 dark:bg-green-400"></div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                      Query Optimization
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      AI-powered query optimization for faster results.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-purple-600 dark:bg-purple-400"></div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                      Export & Share
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Export results in multiple formats and share insights with your team.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gray-900 dark:bg-gray-950 rounded-lg p-8 aspect-video">
              <div className="h-full w-full flex items-center justify-center text-gray-400 dark:text-gray-500 text-sm">
                Product Demo Video
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              Get in Touch
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              Have questions about Agentic SQL? We're here to help! Reach out to our team.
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
              © {new Date().getFullYear()} AgenticSQL. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}