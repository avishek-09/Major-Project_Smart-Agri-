import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
      {/* Header - Premium Navbar */}
      <header className="w-full px-4 sm:px-6 lg:px-8 py-4 sticky top-0 z-50 backdrop-blur-md bg-white/70">
        <nav className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-4 bg-white/60 backdrop-blur-xl border border-green-200 rounded-2xl px-6 py-3 shadow-lg shadow-green-100/40">
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-11 h-11 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-xl flex items-center justify-center shadow-md">
              <span className="text-white text-2xl">🌿</span>
            </div>
            <span className="text-2xl font-black bg-gradient-to-r from-emerald-700 to-teal-600 bg-clip-text text-transparent hidden sm:inline">
              Smart Krishi
            </span>
          </Link>
          
          <div className="hidden lg:flex items-center gap-8 text-sm font-semibold text-gray-700">
            <a href="#features" className="hover:text-emerald-600 transition-colors relative group">
              Features
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-600 group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#workflow" className="hover:text-emerald-600 transition-colors relative group">
              Workflow
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-600 group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#benefits" className="hover:text-emerald-600 transition-colors relative group">
              Benefits
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-600 group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#faq" className="hover:text-emerald-600 transition-colors relative group">
              FAQ
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-600 group-hover:w-full transition-all duration-300"></span>
            </a>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-3">
            <Link 
              to="/login" 
              className="px-4 sm:px-5 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-50 rounded-lg transition-all"
            >
              Sign in
            </Link>
            <Link 
              to="/signup" 
              className="px-4 sm:px-5 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-sm font-bold rounded-lg hover:shadow-lg hover:shadow-emerald-500/40 transform hover:scale-105 transition-all"
            >
              Get Started
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section - Premium */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100/80 text-emerald-700 text-xs font-bold rounded-full border border-emerald-200/50 w-fit">
              <span className="flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-emerald-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              AI-Powered Crop Protection
            </div>
            
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-gray-900 leading-tight tracking-tight">
              Detect Crop Disease
              <span className="block bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent"> Early</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl font-medium">
              Protect your harvest with AI-powered disease detection. Get instant analysis, actionable recommendations, and field-proven solutions in seconds.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link 
                to="/signup" 
                className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-lg font-bold rounded-xl hover:shadow-2xl hover:shadow-emerald-500/40 transform hover:scale-105 transition-all inline-flex items-center justify-center gap-2 group"
              >
                Start Free Trial
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link 
                to="/login" 
                className="px-8 py-4 bg-white text-emerald-700 text-lg font-bold rounded-xl border-2 border-emerald-200 hover:bg-emerald-50 hover:border-emerald-400 transition-all inline-flex items-center justify-center gap-2"
              >
                Sign In
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m5.506-11.407A8.94 8.94 0 0112 20.25a8.94 8.94 0 01-5.753-9.571m11.506 0a9 9 0 10-9 9" />
                </svg>
              </Link>
            </div>

            <div className="pt-4 space-y-3">
              <div className="flex items-center gap-3 text-sm text-gray-700 font-medium">
                <svg className="w-5 h-5 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-700 font-medium">
                <svg className="w-5 h-5 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Start analyzing in 30 seconds</span>
              </div>
            </div>
          </div>
          
          {/* Hero Image/Card */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500/20 via-teal-500/20 to-cyan-500/20 rounded-3xl blur-3xl"></div>
            <div className="relative bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600 rounded-3xl p-8 shadow-2xl border border-white/20 overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20"></div>
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/10 rounded-full -ml-20 -mb-20"></div>
              
              <div className="relative space-y-6">
                <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center text-2xl">🔍</div>
                  <div>
                    <p className="text-sm font-semibold text-white/80">Disease Detection</p>
                    <p className="text-lg font-bold text-white">98.7% Accuracy</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center text-2xl">⚡</div>
                  <div>
                    <p className="text-sm font-semibold text-white/80">Instant Analysis</p>
                    <p className="text-lg font-bold text-white">Results in Seconds</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center text-2xl">💡</div>
                  <div>
                    <p className="text-sm font-semibold text-white/80">Smart Recommendations</p>
                    <p className="text-lg font-bold text-white">AI-Powered Advice</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center text-2xl">📊</div>
                  <div>
                    <p className="text-sm font-semibold text-white/80">Dashboard</p>
                    <p className="text-lg font-bold text-white">Track & Monitor</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Premium */}
      <section id="features" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-4">Powerful Features</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto font-medium">Everything you need to protect your crops and make better farming decisions</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="group bg-white rounded-2xl p-8 shadow-lg shadow-green-100/40 border border-green-100 hover:shadow-2xl hover:shadow-emerald-500/30 hover:border-emerald-200 hover:-translate-y-2 transition-all duration-300">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Smart Detection Engine</h3>
            <p className="text-gray-600 leading-relaxed">Advanced AI model trained on thousands of crop images. Upload a photo and get instant diagnosis with confidence scores.</p>
            <div className="mt-6 pt-6 border-t border-gray-100">
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  Multi-disease detection
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  98.7% accuracy rate
                </li>
              </ul>
            </div>
          </div>
          
          <div className="group bg-white rounded-2xl p-8 shadow-lg shadow-green-100/40 border border-green-100 hover:shadow-2xl hover:shadow-purple-500/30 hover:border-purple-200 hover:-translate-y-2 transition-all duration-300">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">AI Recommendations</h3>
            <p className="text-gray-600 leading-relaxed">Get actionable treatment recommendations powered by AI. Personalized advice based on your crop and detected disease.</p>
            <div className="mt-6 pt-6 border-t border-gray-100">
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                  LLM-powered guidance
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                  Field-tested solutions
                </li>
              </ul>
            </div>
          </div>
          
          <div className="group bg-white rounded-2xl p-8 shadow-lg shadow-green-100/40 border border-green-100 hover:shadow-2xl hover:shadow-orange-500/30 hover:border-orange-200 hover:-translate-y-2 transition-all duration-300">
            <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Smart Dashboard</h3>
            <p className="text-gray-600 leading-relaxed">Track all your detections in one place. Beautiful charts, trends, and insights to help you make better decisions.</p>
            <div className="mt-6 pt-6 border-t border-gray-100">
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                  Real-time tracking
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                  Trend analysis
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section - Premium */}
      <section id="workflow" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-4">Simple 3-Step Process</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto font-medium">Get crop disease insights in minutes, not days</p>
        </div>

        <div className="bg-gradient-to-br from-white via-emerald-50/30 to-white rounded-3xl p-12 shadow-xl shadow-emerald-100/40 border border-emerald-100">
          <div className="grid md:grid-cols-3 gap-8 md:gap-4">
            {/* Step 1 */}
            <div className="relative text-center group">
              <div className="flex items-center justify-center mb-8">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative w-20 h-20 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-2xl group-hover:shadow-emerald-500/40 transition-all group-hover:scale-110">
                    <span className="text-4xl font-black text-white">1</span>
                  </div>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Create Account</h3>
              <p className="text-gray-600 text-lg">Sign up in seconds with your email. No technical knowledge required.</p>
              <div className="mt-4 inline-block px-4 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full">Free Forever</div>
              {/* Connector */}
              <div className="hidden md:block absolute top-20 left-[60%] w-full h-1 bg-gradient-to-r from-emerald-300 to-transparent"></div>
            </div>

            {/* Step 2 */}
            <div className="relative text-center group">
              <div className="flex items-center justify-center mb-8">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative w-20 h-20 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-2xl group-hover:shadow-blue-500/40 transition-all group-hover:scale-110">
                    <span className="text-4xl font-black text-white">2</span>
                  </div>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Upload Image</h3>
              <p className="text-gray-600 text-lg">Take a photo of your crop or leaf. Upload it to our dashboard in one click.</p>
              <div className="mt-4 inline-block px-4 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">Mobile Friendly</div>
              {/* Connector */}
              <div className="hidden md:block absolute top-20 left-[60%] w-full h-1 bg-gradient-to-r from-blue-300 to-transparent"></div>
            </div>

            {/* Step 3 */}
            <div className="relative text-center group">
              <div className="flex items-center justify-center mb-8">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative w-20 h-20 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-2xl group-hover:shadow-purple-500/40 transition-all group-hover:scale-110">
                    <span className="text-4xl font-black text-white">3</span>
                  </div>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Get Results</h3>
              <p className="text-gray-600 text-lg">Receive instant diagnosis, confidence scores, and treatment recommendations.</p>
              <div className="mt-4 inline-block px-4 py-1 bg-purple-100 text-purple-700 text-xs font-bold rounded-full">AI Powered</div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-16 grid md:grid-cols-3 gap-6">
            <div className="bg-white/50 backdrop-blur-sm rounded-xl p-6 border border-gray-200">
              <div className="text-3xl font-black text-emerald-600 mb-2">50K+</div>
              <p className="text-gray-700 font-semibold">Analyses Completed</p>
            </div>
            <div className="bg-white/50 backdrop-blur-sm rounded-xl p-6 border border-gray-200">
              <div className="text-3xl font-black text-emerald-600 mb-2">98.7%</div>
              <p className="text-gray-700 font-semibold">Detection Accuracy</p>
            </div>
            <div className="bg-white/50 backdrop-blur-sm rounded-xl p-6 border border-gray-200">
              <div className="text-3xl font-black text-emerald-600 mb-2">&lt;5s</div>
              <p className="text-gray-700 font-semibold">Average Response Time</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section - New */}
      <section id="benefits" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-4">Why Choose Smart Krishi?</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto font-medium">Trusted by thousands of farmers and agricultural experts</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="flex gap-6 group">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-emerald-100 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Lightning Fast</h3>
              <p className="text-gray-600">Get disease detection results in under 5 seconds. No waiting, no delays.</p>
            </div>
          </div>

          <div className="flex gap-6 group">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-emerald-100 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m7 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Highly Accurate</h3>
              <p className="text-gray-600">98.7% accuracy rate with continuous AI improvement and updates.</p>
            </div>
          </div>

          <div className="flex gap-6 group">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-emerald-100 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Secure & Private</h3>
              <p className="text-gray-600">Your data is encrypted and protected. Works offline with local models.</p>
            </div>
          </div>

          <div className="flex gap-6 group">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-emerald-100 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Easy to Use</h3>
              <p className="text-gray-600">Intuitive interface designed for farmers. No technical skills needed.</p>
            </div>
          </div>

          <div className="flex gap-6 group">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-emerald-100 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Always Free</h3>
              <p className="text-gray-600">Get started completely free. No hidden charges or credit card required.</p>
            </div>
          </div>

          <div className="flex gap-6 group">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-emerald-100 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Expert Support</h3>
              <p className="text-gray-600">Dedicated support team to help you get the best results.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section - Enhanced */}
      <section id="faq" className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-4">Common Questions</h2>
          <p className="text-xl text-gray-600 font-medium">Everything you need to know</p>
        </div>

        <div className="space-y-4">
          <details className="group bg-white rounded-2xl p-6 shadow-lg shadow-green-100/40 border border-green-100 hover:shadow-xl hover:shadow-emerald-500/30 transition-all cursor-pointer">
            <summary className="flex items-center justify-between font-bold text-lg text-gray-900">
              <span>How accurate is the disease detection?</span>
              <span className="group-open:rotate-180 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </span>
            </summary>
            <p className="text-gray-600 mt-4 leading-relaxed">Our AI model achieves 98.7% accuracy on disease detection. It has been trained on thousands of crop images and continuously learns from new data. The confidence score helps you understand how confident the model is about each prediction.</p>
          </details>

          <details className="group bg-white rounded-2xl p-6 shadow-lg shadow-green-100/40 border border-green-100 hover:shadow-xl hover:shadow-emerald-500/30 transition-all cursor-pointer">
            <summary className="flex items-center justify-between font-bold text-lg text-gray-900">
              <span>Is my data safe and private?</span>
              <span className="group-open:rotate-180 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </span>
            </summary>
            <p className="text-gray-600 mt-4 leading-relaxed">Yes. All your data is encrypted and secure. We use industry-standard security protocols. You can also run the detection locally with your own AI models for maximum privacy. We never share your data with third parties.</p>
          </details>

          <details className="group bg-white rounded-2xl p-6 shadow-lg shadow-green-100/40 border border-green-100 hover:shadow-xl hover:shadow-emerald-500/30 transition-all cursor-pointer">
            <summary className="flex items-center justify-between font-bold text-lg text-gray-900">
              <span>Can I use this offline?</span>
              <span className="group-open:rotate-180 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </span>
            </summary>
            <p className="text-gray-600 mt-4 leading-relaxed">Yes! The recommendation service works with local AI models like Ollama (llama3). You can run the detection completely offline on your own hardware for maximum privacy and reliability.</p>
          </details>

          <details className="group bg-white rounded-2xl p-6 shadow-lg shadow-green-100/40 border border-green-100 hover:shadow-xl hover:shadow-emerald-500/30 transition-all cursor-pointer">
            <summary className="flex items-center justify-between font-bold text-lg text-gray-900">
              <span>Is there a mobile app?</span>
              <span className="group-open:rotate-180 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </span>
            </summary>
            <p className="text-gray-600 mt-4 leading-relaxed">Our web app is fully mobile-responsive and works great on phones and tablets. You can use your camera to take photos directly in the app. A native mobile app is on our roadmap for future release.</p>
          </details>

          <details className="group bg-white rounded-2xl p-6 shadow-lg shadow-green-100/40 border border-green-100 hover:shadow-xl hover:shadow-emerald-500/30 transition-all cursor-pointer">
            <summary className="flex items-center justify-between font-bold text-lg text-gray-900">
              <span>Do you offer team licenses?</span>
              <span className="group-open:rotate-180 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </span>
            </summary>
            <p className="text-gray-600 mt-4 leading-relaxed">Yes, we offer team plans for organizations and agricultural enterprises. Multiple users can collaborate and share detection records. Contact us for custom enterprise solutions.</p>
          </details>
        </div>
      </section>

      {/* CTA Section - Before Footer */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600 rounded-3xl p-12 md:p-16 shadow-2xl shadow-emerald-600/40 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-48 -mt-48"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full -ml-48 -mb-48"></div>
          
          <div className="relative text-center space-y-8 max-w-2xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-black text-white">Ready to Protect Your Crops?</h2>
            <p className="text-xl text-white/90 font-medium">Join thousands of farmers using Smart Krishi to detect diseases early and save their harvest.</p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link 
                to="/signup" 
                className="px-8 py-4 bg-white text-emerald-700 text-lg font-bold rounded-xl hover:shadow-xl hover:shadow-white/50 transform hover:scale-105 transition-all inline-flex items-center justify-center gap-2 group"
              >
                Get Started Free
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link 
                to="/login" 
                className="px-8 py-4 bg-white/20 backdrop-blur-sm border-2 border-white text-white text-lg font-bold rounded-xl hover:bg-white/30 transition-all inline-flex items-center justify-center gap-2"
              >
                Already Have Account?
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - Premium */}
      <footer className="w-full px-4 sm:px-6 lg:px-8 py-16 border-t border-gray-200">
        <div className="mx-auto max-w-7xl">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <Link to="/" className="flex items-center gap-2 mb-4 hover:opacity-80 transition-opacity">
                <div className="w-11 h-11 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-xl flex items-center justify-center">
                  <span className="text-white text-2xl">🌿</span>
                </div>
                <span className="text-2xl font-black bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">Smart Krishi</span>
              </Link>
              <p className="text-gray-600 leading-relaxed max-w-xs">AI-powered crop disease detection for farmers and agricultural teams.</p>
              <div className="flex gap-3 mt-6">
                <a href="#" className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-all">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8.29 20v-7.21H5.62v-2.72h2.67V9.46c0-2.64 1.62-4.08 3.97-4.08 1.13 0 2.1.08 2.38.12v2.76h-1.63c-1.28 0-1.53.61-1.53 1.5v1.97h3.06l-3.98 2.72v7.21h-3.27z" />
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-all">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23 3a10.9 10.9 0 11-12.9-10.8v7h2V10H8v4h4v7.5h3c1.65-3.95 5.65-6.78 10-6.78z" />
                  </svg>
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-gray-900 mb-6 text-lg">Product</h4>
              <div className="space-y-3">
                <a href="#features" className="block text-gray-600 hover:text-emerald-600 transition-colors font-medium">Features</a>
                <a href="#workflow" className="block text-gray-600 hover:text-emerald-600 transition-colors font-medium">How it Works</a>
                <a href="#benefits" className="block text-gray-600 hover:text-emerald-600 transition-colors font-medium">Benefits</a>
                <a href="#faq" className="block text-gray-600 hover:text-emerald-600 transition-colors font-medium">FAQ</a>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-gray-900 mb-6 text-lg">Company</h4>
              <div className="space-y-3">
                <a href="#" className="block text-gray-600 hover:text-emerald-600 transition-colors font-medium">About Us</a>
                <a href="#" className="block text-gray-600 hover:text-emerald-600 transition-colors font-medium">Blog</a>
                <a href="#" className="block text-gray-600 hover:text-emerald-600 transition-colors font-medium">Contact</a>
                <a href="#" className="block text-gray-600 hover:text-emerald-600 transition-colors font-medium">Privacy Policy</a>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-gray-900 mb-6 text-lg">Access</h4>
              <div className="space-y-3">
                <Link to="/signup" className="block text-gray-600 hover:text-emerald-600 transition-colors font-medium">Sign Up</Link>
                <Link to="/login" className="block text-gray-600 hover:text-emerald-600 transition-colors font-medium">Sign In</Link>
                <a href="#" className="block text-gray-600 hover:text-emerald-600 transition-colors font-medium">Documentation</a>
                <a href="#" className="block text-gray-600 hover:text-emerald-600 transition-colors font-medium">API</a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row items-center justify-between">
            <p className="text-gray-600 font-medium text-sm">© 2026 Smart Krishi. All rights reserved. Built with ❤️ for farmers.</p>
            <div className="flex gap-6 mt-6 md:mt-0">
              <a href="#" className="text-gray-600 hover:text-emerald-600 transition-colors text-sm font-medium">Terms of Service</a>
              <a href="#" className="text-gray-600 hover:text-emerald-600 transition-colors text-sm font-medium">Privacy Policy</a>
              <a href="#" className="text-gray-600 hover:text-emerald-600 transition-colors text-sm font-medium">Contact Support</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
