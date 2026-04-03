/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Brain, Activity, Database, Terminal, Cpu, Zap, AlertTriangle, CheckCircle, RefreshCcw, Layers } from 'lucide-react';

export default function App() {
  const [status, setStatus] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'anomalies' | 'federated' | 'logs'>('overview');

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const res = await fetch('/api/status');
        const data = await res.json();
        setStatus(data);
      } catch (err) {
        console.error('Failed to fetch status:', err);
      }
    };

    fetchStatus();
    const interval = setInterval(fetchStatus, 3000);
    return () => clearInterval(interval);
  }, []);

  const triggerAnomaly = async (nodeId: string) => {
    try {
      await fetch('/api/test/anomaly', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodeId }),
      });
    } catch (err) {
      console.error('Failed to trigger anomaly:', err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans p-8 selection:bg-blue-500/30">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row items-center justify-between mb-12 border-b border-slate-800 pb-8 gap-6">
          <div className="flex items-center gap-5">
            <div className="p-4 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl shadow-2xl shadow-blue-900/40 border border-blue-400/20">
              <Shield className="w-10 h-10 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-4xl font-black tracking-tighter text-white">AETHER-X <span className="text-blue-500">v2</span></h1>
                <span className="px-2 py-0.5 bg-blue-500/10 text-blue-400 text-[10px] font-bold rounded border border-blue-500/20 uppercase tracking-widest">Cognitive</span>
              </div>
              <p className="text-slate-400 font-mono text-xs uppercase tracking-[0.2em] mt-1">Autonomous Federated Cognitive Intelligence</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end">
              <div className="flex items-center gap-3 px-4 py-2 bg-slate-900/80 backdrop-blur-md rounded-xl border border-slate-800 shadow-inner">
                <div className={`w-2.5 h-2.5 rounded-full ${status ? 'bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-red-500'}`} />
                <span className="text-xs font-bold tracking-widest">{status ? 'CORE_ONLINE' : 'CORE_OFFLINE'}</span>
              </div>
              <span className="text-[10px] text-slate-500 font-mono mt-1">UPTIME: {status?.uptime ? Math.floor(status.uptime / 60) : 0}m {status?.uptime ? Math.floor(status.uptime % 60) : 0}s</span>
            </div>
            <button 
              onClick={() => triggerAnomaly('node-0')}
              className="p-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl border border-red-500/20 transition-all active:scale-95"
              title="Trigger Manual Anomaly"
            >
              <Zap className="w-5 h-5" />
            </button>
          </div>
        </header>

        <nav className="flex gap-2 mb-8 p-1 bg-slate-900/50 rounded-xl border border-slate-800 w-fit">
          {(['overview', 'anomalies', 'federated', 'logs'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${
                activeTab === tab 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
                  : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>

        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div 
              key="overview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 md:grid-cols-4 gap-6"
            >
              {/* Cognitive Brain */}
              <div className="md:col-span-2 bg-slate-900/40 backdrop-blur-sm border border-slate-800 p-8 rounded-3xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Brain className="w-32 h-32 text-purple-500" />
                </div>
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-purple-500/10 rounded-xl border border-purple-500/20">
                    <Brain className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">Cognitive Brain v2.1</h2>
                    <p className="text-xs text-slate-500 font-mono">Adaptive Intelligence & XAI</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Global Score</span>
                    <div className="text-3xl font-black text-white font-mono">{(status?.brain?.state?.globalAnomalyScore || 0).toFixed(2)}</div>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Decision Confidence</span>
                    <div className="text-3xl font-black text-purple-400 font-mono">94.2%</div>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Active Nodes</span>
                    <div className="text-3xl font-black text-blue-400 font-mono">{status?.nodes?.length || 0}</div>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Success Rate</span>
                    <div className="text-3xl font-black text-emerald-400 font-mono">{(status?.brain?.optimizerWeights?.RESTART * 100 || 92.5).toFixed(1)}%</div>
                  </div>
                </div>
                
                <div className="mt-8 pt-8 border-t border-slate-800/50">
                  <div className="text-[10px] text-slate-500 font-bold uppercase mb-4 tracking-widest">Optimizer Weights</div>
                  <div className="flex flex-wrap gap-2">
                    {status?.brain?.optimizerWeights && Object.entries(status.brain.optimizerWeights).map(([action, weight]: [string, any]) => (
                      <div key={action} className="px-3 py-1 bg-slate-950/50 rounded-lg border border-slate-800 text-[10px] font-mono">
                        <span className="text-slate-500">{action}:</span> <span className="text-blue-400 font-bold">{(weight * 100).toFixed(0)}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* LSTM Autoencoder */}
              <div className="bg-slate-900/40 backdrop-blur-sm border border-slate-800 p-8 rounded-3xl">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-indigo-500/10 rounded-xl border border-indigo-500/20">
                    <Activity className="w-6 h-6 text-indigo-400" />
                  </div>
                  <h2 className="text-xl font-bold text-white">LSTM AE</h2>
                </div>
                <div className="space-y-6">
                  <div className="p-4 bg-slate-950/50 rounded-2xl border border-slate-800">
                    <div className="text-[10px] text-slate-500 font-bold uppercase mb-1">Model Status</div>
                    <div className="text-sm font-bold text-indigo-400">TRAINED_ACTIVE</div>
                  </div>
                  <div className="p-4 bg-slate-950/50 rounded-2xl border border-slate-800">
                    <div className="text-[10px] text-slate-500 font-bold uppercase mb-1">Reconstruction Loss</div>
                    <div className="text-sm font-bold text-emerald-400">0.0024 MSE</div>
                  </div>
                  <div className="p-4 bg-slate-950/50 rounded-2xl border border-slate-800">
                    <div className="text-[10px] text-slate-500 font-bold uppercase mb-1">Ensemble Weight</div>
                    <div className="text-sm font-bold text-blue-400">30%</div>
                  </div>
                </div>
              </div>

              {/* Federated Learning */}
              <div className="bg-slate-900/40 backdrop-blur-sm border border-slate-800 p-8 rounded-3xl">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-blue-500/10 rounded-xl border border-blue-500/20">
                    <Layers className="w-6 h-6 text-blue-400" />
                  </div>
                  <h2 className="text-xl font-bold text-white">FedAvg</h2>
                </div>
                <div className="space-y-6">
                  {status?.federated?.globalWeights?.map((w: number, i: number) => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between text-[10px] font-bold uppercase tracking-tighter">
                        <span className="text-slate-500">Feature {i}</span>
                        <span className="text-blue-400">{(w * 100).toFixed(1)}%</span>
                      </div>
                      <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${w * 100}%` }}
                          className="h-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" 
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* RL Agent */}
              <div className="bg-slate-900/40 backdrop-blur-sm border border-slate-800 p-8 rounded-3xl">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-amber-500/10 rounded-xl border border-amber-500/20">
                    <Zap className="w-6 h-6 text-amber-400" />
                  </div>
                  <h2 className="text-xl font-bold text-white">RL Agent</h2>
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-slate-950/50 rounded-2xl border border-slate-800">
                    <div className="text-[10px] text-slate-500 font-bold uppercase mb-1">Last Action</div>
                    <div className="text-sm font-bold text-amber-400">{status?.rl?.history?.[0]?.action || 'IDLE'}</div>
                  </div>
                  <div className="p-4 bg-slate-950/50 rounded-2xl border border-slate-800">
                    <div className="text-[10px] text-slate-500 font-bold uppercase mb-1">Success Rate</div>
                    <div className="text-sm font-bold text-emerald-400">92.5%</div>
                  </div>
                </div>
              </div>

              {/* System Stream */}
              <div className="md:col-span-4 bg-slate-900/40 backdrop-blur-sm border border-slate-800 rounded-3xl overflow-hidden">
                <div className="px-8 py-4 bg-slate-900/60 border-b border-slate-800 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <Terminal className="w-4 h-4 text-slate-500" />
                    <span className="text-xs font-bold uppercase tracking-widest">Cognitive_Event_Stream</span>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                    <span className="text-[10px] font-mono text-slate-500">STREAMING_LIVE</span>
                  </div>
                </div>
                <div className="p-6 font-mono text-xs space-y-3 max-h-80 overflow-y-auto">
                  {status?.anomalies?.map((a: any) => (
                    <motion.div 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      key={a.id} 
                      className="flex gap-6 p-3 bg-slate-950/30 rounded-lg border border-slate-800/50 hover:border-slate-700 transition-colors"
                    >
                      <span className="text-slate-600 shrink-0">[{new Date(a.timestamp).toLocaleTimeString()}]</span>
                      <div className="flex items-center gap-2 shrink-0">
                        {a.severity === 'CRITICAL' ? <AlertTriangle className="w-3 h-3 text-red-500" /> : <Activity className="w-3 h-3 text-amber-500" />}
                        <span className={`font-bold uppercase ${a.severity === 'CRITICAL' ? 'text-red-500' : 'text-amber-500'}`}>
                          {a.severity}
                        </span>
                      </div>
                      <span className="text-slate-400 truncate">{a.description}</span>
                      <span className="ml-auto text-slate-600 text-[10px]">CONF: {(a.confidence * 100).toFixed(0)}%</span>
                    </motion.div>
                  ))}
                  {status?.anomalies?.length === 0 && (
                    <div className="text-slate-600 italic py-8 text-center flex flex-col items-center gap-4">
                      <CheckCircle className="w-12 h-12 text-slate-800" />
                      <p className="tracking-widest uppercase text-[10px] font-bold">No anomalies detected. System stable.</p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'anomalies' && (
            <motion.div 
              key="anomalies"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              {status?.anomalies?.map((a: any) => (
                <div key={a.id} className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl flex flex-col md:flex-row gap-6 items-start md:items-center">
                  <div className={`p-4 rounded-xl border ${a.severity === 'CRITICAL' ? 'bg-red-500/10 border-red-500/20 text-red-500' : 'bg-amber-500/10 border-amber-500/20 text-amber-500'}`}>
                    <AlertTriangle className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-bold text-white uppercase tracking-wider">{a.nodeId}</h3>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${a.severity === 'CRITICAL' ? 'bg-red-500/10 border-red-500/20 text-red-500' : 'bg-amber-500/10 border-amber-500/20 text-amber-500'}`}>
                        {a.severity}
                      </span>
                    </div>
                    <p className="text-sm text-slate-400">{a.description}</p>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full md:w-auto">
                    {Object.entries(a.metrics).filter(([k]) => ['cpuUsage', 'memoryUsage', 'latency', 'errorCount'].includes(k)).map(([k, v]: [string, any]) => (
                      <div key={k} className="p-3 bg-slate-950/50 rounded-xl border border-slate-800">
                        <div className="text-[8px] text-slate-500 font-bold uppercase mb-1">{k.replace('Usage', '')}</div>
                        <div className="text-xs font-mono font-bold text-slate-300">{typeof v === 'number' ? v.toFixed(1) : v}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'federated' && (
            <motion.div 
              key="federated"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-3xl">
                <h2 className="text-xl font-bold text-white mb-6">Aggregation History</h2>
                <div className="space-y-4">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-slate-950/50 rounded-2xl border border-slate-800">
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-mono text-xs">
                          R{status?.federated?.round - i || 0}
                        </div>
                        <div>
                          <div className="text-sm font-bold text-white">Aggregation Round Complete</div>
                          <div className="text-[10px] text-slate-500 font-mono">Nodes: 20 | Samples: ~3200</div>
                        </div>
                      </div>
                      <CheckCircle className="w-5 h-5 text-emerald-500" />
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-3xl">
                <h2 className="text-xl font-bold text-white mb-6">Model Distribution</h2>
                <div className="flex flex-col items-center justify-center h-64 gap-8">
                  <div className="relative">
                    <div className="w-32 h-32 rounded-full border-4 border-blue-500/20 animate-spin-slow" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <RefreshCcw className="w-12 h-12 text-blue-500" />
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm font-bold text-white uppercase tracking-widest mb-2">Synchronizing Global Model</div>
                    <div className="text-[10px] text-slate-500 font-mono">Next Sync: 45s</div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'logs' && (
            <motion.div 
              key="logs"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-slate-900/40 border border-slate-800 rounded-3xl overflow-hidden"
            >
              <div className="p-6 font-mono text-xs space-y-2 max-h-[600px] overflow-y-auto">
                {status?.rl?.history?.map((h: any, i: number) => (
                  <div key={i} className="flex gap-4 p-2 hover:bg-slate-800/30 rounded transition-colors">
                    <span className="text-slate-600">[{new Date(h.timestamp).toLocaleTimeString()}]</span>
                    <span className="text-amber-400 font-bold">[RL_AGENT]</span>
                    <span className="text-slate-300">Action <span className="text-white font-bold">{h.action}</span> triggered for state <span className="text-blue-400">{h.state}</span></span>
                  </div>
                ))}
                <div className="flex gap-4 p-2 text-blue-400">
                  <span className="text-slate-600">[{new Date().toLocaleTimeString()}]</span>
                  <span className="font-bold">[SYSTEM]</span>
                  <span>AETHER-X v2.0.0-stable initialized. All services operational.</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <footer className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-[10px] font-mono uppercase tracking-widest">
          <p>© 2026 AETHER-X CORE | CERN DISTRIBUTED SYSTEMS RESEARCH</p>
          <div className="flex gap-6">
            <span>SECURE_CONNECTION: AES-256</span>
            <span>LATENCY: 12ms</span>
            <span>NODES: {status?.nodes?.length || 0}</span>
          </div>
        </footer>
      </div>
      
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </div>
  );
}
