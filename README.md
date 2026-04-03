# AETHER-X v2.1: Advanced Autonomous Federated Intelligence
<img width="1902" height="852" alt="Screenshot 2026-04-03 082227" src="https://github.com/user-attachments/assets/59da8e45-8bc4-4ece-bfb8-ae9d0294bbff" />
<img width="1901" height="841" alt="Screenshot 2026-04-03 082329" src="https://github.com/user-attachments/assets/a088c390-6c3f-4f05-b16e-c55d8e7255b3" />
<img width="1898" height="851" alt="Screenshot 2026-04-03 082420" src="https://github.com/user-attachments/assets/ad68d3ab-6a39-4617-b353-053312ce67e0" />
<img width="1920" height="842" alt="Screenshot 2026-04-03 082508" src="https://github.com/user-attachments/assets/b2a67236-5916-421a-a726-48c8f823af16" />

AETHER-X v2.1 is a production-grade distributed AI system designed for high-availability scientific infrastructure (CERN-scale). It features an upgraded **Cognitive Brain Engine** with adaptive learning and an **LSTM Autoencoder** for deep time-series anomaly detection.

## 🧠 New Features in v2.1

### 1. Cognitive Brain v2.1 (Adaptive Intelligence)
*   **Decision Fusion Engine**: Combines rule-based safety, RL suggestions, and historical success rates using weighted fusion logic.
*   **Explainable AI (XAI)**: Every decision includes a detailed natural language reasoning string explaining "why" an action was taken.
*   **Failure Pattern Detection**: Detects complex multi-metric patterns like *Resource Exhaustion*, *Network Bottlenecks*, and *Memory Leaks*.
*   **Adaptive Learning**: A `BrainOptimizer` tracks the success of actions and dynamically updates decision weights over time.

### 2. Deep Anomaly Detection (LSTM Autoencoder)
*   **Temporal Awareness**: Uses an LSTM-based Autoencoder to learn "normal" system temporal behavior.
*   **Reconstruction Error**: Detects anomalies based on Mean Squared Error (MSE) between original and reconstructed sequences.
*   **Ensemble Integration**: Works alongside Mahalanobis distance and rule-based models in a weighted ensemble (40% Statistical, 30% Rules, 30% LSTM).

## 🏗️ Upgraded Architecture

*   **DecisionEngine**: Fuses multiple intelligence sources into a single, explainable action.
*   **PatternDetector**: Identifies high-level system states from raw metrics.
*   **BrainOptimizer**: Implements the feedback loop for continuous brain improvement.
*   **LSTMAnomaly**: TensorFlow.js powered deep learning model for time-series analysis.

## 📁 Project Structure

```
/src
  /brain
    ├── CognitiveBrain.ts (Orchestrator)
    ├── DecisionEngine.ts (NEW: Fusion & XAI)
    ├── PatternDetector.ts (NEW: Pattern Recognition)
    ├── BrainOptimizer.ts (NEW: Adaptive Learning)
    ├── ReasoningEngine.ts (Hybrid Logic)
    └── Planner.ts (Execution Planning)
  /models
    ├── LSTMAnomaly.ts (NEW: Deep Learning Model)
    ├── AnomalyEnsemble.ts (Statistical Model)
    ├── FederatedAggregator.ts (FedAvg)
    └── RLAgent.ts (Q-Learning)
  /utils
    ├── SequenceGenerator.ts (NEW: LSTM Data Prep)
    ├── VectorStore.ts (RAG with Time Decay)
    └── Logger.ts (Structured Logging)
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Gemini API Key (set as `GEMINI_API_KEY` in environment)

### Installation
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the system:
   ```bash
   npm run dev
   ```

## 🛠 API Endpoints

- `GET /api/status`: Overall system health and brain state.
- `GET /api/anomalies`: List of detected system anomalies.
- `GET /api/logs`: Real-time system event logs.
- `POST /api/test/anomaly`: Manually trigger a system anomaly for testing.

## 🛡 Security & Reliability
- **Federated Privacy**: No raw metrics leave the nodes; only model gradients/weights are aggregated.
- **Reasoning Confidence**: The Brain assigns confidence scores to all decisions, allowing for human-in-the-loop overrides in critical scenarios.
- **Fault Tolerance**: Distributed architecture ensures the system continues to function even if individual nodes fail.


