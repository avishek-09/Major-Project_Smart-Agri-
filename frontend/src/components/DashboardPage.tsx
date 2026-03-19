import { useEffect, useMemo, useState } from 'react';
import { createPrediction, fetchPredictionHistory, type PredictionHistoryItem, type PredictionResponse } from '../api';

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
  const [useRembg, setUseRembg] = useState(true);
  const [useTta, setUseTta] = useState(true);
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [history, setHistory] = useState<PredictionHistoryItem[]>([]);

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
      const data = await fetchPredictionHistory();
      setHistory(data);
    } catch (err) {
      console.error(err);
    }
  }

  async function submitPrediction() {
    if (!file) return;
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const response = await createPrediction(file, useRembg, useTta);
      setResult(response);
      await loadHistory();
      setActive('recommendations');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Prediction failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-white p-6 flex flex-col">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
              <span className="text-xl">🌿</span>
            </div>
            <h2 className="text-xl font-bold">AgriShield</h2>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          <button
            onClick={() => setActive('overview')}
            className={`w-full text-left px-4 py-3 rounded-xl font-semibold transition-all ${
              active === 'overview'
                ? 'bg-green-600 text-white shadow-lg'
                : 'text-gray-300 hover:bg-gray-700/50'
            }`}
          >
            📊 Overview
          </button>
          <button
            onClick={() => setActive('detect')}
            className={`w-full text-left px-4 py-3 rounded-xl font-semibold transition-all ${
              active === 'detect'
                ? 'bg-green-600 text-white shadow-lg'
                : 'text-gray-300 hover:bg-gray-700/50'
            }`}
          >
            🔍 Detection
          </button>
          <button
            onClick={() => setActive('recommendations')}
            className={`w-full text-left px-4 py-3 rounded-xl font-semibold transition-all ${
              active === 'recommendations'
                ? 'bg-green-600 text-white shadow-lg'
                : 'text-gray-300 hover:bg-gray-700/50'
            }`}
          >
            💡 Recommendations
          </button>
          <button
            onClick={() => setActive('history')}
            className={`w-full text-left px-4 py-3 rounded-xl font-semibold transition-all ${
              active === 'history'
                ? 'bg-green-600 text-white shadow-lg'
                : 'text-gray-300 hover:bg-gray-700/50'
            }`}
          >
            📜 History
          </button>
          <button
            onClick={() => setActive('settings')}
            className={`w-full text-left px-4 py-3 rounded-xl font-semibold transition-all ${
              active === 'settings'
                ? 'bg-green-600 text-white shadow-lg'
                : 'text-gray-300 hover:bg-gray-700/50'
            }`}
          >
            ⚙️ Settings
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {/* Header */}
        <header className="bg-white rounded-2xl shadow-lg shadow-gray-200/50 border border-gray-200 p-6 mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-black text-gray-900">Crop Intelligence Dashboard</h1>
            <p className="text-gray-600 mt-1">Monitor detections and recommendations in one place.</p>
          </div>
          <button
            onClick={onLogout}
            className="px-5 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 rounded-xl transition-all"
          >
            Log out
          </button>
        </header>

        {/* Overview Tab */}
        {active === 'overview' && (
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl shadow-lg shadow-gray-200/50 border border-gray-200 p-6">
              <h3 className="text-sm font-semibold text-gray-600 mb-2">Total records</h3>
              <p className="text-4xl font-black bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                {history.length}
              </p>
            </div>
            <div className="bg-white rounded-2xl shadow-lg shadow-gray-200/50 border border-gray-200 p-6">
              <h3 className="text-sm font-semibold text-gray-600 mb-2">Latest condition</h3>
              <p className="text-lg font-bold text-gray-900">{history[0]?.condition ?? 'No data yet'}</p>
            </div>
            <div className="bg-white rounded-2xl shadow-lg shadow-gray-200/50 border border-gray-200 p-6">
              <h3 className="text-sm font-semibold text-gray-600 mb-2">Recommendation source</h3>
              <p className="text-lg font-bold text-gray-900">{history[0]?.sourceModel ?? 'Awaiting prediction'}</p>
            </div>
          </div>
        )}

        {/* Detection Tab */}
        {active === 'detect' && (
          <div className="bg-white rounded-2xl shadow-lg shadow-gray-200/50 border border-gray-200 p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Run new detection</h3>
            
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Upload leaf image
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(event) => setFile(event.target.files?.[0] ?? null)}
                className="block w-full text-sm text-gray-600 file:mr-4 file:py-3 file:px-6 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100 file:cursor-pointer transition-all"
              />
            </div>

            <div className="flex flex-wrap gap-4 mb-6">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={useRembg}
                  onChange={(event) => setUseRembg(event.target.checked)}
                  className="w-5 h-5 text-green-600 border-gray-300 rounded focus:ring-green-500"
                />
                <span className="text-sm font-medium text-gray-700">Remove background</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={useTta}
                  onChange={(event) => setUseTta(event.target.checked)}
                  className="w-5 h-5 text-green-600 border-gray-300 rounded focus:ring-green-500"
                />
                <span className="text-sm font-medium text-gray-700">Test-time augmentation</span>
              </label>
            </div>

            <button
              onClick={submitPrediction}
              disabled={!file || loading}
              className="px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-green-500/30 transform hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {loading ? 'Analysing...' : 'Analyse image'}
            </button>

            {preview && (
              <div className="mt-6">
                <img src={preview} className="max-w-md rounded-2xl border-2 border-gray-200 shadow-lg" alt="Leaf preview" />
              </div>
            )}

            {error && (
              <div className="mt-6 bg-red-50 border-2 border-red-200 rounded-xl p-4">
                <p className="text-red-700 font-semibold">⚠ {error}</p>
              </div>
            )}
          </div>
        )}

        {/* Recommendations Tab */}
        {active === 'recommendations' && (
          <div className="bg-white rounded-2xl shadow-lg shadow-gray-200/50 border border-gray-200 p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Recommendation result</h3>
            {!result && <p className="text-gray-600">No recent prediction. Run detection first.</p>}
            {result && (
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-semibold text-gray-600 mb-1">Plant</p>
                    <p className="text-xl font-bold text-gray-900">{result.top.plant}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-600 mb-1">Condition</p>
                    <p className="text-xl font-bold text-gray-900">{result.top.condition}</p>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-600 mb-2">Confidence</p>
                  <span
                    className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-bold ${
                      confidenceBand(result.top.confidence) === 'high'
                        ? 'bg-green-100 text-green-700'
                        : confidenceBand(result.top.confidence) === 'medium'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {result.top.confidence.toFixed(2)}%
                  </span>
                </div>

                <div className="bg-gradient-to-br from-amber-50 to-orange-50 border-l-4 border-amber-500 rounded-xl p-6">
                  <p className="text-gray-800 leading-relaxed">{result.recommendation}</p>
                  <p className="text-xs text-gray-600 mt-4">Source model: {result.recommendationSource}</p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* History Tab */}
        {active === 'history' && (
          <div className="bg-white rounded-2xl shadow-lg shadow-gray-200/50 border border-gray-200 p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Prediction history</h3>
            {history.length === 0 && <p className="text-gray-600">No predictions available.</p>}
            {history.length > 0 && (
              <div className="space-y-4">
                {history.map((item) => (
                  <div key={item.id} className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-lg font-bold text-gray-900">{item.plant}</p>
                        <p className="text-gray-700">{item.condition}</p>
                        <p className="text-sm text-gray-600 mt-2">{new Date(item.createdAt).toLocaleString()}</p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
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
          <div className="bg-white rounded-2xl shadow-lg shadow-gray-200/50 border border-gray-200 p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Settings</h3>
            <p className="text-gray-600">User preferences and team configuration can be added here.</p>
          </div>
        )}
      </main>
    </div>
  );
}
