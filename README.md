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

- # AETHER-X v2.1

### Autonomous Federated Cognitive Intelligence System

---

## Overview

AETHER-X v2.1 is a production-grade distributed AI infrastructure designed to simulate autonomous system intelligence in large-scale environments. The system combines federated learning, deep anomaly detection, reinforcement learning, and a centralized cognitive reasoning engine to enable real-time monitoring, decision-making, and self-healing across distributed nodes.

The architecture is inspired by real-world scientific and high-performance computing environments, where reliability, scalability, and intelligent automation are critical.

---

## Core Objectives

* Detect anomalies in distributed systems using ensemble machine learning models
* Enable privacy-preserving learning via federated aggregation
* Implement a centralized cognitive brain for reasoning and decision-making
* Automate recovery actions using reinforcement learning
* Continuously improve system performance through adaptive learning

---

## System Architecture

AETHER-X follows a modular, microservices-oriented architecture composed of five primary layers:

### 1. Distributed Node Layer

Simulates multiple independent nodes generating system-level metrics such as CPU usage, memory consumption, latency, and error rates. Each node performs local inference and contributes to global learning without sharing raw data.

### 2. Anomaly Detection Layer

Implements an ensemble approach combining:

* Statistical Modeling (Mahalanobis Distance)
* Rule-Based Thresholding
* Deep Learning (LSTM Autoencoder for time-series reconstruction)

The ensemble produces a unified anomaly score along with a confidence metric.

### 3. Federated Learning Layer

Uses the Federated Averaging (FedAvg) algorithm to aggregate model updates from distributed nodes. This ensures continuous global model improvement while maintaining data privacy.

### 4. Cognitive Brain Engine

The central intelligence system responsible for:

* Multi-factor decision fusion
* Failure pattern recognition
* Historical memory retrieval with temporal decay
* Explainable reasoning (XAI)
* Action planning and execution

The brain integrates outputs from anomaly detection, reinforcement learning, and historical performance to determine optimal system actions.

### 5. Self-Healing Reinforcement Layer

Implements a reinforcement learning agent that learns optimal recovery strategies such as:

* Service restart
* Resource scaling
* Node isolation
* Rollback operations

The agent is trained using system stability as a reward signal.

---

## Cognitive Brain Design

The Cognitive Brain Engine is the core innovation of AETHER-X v2.1.

### Decision Fusion Engine

Combines multiple signals:

* Anomaly score and confidence
* Reinforcement learning recommendations
* Historical success rates

Final decisions are computed using weighted fusion logic, prioritizing both safety and efficiency.

### Explainable AI (XAI)

Every decision includes a structured explanation describing:

* Why an anomaly was detected
* Which signals influenced the decision
* Why a specific action was chosen

This ensures transparency and auditability in critical systems.

### Failure Pattern Detection

Identifies complex system states such as:

* Resource exhaustion (high CPU + high latency + errors)
* Network bottlenecks
* Memory leaks

Pattern recognition enables targeted and context-aware recovery strategies.

### Adaptive Learning (Brain Optimizer)

Tracks outcomes of past decisions and dynamically updates internal weights to improve future performance. The system evolves continuously based on feedback.

### Memory System

Uses vector-based similarity with temporal decay:

* Recent events are prioritized
* Historical patterns influence decisions
* Prevents outdated knowledge from dominating reasoning

---

## Deep Learning: LSTM Autoencoder

The LSTM Autoencoder models temporal system behavior.

### Functionality

* Learns normal sequences of system metrics
* Reconstructs expected behavior
* Detects anomalies using reconstruction error (MSE)

### Integration

The LSTM contributes to the ensemble anomaly score:

* 40% Statistical
* 30% LSTM (deep learning)
* 30% Rule-based

This hybrid approach improves robustness and reduces false positives.

---

## Federated Learning

* Each node trains locally on its own data
* Model updates are aggregated using FedAvg
* Global model is redistributed periodically

This approach ensures scalability and privacy preservation across distributed environments.

---

## Data Pipeline

* Simulated streaming ingestion (Kafka-like behavior)
* Batch aggregation and processing (Spark-like pipeline)
* Structured logging and metrics tracking

---

## System Workflow

The system follows a continuous intelligence loop:

Predict → Detect → Analyze → Decide → Act → Learn

1. Nodes generate real-time metrics
2. Anomalies are detected using ensemble models
3. Brain analyzes patterns and retrieves memory
4. RL agent proposes actions
5. Brain selects optimal action
6. System executes recovery
7. Outcome is logged and learned

---

## Key Features

* Distributed multi-agent simulation
* Federated learning with privacy preservation
* Deep learning-based anomaly detection
* Hybrid cognitive reasoning engine
* Explainable AI decision-making
* Reinforcement learning-based self-healing
* Adaptive system optimization over time

---

## Project Structure

```
src/
├── brain/
│   ├── CognitiveBrain.ts
│   ├── DecisionEngine.ts
│   ├── ReasoningEngine.ts
│   ├── PatternDetector.ts
│   ├── Planner.ts
│   └── BrainOptimizer.ts
│
├── models/
│   ├── AnomalyEnsemble.ts
│   ├── LSTMAnomaly.ts
│   ├── FederatedAggregator.ts
│   └── RLAgent.ts
│
├── services/
│   ├── AnomalyService.ts
│   ├── FederatedService.ts
│   ├── RLService.ts
│   ├── DataService.ts
│   └── BrainService.ts
│
├── utils/
│   ├── VectorStore.ts
│   ├── MetricsGenerator.ts
│   └── Logger.ts
│
server.ts
```

---

## Deployment

The system is containerized and supports orchestration via Kubernetes.

* Docker-based service isolation
* Kubernetes deployment configuration
* Scalable multi-node simulation
* CI/CD integration ready

---

## Use Cases

* Scientific computing infrastructure monitoring
* High-performance cluster management
* Industrial IoT anomaly detection
* Autonomous system reliability engineering
* Distributed AI experimentation platforms

---

## Future Enhancements

* Graph-based system dependency modeling
* Predictive anomaly forecasting
* Advanced reinforcement learning (PPO/DQN)
* Uncertainty-aware decision making
* Real-time distributed deployment

---

## Conclusion

AETHER-X v2.1 demonstrates how distributed machine learning, cognitive reasoning, and autonomous decision systems can be integrated into a unified platform. It reflects a shift from reactive monitoring systems to proactive, self-evolving intelligent infrastructures.

This project highlights the convergence of machine learning, systems engineering, and artificial intelligence into a single scalable architecture.



