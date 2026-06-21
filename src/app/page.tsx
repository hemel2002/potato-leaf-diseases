"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UploadCloud, Leaf, Activity, ChevronRight, CheckCircle2, AlertTriangle, AlertCircle } from "lucide-react";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    prediction: string;
    confidence: number;
    gradcam_base64: string | null;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [apiUrl, setApiUrl] = useState<string>("https://provisionally-unstaunch-elly.ngrok-free.dev");
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Initialize apiUrl from URL search params if available
  if (typeof window !== 'undefined' && apiUrl === "") {
    const params = new URLSearchParams(window.location.search);
    const apiParam = params.get('api');
    if (apiParam) {
      setApiUrl(apiParam);
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setPreviewUrl(URL.createObjectURL(selectedFile));
      setResult(null);
      setError(null);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      setFile(droppedFile);
      setPreviewUrl(URL.createObjectURL(droppedFile));
      setResult(null);
      setError(null);
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  const analyzeImage = async () => {
    if (!file) return;

    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append("file", file);

    if (!apiUrl) {
      setError("Please enter the Kaggle Ngrok API URL first.");
      setLoading(false);
      return;
    }

    try {
      // Ensure the URL ends with /predict
      const endpoint = apiUrl.endsWith('/predict') ? apiUrl : `${apiUrl.replace(/\/$/, '')}/predict`;

      const response = await fetch(endpoint, {
        method: "POST",
        body: formData,
        // Bypass tunnel warning pages (ngrok + localtunnel)
        headers: {
          "ngrok-skip-browser-warning": "69420",
          "bypass-tunnel-reminder": "true"
        }
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }

      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to connect to the Kaggle API. Is the notebook running and the URL correct?");
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (prediction: string) => {
    if (prediction === 'Healthy') return 'text-emerald-400';
    if (prediction === 'Early Blight') return 'text-amber-400';
    return 'text-rose-500';
  };

  const getStatusIcon = (prediction: string) => {
    if (prediction === 'Healthy') return <CheckCircle2 className="w-8 h-8 text-emerald-400" />;
    if (prediction === 'Early Blight') return <AlertTriangle className="w-8 h-8 text-amber-400" />;
    return <AlertCircle className="w-8 h-8 text-rose-500" />;
  };

  return (
    <main className="min-h-screen relative overflow-hidden bg-slate-950 flex flex-col items-center justify-center p-4 selection:bg-potato-500/30">
      {/* Animated Background Blobs */}
      <div className="absolute top-0 -left-4 w-96 h-96 bg-potato-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-96 h-96 bg-emerald-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-96 h-96 bg-teal-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="z-10 w-full max-w-5xl">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center p-3 mb-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl">
            <Leaf className="w-8 h-8 text-potato-400" />
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-potato-300 via-emerald-200 to-teal-200 text-transparent bg-clip-text">
            BlightSense AI
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto font-light">
            Upload a potato leaf image and our advanced VGG-19 neural network will instantly detect Early or Late Blight with clinical precision.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Column: Upload */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="flex flex-col h-full gap-6"
          >
            {/* API URL Config */}
            <div className="glass-card rounded-2xl p-6 border-slate-700/50">
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Kaggle API URL (Ngrok)
              </label>
              <input 
                type="url" 
                value={apiUrl}
                onChange={(e) => setApiUrl(e.target.value)}
                placeholder="https://1234abcd.ngrok-free.app"
                className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-potato-500/50 focus:border-potato-500 transition-all"
              />
              <p className="text-xs text-slate-500 mt-2 font-light">Copy and paste the URL printed by your Kaggle script.</p>
            </div>

            <div 
              className={`flex-1 glass-card rounded-3xl p-8 border-2 border-dashed transition-all duration-300 ease-in-out flex flex-col items-center justify-center min-h-[300px] cursor-pointer group ${previewUrl ? 'border-potato-500/50 bg-potato-900/10' : 'border-slate-700 hover:border-potato-400 hover:bg-slate-800/80'}`}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={triggerFileUpload}
            >
              <input 
                type="file" 
                className="hidden" 
                ref={fileInputRef} 
                onChange={handleFileChange}
                accept="image/jpeg, image/png, image/jpg"
              />

              <AnimatePresence mode="wait">
                {previewUrl ? (
                  <motion.div 
                    key="preview"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="w-full h-full flex flex-col items-center justify-center relative rounded-2xl overflow-hidden"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={previewUrl} alt="Leaf preview" className="object-cover w-full h-full max-h-[300px] rounded-xl shadow-2xl" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                      <p className="text-white font-medium flex items-center gap-2">
                        <UploadCloud className="w-5 h-5" /> Change Image
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="upload"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center"
                  >
                    <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-slate-800 flex items-center justify-center group-hover:scale-110 group-hover:bg-potato-900/30 transition-all duration-500">
                      <UploadCloud className="w-10 h-10 text-slate-400 group-hover:text-potato-400 transition-colors" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-slate-200">Drag & Drop your leaf</h3>
                    <p className="text-slate-500 mb-6 font-light">or click to browse from your device</p>
                    <div className="inline-flex px-6 py-2.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-slate-300 hover:bg-white/10 transition-colors">
                      Select JPEG or PNG
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={analyzeImage}
              disabled={!file || loading}
              className={`mt-6 w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all duration-300 ${!file || loading ? 'bg-slate-800 text-slate-500 cursor-not-allowed' : 'bg-gradient-to-r from-potato-500 to-emerald-500 text-white shadow-[0_0_30px_rgba(34,197,94,0.3)] hover:shadow-[0_0_40px_rgba(34,197,94,0.5)] hover:scale-[1.02]'}`}
            >
              {loading ? (
                <>
                  <Activity className="w-6 h-6 animate-pulse" />
                  Analyzing Neural Patterns...
                </>
              ) : (
                <>
                  Launch Diagnostic <ChevronRight className="w-5 h-5" />
                </>
              )}
            </button>
          </motion.div>

          {/* Right Column: Results */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col h-full"
          >
            <div className="flex-1 glass-card rounded-3xl p-8 relative overflow-hidden flex flex-col">
              
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 p-8 opacity-5">
                 <Activity className="w-64 h-64" />
              </div>

              <h2 className="text-2xl font-bold mb-6 text-slate-200 border-b border-slate-700/50 pb-4 flex items-center gap-3">
                <Activity className="w-6 h-6 text-potato-400" />
                Diagnostic Report
              </h2>

              {!result && !loading && !error && (
                <div className="flex-1 flex flex-col items-center justify-center text-slate-500 opacity-60">
                  <Activity className="w-16 h-16 mb-4 stroke-1" />
                  <p className="text-lg font-light text-center px-8">Awaiting leaf submission.<br/>Results will appear here.</p>
                </div>
              )}

              {loading && (
                <div className="flex-1 flex flex-col items-center justify-center">
                  <div className="relative w-24 h-24 mb-8">
                    <div className="absolute inset-0 border-4 border-slate-800 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-potato-400 rounded-full border-t-transparent animate-spin"></div>
                    <Leaf className="absolute inset-0 m-auto w-8 h-8 text-potato-400 animate-pulse" />
                  </div>
                  <p className="text-potato-300 font-medium animate-pulse text-lg">Extracting VGG-19 Encodings...</p>
                </div>
              )}

              {error && (
                <div className="flex-1 flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center mb-4 text-red-400">
                    <AlertTriangle className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-red-400 mb-2">Connection Error</h3>
                  <p className="text-slate-400 max-w-sm">{error}</p>
                </div>
              )}

              {result && !loading && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col h-full z-10"
                >
                  <div className="flex items-center gap-6 mb-8 bg-slate-900/50 p-6 rounded-2xl border border-slate-700/50">
                    {getStatusIcon(result.prediction)}
                    <div>
                      <p className="text-sm text-slate-400 uppercase tracking-wider font-semibold mb-1">Detected Pathology</p>
                      <h3 className={`text-4xl font-extrabold tracking-tight ${getStatusColor(result.prediction)}`}>
                        {result.prediction}
                      </h3>
                    </div>
                  </div>

                  <div className="mb-8">
                    <div className="flex justify-between mb-2">
                      <span className="text-slate-400 font-medium">Confidence Score</span>
                      <span className="text-white font-bold">{(result.confidence * 100).toFixed(2)}%</span>
                    </div>
                    <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${result.confidence * 100}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className={`h-full rounded-full bg-gradient-to-r ${
                          result.prediction === 'Healthy' 
                            ? 'from-emerald-600 to-emerald-400' 
                            : result.prediction === 'Early Blight'
                            ? 'from-amber-600 to-amber-400'
                            : 'from-rose-600 to-rose-400'
                        }`}
                      ></motion.div>
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col">
                    <h4 className="text-sm text-slate-400 uppercase tracking-wider font-semibold mb-4">Grad-CAM Explainability Heatmap</h4>
                    <div className="flex-1 bg-black/40 rounded-2xl border border-slate-700/50 overflow-hidden relative min-h-[200px] flex items-center justify-center group">
                      {result.gradcam_base64 ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img 
                          src={`data:image/jpeg;base64,${result.gradcam_base64}`} 
                          alt="Grad-CAM Heatmap" 
                          className="w-full h-full object-cover rounded-xl"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center opacity-50">
                          <CheckCircle2 className="w-12 h-12 text-emerald-500 mb-2" />
                          <p className="text-sm">No pathological lesions detected.</p>
                        </div>
                      )}
                      
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                        <p className="text-xs text-slate-300">
                          Warm colors (red/yellow) indicate regions the neural network focused on to make its structural diagnosis.
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

            </div>
          </motion.div>
        </div>

      </div>
    </main>
  );
}
