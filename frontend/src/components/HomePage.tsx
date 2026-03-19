import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
      {/* Header */}
      <header className="w-full px-4 sm:px-6 lg:px-8 py-6">
        <nav className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-4 bg-white/80 backdrop-blur-xl border border-green-100 rounded-2xl px-6 py-4 shadow-lg shadow-green-100/50">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl flex items-center justify-center">
              <span className="text-white text-xl">🌿</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-green-700 to-emerald-600 bg-clip-text text-transparent">
              AgriShield AI
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
            <a href="#features" className="hover:text-green-600 transition-colors">Features</a>
            <a href="#workflow" className="hover:text-green-600 transition-colors">Workflow</a>
            <a href="#faq" className="hover:text-green-600 transition-colors">FAQ</a>
          </div>
          
          <div className="flex items-center gap-3">
            <Link 
              to="/login" 
              className="px-5 py-2.5 text-sm font-semibold text-gray-700 hover:text-green-700 transition-colors"
            >
              Log in
            </Link>
            <Link 
              to="/signup" 
              className="px-5 py-2.5 bg-gradient-to-r from-green-600 to-emerald-600 text-white text-sm font-semibold rounded-xl hover:shadow-lg hover:shadow-green-500/30 transform hover:-translate-y-0.5 transition-all"
            >
              Sign up
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-block">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 text-sm font-semibold rounded-full">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Smart crop protection suite
              </span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 leading-tight">
              Detect crop disease 
              <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent"> early</span>
            </h1>
            
            <p className="text-xl text-gray-600 leading-relaxed max-w-2xl">
              End-to-end platform for farmers and agronomists: AI-powered image diagnosis, practical recommendations,
              and operation-ready dashboards.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link 
                to="/signup" 
                className="px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white text-lg font-bold rounded-xl hover:shadow-xl hover:shadow-green-500/30 transform hover:-translate-y-1 transition-all inline-flex items-center gap-2"
              >
                Start free
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link 
                to="/login" 
                className="px-8 py-4 bg-white text-gray-700 text-lg font-bold rounded-xl border-2 border-gray-200 hover:border-green-600 hover:text-green-600 transition-all inline-flex items-center gap-2"
              >
                I have an account
              </Link>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-green-600 via-emerald-600 to-teal-600 rounded-3xl p-8 shadow-2xl shadow-green-900/20">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 space-y-4">
              <h3 className="text-2xl font-bold text-white">What you get</h3>
              <ul className="space-y-3 text-white/90">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-green-200 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Disease detection with confidence score</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-green-200 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>LLM-powered treatment & prevention guidance</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-green-200 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>History tracking for field decisions</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-green-200 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Modern dashboard with focused workflows</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-8 shadow-lg shadow-green-100/50 border border-green-100 hover:shadow-xl hover:-translate-y-1 transition-all">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Detection Engine</h3>
            <p className="text-gray-600">Upload leaf images and get top predictions with confidence distribution.</p>
          </div>
          
          <div className="bg-white rounded-2xl p-8 shadow-lg shadow-green-100/50 border border-green-100 hover:shadow-xl hover:-translate-y-1 transition-all">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Recommendation Copilot</h3>
            <p className="text-gray-600">Actionable intervention strategy generated from disease context using local LLM support.</p>
          </div>
          
          <div className="bg-white rounded-2xl p-8 shadow-lg shadow-green-100/50 border border-green-100 hover:shadow-xl hover:-translate-y-1 transition-all">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Operations Dashboard</h3>
            <p className="text-gray-600">Review detection records, monitor trends, and organize agronomy response quickly.</p>
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section id="workflow" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-3xl p-12 shadow-xl shadow-green-100/50 border border-green-100">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">How it works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="relative">
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <span className="text-2xl font-black text-white">01</span>
                </div>
              </div>
              <p className="text-center text-gray-700 font-medium">Create account and open dashboard</p>
            </div>
            
            <div className="relative">
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <span className="text-2xl font-black text-white">02</span>
                </div>
              </div>
              <p className="text-center text-gray-700 font-medium">Upload leaf image and run analysis</p>
            </div>
            
            <div className="relative">
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <span className="text-2xl font-black text-white">03</span>
                </div>
              </div>
              <p className="text-center text-gray-700 font-medium">Review recommendation and apply treatment plan</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-4xl font-bold text-gray-900 mb-8">Frequently asked</h2>
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-6 shadow-lg shadow-green-100/50 border border-green-100">
            <h4 className="text-lg font-bold text-gray-900 mb-2">Can this work with local AI models?</h4>
            <p className="text-gray-600">Yes. The recommendation service can run with local Ollama models like llama3.</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg shadow-green-100/50 border border-green-100">
            <h4 className="text-lg font-bold text-gray-900 mb-2">Is this useful for field teams?</h4>
            <p className="text-gray-600">Yes. Teams can use the dashboard and recent records to support day-to-day treatment decisions.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="mx-auto max-w-7xl bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-12 shadow-2xl">
          <div className="grid md:grid-cols-3 gap-8 text-white">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                  <span className="text-white text-xl">🌿</span>
                </div>
                <h4 className="text-xl font-bold">AgriShield AI</h4>
              </div>
              <p className="text-gray-400">Crop disease intelligence platform for practical field action.</p>
            </div>
            <div>
              <p className="font-bold mb-4">Product</p>
              <div className="space-y-2">
                <a href="#features" className="block text-gray-400 hover:text-white transition-colors">Features</a>
                <a href="#workflow" className="block text-gray-400 hover:text-white transition-colors">Workflow</a>
              </div>
            </div>
            <div>
              <p className="font-bold mb-4">Access</p>
              <div className="space-y-2">
                <Link to="/login" className="block text-gray-400 hover:text-white transition-colors">Log in</Link>
                <Link to="/signup" className="block text-gray-400 hover:text-white transition-colors">Sign up</Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
