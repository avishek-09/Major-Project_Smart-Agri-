import { useEffect, useMemo, useState } from 'react';
import { createPrediction, fetchPredictionHistory, loadSession, type PredictionHistoryItem, type PredictionResponse } from '../api';
import { downloadRecommendationAsPDF } from './downloadUtils';
import { validateLeafImage, type ImageValidationResult } from './imageValidator';

function confidenceBand(value: number) {
  if (value >= 80) return 'high';
  if (value >= 50) return 'medium';
  return 'low';
}

interface DashboardPageProps {
  onLogout: () => void;
}

export default function DashboardPage({ onLogout }: DashboardPageProps) {
  const [active, setActive] = useState<'overview' | 'detect' | 'recommendations' | 'history' | 'settings'>('overview');
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [warning, setWarning] = useState('');
  const [useRembg, setUseRembg] = useState(false);
  const [useTta, setUseTta] = useState(false);
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [history, setHistory] = useState<PredictionHistoryItem[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [validating, setValidating] = useState(false);

  useEffect(() => {
    void loadHistory();
  }, []);

  const fileUrl = useMemo(() => {
    if (!file) return '';
    return URL.createObjectURL(file);
  }, [file]);

  useEffect(() => {
    setPreview(fileUrl);
    return () => {
      if (fileUrl) URL.revokeObjectURL(fileUrl);
    };
  }, [fileUrl]);

  async function loadHistory() {
    try {
      const session = loadSession();
      if (!session) {
        onLogout();
        return;
      }
      const data = await fetchPredictionHistory(session.token);
      setHistory(data);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'Failed to load history');
    }
  }

  async function submitPrediction() {
    if (!file) return;
    setLoading(true);
    setError('');
    setWarning('');
    setResult(null);
    try {
      const session = loadSession();
      if (!session) {
        onLogout();
        return;
      }
      const response = await createPrediction(file, useRembg, useTta, session.token);
      
      // Check for low confidence error from ML service
      if ('error' in response && response.error === 'low_confidence') {
        setError(`${response.message} ${response.suggestion ? '\n' + response.suggestion : ''}`);
        return;
      }
      
      // Store the uploaded image URL for display in recommendations
      response.uploadedImageUrl = preview;
      setResult(response);
      
      // Show warning if present (uncertain confidence)
      if ('warning' in response && response.warning) {
        setWarning(response.warning);
      }
      
      await loadHistory();
      setActive('recommendations');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Prediction failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Top Navbar */}
      <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-40">
        <div className="flex items-center justify-between px-4 md:px-8 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                <span className="text-xl">🌿</span>
              </div>
              <h2 className="text-xl font-bold text-gray-900">Smart Krishi</h2>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 rounded-lg transition-all"
          >
            Log out
          </button>
        </div>
      </nav>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className={`${
          sidebarOpen ? 'w-64' : 'w-0'
        } bg-gradient-to-b from-emerald-50 via-lime-50 to-green-50 border-r border-green-200 text-gray-800 p-6 flex flex-col transition-all duration-300 overflow-hidden md:flex`}>
          <nav className="flex-1 space-y-2">
            <button
              onClick={() => setActive('overview')}
              className={`w-full text-left px-4 py-3 rounded-xl font-semibold transition-all ${
                active === 'overview'
                  ? 'bg-emerald-600 text-white shadow-lg'
                  : 'text-gray-700 hover:bg-emerald-100'
              }`}
            >
              📊 Overview
            </button>
            <button
              onClick={() => setActive('detect')}
              className={`w-full text-left px-4 py-3 rounded-xl font-semibold transition-all ${
                active === 'detect'
                  ? 'bg-emerald-600 text-white shadow-lg'
                  : 'text-gray-700 hover:bg-emerald-100'
              }`}
            >
              🔍 Detection
            </button>
            <button
              onClick={() => setActive('recommendations')}
              className={`w-full text-left px-4 py-3 rounded-xl font-semibold transition-all ${
                active === 'recommendations'
                  ? 'bg-emerald-600 text-white shadow-lg'
                  : 'text-gray-700 hover:bg-emerald-100'
              }`}
            >
              💡 Recommendations
            </button>
            <button
              onClick={() => setActive('history')}
              className={`w-full text-left px-4 py-3 rounded-xl font-semibold transition-all ${
                active === 'history'
                  ? 'bg-emerald-600 text-white shadow-lg'
                  : 'text-gray-700 hover:bg-emerald-100'
              }`}
            >
              📜 History
            </button>
            <button
              onClick={() => setActive('settings')}
              className={`w-full text-left px-4 py-3 rounded-xl font-semibold transition-all ${
                active === 'settings'
                  ? 'bg-emerald-600 text-white shadow-lg'
                  : 'text-gray-700 hover:bg-emerald-100'
              }`}
            >
              ⚙️ Settings
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 md:p-8 overflow-auto">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-black text-gray-900">Crop Intelligence Dashboard</h1>
            <p className="text-gray-600 mt-2">Monitor detections and recommendations in one place.</p>
          </div>

          {/* Overview Tab */}
          {active === 'overview' && (
            <div className="space-y-8">
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-2xl shadow-lg shadow-green-100/30 border border-green-100 p-6 hover:shadow-xl transition-all">
                  <h3 className="text-sm font-semibold text-gray-600 mb-2">Total Detections</h3>
                  <p className="text-4xl font-black bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
                    {history.length}
                  </p>
                  <p className="text-xs text-gray-500 mt-2">All-time records</p>
                </div>
                <div className="bg-white rounded-2xl shadow-lg shadow-green-100/30 border border-green-100 p-6 hover:shadow-xl transition-all">
                  <h3 className="text-sm font-semibold text-gray-600 mb-2">Latest Condition</h3>
                  <p className="text-2xl font-bold text-gray-900">{history[0]?.condition ?? 'No data'}</p>
                  <p className="text-xs text-gray-500 mt-2">{history[0] ? new Date(history[0].createdAt).toLocaleDateString() : 'Awaiting prediction'}</p>
                </div>
                <div className="bg-white rounded-2xl shadow-lg shadow-green-100/30 border border-green-100 p-6 hover:shadow-xl transition-all">
                  <h3 className="text-sm font-semibold text-gray-600 mb-2">Model Source</h3>
                  <p className="text-2xl font-bold text-gray-900">{history[0]?.sourceModel ?? 'ML Model'}</p>
                  <p className="text-xs text-gray-500 mt-2">Latest recommendation</p>
                </div>
              </div>

              {/* Chart Section */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Detection Trend Chart */}
                <div className="bg-white rounded-2xl shadow-lg shadow-green-100/30 border border-green-100 p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-6">Detection Trend</h3>
                  <div className="h-64 flex flex-col justify-end items-end gap-2">
                    {history.length > 0 ? (
                      <div className="w-full flex items-end justify-around gap-2 h-full">
                        {history.slice(-7).map((item, idx) => {
                          const maxVal = Math.max(...history.map(h => h.confidence));
                          const height = (item.confidence / maxVal) * 100;
                          return (
                            <div key={idx} className="flex-1 flex flex-col items-center">
                              <div className="w-full bg-gradient-to-t from-emerald-500 to-green-400 rounded-t-lg opacity-80 hover:opacity-100 transition-opacity" style={{ height: `${height}%` }}>
                              </div>
                              <span className="text-xs text-gray-600 mt-2">{item.confidence.toFixed(0)}%</span>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <p className="text-gray-500 text-center w-full py-20">No data yet. Run a detection to see trends.</p>
                    )}
                  </div>
                </div>

                {/* Confidence Distribution */}
                <div className="bg-white rounded-2xl shadow-lg shadow-green-100/30 border border-green-100 p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-6">Confidence Distribution</h3>
                  <div className="space-y-6">
                    {history.length > 0 ? (
                      <>
                        {[
                          { label: 'High (80%+)', count: history.filter(h => h.confidence >= 80).length, color: 'bg-green-500' },
                          { label: 'Medium (50-80%)', count: history.filter(h => h.confidence >= 50 && h.confidence < 80).length, color: 'bg-yellow-500' },
                          { label: 'Low (<50%)', count: history.filter(h => h.confidence < 50).length, color: 'bg-red-500' }
                        ].map((item) => (
                          <div key={item.label}>
                            <div className="flex justify-between mb-2">
                              <span className="text-sm font-semibold text-gray-700">{item.label}</span>
                              <span className="text-sm font-bold text-gray-900">{item.count}</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-3">
                              <div className={`${item.color} h-3 rounded-full transition-all`} style={{ width: `${(item.count / history.length) * 100}%` }}></div>
                            </div>
                          </div>
                        ))}
                      </>
                    ) : (
                      <p className="text-gray-500 text-center py-20">No data yet. Run a detection to see distributions.</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Plant Type Distribution */}
              {history.length > 0 && (
                <div className="bg-white rounded-2xl shadow-lg shadow-green-100/30 border border-green-100 p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-6">Plant Types Detected</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {Array.from(new Set(history.map(h => h.plant))).map((plant) => {
                      const count = history.filter(h => h.plant === plant).length;
                      return (
                        <div key={plant} className="bg-emerald-50 rounded-xl p-4 border border-emerald-200">
                          <p className="text-sm font-semibold text-gray-700">{plant}</p>
                          <p className="text-2xl font-bold text-emerald-600 mt-2">{count}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Crop Disease Recommendations */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Common Crop Diseases & Recommendations</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    {
                      disease: 'Early Blight',
                      plant: 'Tomato',
                      emoji: '🍅',
                      symptoms: 'Brown spots with concentric rings on leaves',
                      treatment: 'Remove infected leaves, use copper fungicide, ensure good air circulation',
                      severity: 'high',
                      color: 'from-red-50 to-orange-50'
                    },
                    {
                      disease: 'Powdery Mildew',
                      plant: 'Wheat & Barley',
                      emoji: '🌾',
                      symptoms: 'White powder-like coating on leaves',
                      treatment: 'Spray sulfur dust, improve spacing, reduce humidity',
                      severity: 'medium',
                      color: 'from-yellow-50 to-amber-50'
                    },
                    {
                      disease: 'Leaf Spot',
                      plant: 'Rice',
                      emoji: '🍚',
                      symptoms: 'Small gray-brown spots with purple borders',
                      treatment: 'Use certified seeds, apply fungicide, proper drainage',
                      severity: 'medium',
                      color: 'from-lime-50 to-green-50'
                    },
                    {
                      disease: 'Rust',
                      plant: 'Wheat',
                      emoji: '🌾',
                      symptoms: 'Reddish-brown pustules on leaf undersides',
                      treatment: 'Plant resistant varieties, remove spore sources',
                      severity: 'high',
                      color: 'from-orange-50 to-red-50'
                    },
                    {
                      disease: 'Bacterial Wilt',
                      plant: 'Cucumber & Squash',
                      emoji: '🥒',
                      symptoms: 'Sudden wilting and death of plant parts',
                      treatment: 'Control cucumber beetles, use resistant varieties',
                      severity: 'high',
                      color: 'from-red-50 to-pink-50'
                    },
                    {
                      disease: 'Blast',
                      plant: 'Rice',
                      emoji: '🍚',
                      symptoms: 'Diamond-shaped lesions on leaves and stems',
                      treatment: 'Balanced fertilization, drain water, resistant cultivars',
                      severity: 'medium',
                      color: 'from-slate-50 to-gray-50'
                    }
                  ].map((item) => (
                    <div key={item.disease} className={`bg-gradient-to-br ${item.color} rounded-2xl border border-gray-200 p-6 hover:shadow-lg transition-all`}>
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <span className="text-4xl">{item.emoji}</span>
                          <div>
                            <h4 className="text-lg font-bold text-gray-900">{item.disease}</h4>
                            <p className="text-sm text-gray-600">{item.plant}</p>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          item.severity === 'high' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {item.severity.toUpperCase()}
                        </span>
                      </div>
                      <div className="space-y-3">
                        <div>
                          <p className="text-xs font-semibold text-gray-600 mb-1">Symptoms</p>
                          <p className="text-sm text-gray-700">{item.symptoms}</p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-gray-600 mb-1">Recommended Action</p>
                          <p className="text-sm text-gray-700">{item.treatment}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Detection Tab */}
          {active === 'detect' && (
            <div className="bg-white rounded-2xl shadow-lg shadow-green-100/30 border border-green-100 p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Run new detection</h3>
              
              {/* Instructions */}
              <div className="mb-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
                <p className="text-sm text-blue-900">
                  <span className="font-semibold">💡 Tip:</span> Upload a clear photo of a plant leaf for best results. 
                  Ensure good lighting and focus on the affected or healthy area.
                </p>
              </div>
              
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Upload leaf image
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={async (event) => {
                    const selectedFile = event.target.files?.[0];
                    if (!selectedFile) {
                      setFile(null);
                      setError('');
                      setWarning('');
                      return;
                    }

                    setValidating(true);
                    setError('');
                    setWarning('');
                    
                    const validation = await validateLeafImage(selectedFile);
                    
                    if (!validation.valid) {
                      setError(validation.error || 'Invalid image');
                      setFile(null);
                    } else {
                      setFile(selectedFile);
                      if (validation.warning) {
                        setWarning(validation.warning);
                      }
                    }
                    setValidating(false);
                  }}
                  disabled={validating}
                  className="block w-full text-sm text-gray-600 file:mr-4 file:py-3 file:px-6 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100 file:cursor-pointer transition-all disabled:opacity-50"
                />
              </div>

              <div className="flex flex-wrap gap-4 mb-6">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={useRembg}
                    onChange={(event) => setUseRembg(event.target.checked)}
                    className="w-5 h-5 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Remove background</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={useTta}
                    onChange={(event) => setUseTta(event.target.checked)}
                    className="w-5 h-5 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Test-time augmentation</span>
                </label>
              </div>

              <button
                onClick={submitPrediction}
                disabled={!file || loading}
                className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-green-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-emerald-500/30 transform hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {loading ? 'Analysing...' : 'Analyse image'}
              </button>

              {preview && (
                <div className="mt-6">
                  <img src={preview} className="max-w-md rounded-2xl border-2 border-emerald-200 shadow-lg" alt="Leaf preview" />
                </div>
              )}

              {error && (
                <div className="mt-6 bg-red-50 border-2 border-red-300 rounded-2xl p-6 shadow-lg">
                  <div className="flex items-start gap-4">
                    <div className="text-3xl">❌</div>
                    <div className="flex-1">
                      <p className="text-red-900 font-bold text-lg mb-3">{error}</p>
                      {error.includes('Please try uploading') || error.includes('Avoid') ? (
                        <div className="bg-white rounded-lg p-4 border border-red-200 text-sm text-gray-700 space-y-2">
                          <p className="font-semibold text-red-800">💡 How to fix this:</p>
                          <ul className="space-y-2 ml-2">
                            {error.split('\n').filter(line => line.includes('•') || line.includes('Avoid')).map((line, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="text-emerald-600 font-bold">✓</span>
                                <span>{line}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>
              )}

              {warning && (
                <div className="mt-6 bg-yellow-50 border-2 border-yellow-200 rounded-xl p-4">
                  <p className="text-yellow-800 font-semibold">⚠️ {warning}</p>
                </div>
              )}
            </div>
          )}

          {/* Recommendations Tab */}
          {active === 'recommendations' && (
            <div className="space-y-6">
              {/* Current Prediction Result */}
              {result ? (
                <div className="space-y-6">
                  {/* Uploaded Image */}
                  {result.uploadedImageUrl && (
                    <div className="bg-white rounded-2xl shadow-lg shadow-green-100/30 border border-green-100 p-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-4">📸 Uploaded Image</h3>
                      <img 
                        src={result.uploadedImageUrl} 
                        alt="Uploaded leaf" 
                        className="w-full max-w-md mx-auto rounded-xl object-cover shadow-md"
                      />
                    </div>
                  )}

                  {/* Prediction & Recommendation */}
                  <div className="bg-white rounded-2xl shadow-lg shadow-green-100/30 border border-green-100 p-8">
                    {/* Header with Download Button */}
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 pb-6 border-b border-gray-200">
                      <h3 className="text-2xl font-bold text-gray-900">Prediction & Recommendation</h3>
                      <button
                        onClick={() => downloadRecommendationAsPDF(result, result.uploadedImageUrl || '')}
                        className="mt-4 md:mt-0 flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold rounded-lg hover:shadow-lg hover:from-red-600 hover:to-red-700 transition-all"
                        title="Download as PDF report"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                        <span>📄 Download PDF</span>
                      </button>
                    </div>

                    <div className="space-y-6">
                      {/* Plant and Condition Info */}
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl p-4 border border-emerald-200">
                          <p className="text-xs font-bold text-emerald-600 mb-2 uppercase tracking-wider">🌿 Plant Species</p>
                          <p className="text-2xl font-bold text-gray-900">{result.top.plant}</p>
                        </div>
                        <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl p-4 border border-emerald-200">
                          <p className="text-xs font-bold text-emerald-600 mb-2 uppercase tracking-wider">🔍 Condition</p>
                          <p className="text-2xl font-bold text-gray-900">{result.top.condition}</p>
                        </div>
                      </div>

                      {/* Show recommendation only if not healthy */}
                      {!result.top.condition.toLowerCase().includes('healthy') ? (
                        <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-amber-50 border-l-4 border-amber-500 rounded-xl p-6">
                          <div className="flex items-center gap-2 mb-4">
                            <span className="text-2xl">💡</span>
                            <h4 className="text-lg font-bold text-amber-900">AI Recommendation</h4>
                          </div>
                          <div className="bg-white/50 rounded-lg p-4">
                            <p className="text-gray-800 leading-relaxed whitespace-pre-wrap text-sm">{result.recommendation}</p>
                          </div>
                        </div>
                      ) : (
                        <div className="bg-gradient-to-br from-green-50 via-emerald-50 to-green-50 border-l-4 border-green-500 rounded-xl p-6">
                          <div className="flex items-center gap-2 mb-4">
                            <span className="text-2xl">✨</span>
                            <h4 className="text-lg font-bold text-green-900">Health Status</h4>
                          </div>
                          <div className="bg-white/50 rounded-lg p-4">
                            <p className="text-gray-800 leading-relaxed whitespace-pre-wrap text-sm">{result.recommendation}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-blue-50 border border-blue-200 rounded-2xl p-8">
                  <p className="text-gray-700 text-lg">📋 No prediction yet. Go to the Detection tab and upload a leaf image to get a personalized recommendation for the detected disease.</p>
                </div>
              )}
            </div>
          )}

          {/* History Tab */}
          {active === 'history' && (
            <div className="bg-white rounded-2xl shadow-lg shadow-green-100/30 border border-green-100 p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Prediction History</h3>
              {history.length === 0 && <p className="text-gray-600">No predictions available yet. Start by running a detection.</p>}
              {history.length > 0 && (
                <div className="space-y-4">
                  {history.map((item) => (
                    <div key={item.id} className="bg-gradient-to-r from-emerald-50 to-green-50 border border-green-200 rounded-xl p-6 hover:shadow-md transition-all">
                      <div className="flex items-start justify-between flex-wrap gap-4">
                        <div className="flex-1">
                          <p className="text-lg font-bold text-gray-900">{item.plant}</p>
                          <p className="text-gray-700 font-medium">{item.condition}</p>
                          <p className="text-sm text-gray-600 mt-2">📅 {new Date(item.createdAt).toLocaleString()}</p>
                        </div>
                        <span
                          className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap ${
                            confidenceBand(item.confidence) === 'high'
                              ? 'bg-green-100 text-green-700'
                              : confidenceBand(item.confidence) === 'medium'
                              ? 'bg-yellow-100 text-yellow-700'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {item.confidence.toFixed(2)}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Settings Tab */}
          {active === 'settings' && (
            <div className="bg-white rounded-2xl shadow-lg shadow-green-100/30 border border-green-100 p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Settings</h3>
              <p className="text-gray-600">User preferences and team configuration can be added here.</p>
              <div className="mt-6 space-y-4">
                <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-200">
                  <p className="font-semibold text-gray-900 mb-1">🔔 Notifications</p>
                  <p className="text-sm text-gray-600">Get alerts for disease detection and recommendations</p>
                </div>
                <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-200">
                  <p className="font-semibold text-gray-900 mb-1">👥 Team Management</p>
                  <p className="text-sm text-gray-600">Add team members and manage permissions</p>
                </div>
                <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-200">
                  <p className="font-semibold text-gray-900 mb-1">🔐 Privacy & Security</p>
                  <p className="text-sm text-gray-600">Manage your data and security preferences</p>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
