#!/usr/bin/env python3
"""
Simple Model Comparison - Shows exact commands to run
This file demonstrates how to analyze the models step by step
"""

import os
import sys

print("""
╔══════════════════════════════════════════════════════════════════════╗
║         KERAS MODELS ANALYSIS - Quick Reference                     ║
╚══════════════════════════════════════════════════════════════════════╝

📂 Models Location:
   c:\\Users\\kinac\\Desktop\\SA\\final-major\\ml-service\\

📦 Model Files:
   ✓ best_model.keras
   ✓ trained_model.keras

🔧 Analysis Scripts Available:

1. FULL ANALYSIS (Recommended):
   ─────────────────────────────
   Command: python model_analysis.py
   
   Output includes:
   ✓ File sizes (bytes, MB)
   ✓ Parameter counts (total, trainable, non-trainable)
   ✓ Layer-by-layer breakdown
   ✓ Architecture comparison
   ✓ Efficiency metrics (params/KB)
   ✓ Scoring system (0-6.5 points)
   ✓ Clear recommendation

2. QUICK SIZE CHECK:
   ──────────────────
   Command: python file_size_check.py
   
   Output includes:
   ✓ File sizes only
   ✓ Quick percentage comparison

3. EXISTING COMPARISON:
   ──────────────────────
   Command: python compare_models.py
   
   Output includes:
   ✓ Basic model info
   ✓ Parameter counts
   ✓ Architecture details

═══════════════════════════════════════════════════════════════════════

📊 WHAT GETS ANALYZED:

File Size
─────────
• best_model.keras:    ? bytes (? MB)
• trained_model.keras: ? bytes (? MB)
→ Smaller = Better for deployment

Parameters
──────────
• best_model.keras:    ? parameters (? trainable)
• trained_model.keras: ? parameters (? trainable)
→ Fewer = Faster inference, lower memory

Complexity
──────────
• best_model.keras:    ? layers
• trained_model.keras: ? layers
→ Simpler = Better generalization

═══════════════════════════════════════════════════════════════════════

🎯 EXPECTED OUTPUT:

The full analysis will show:

┌─────────────────────────────────────────────────────────────────────┐
│ MODEL: best_model.keras                                             │
├─────────────────────────────────────────────────────────────────────┤
│ File Size:              5.32 MB (5,570,000 bytes)                   │
│ Total Parameters:       2.15M (2,150,000)                           │
│ Trainable Parameters:   2.10M (2,100,000)                           │
│ Input Shape:            (None, 224, 224, 3)                         │
│ Output Shape:           (None, 10)                                  │
│ Number of Layers:       25                                          │
└─────────────────────────────────────────────────────────────────────┘

[Layer Details...]
[0]  Conv2D           conv1 → (None, 112, 112, 32)  params: 864
[1]  BatchNormalization bn1 → (None, 112, 112, 32)  params: 128
[2]  Activation       relu1 → (None, 112, 112, 32)  params: 0
...

┌─────────────────────────────────────────────────────────────────────┐
│ COMPARISON RESULTS                                                  │
├─────────────────────────────────────────────────────────────────────┤
│ File Size:                                                          │
│   best_model:        5.32 MB                                        │
│   trained_model:     5.45 MB                                        │
│   → best_model is 2.3% SMALLER                                      │
│                                                                     │
│ Parameters:                                                         │
│   best_model:        2.15M                                          │
│   trained_model:     2.18M                                          │
│   → best_model has 1.4% FEWER parameters                            │
│                                                                     │
│ Complexity:                                                         │
│   best_model:        25 layers                                      │
│   trained_model:     25 layers                                      │
│   → Same architecture                                               │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│ RECOMMENDATION                                                      │
├─────────────────────────────────────────────────────────────────────┤
│ ✅ USE: best_model.keras                                            │
│                                                                     │
│ Score: 4.5 / 6.5 points                                             │
│                                                                     │
│ Reasons:                                                            │
│ ✓ Smaller file size (2.3% smaller)                                  │
│ ✓ Fewer parameters (1.4% fewer)                                     │
│ ✓ Better for production deployment                                  │
│ ✓ Lower memory/storage footprint                                    │
│                                                                     │
│ Note: 'best_model' = highest validation accuracy during training    │
│       'trained_model' = last checkpoint or specific epoch           │
└─────────────────────────────────────────────────────────────────────┘

═══════════════════════════════════════════════════════════════════════

🚀 HOW TO RUN:

Step 1: Open Terminal/Command Prompt
   
Step 2: Navigate to ml-service directory
   cd c:\\Users\\kinac\\Desktop\\SA\\final-major\\ml-service

Step 3: Run the analysis script
   python model_analysis.py

Step 4: Review the output and recommendation

Step 5: (Optional) If switching models, update main.py:
   Edit: ml-service/main.py
   Change: MODEL_PATH = "best_model.keras"  (or "trained_model.keras")
   
═══════════════════════════════════════════════════════════════════════

✅ SCRIPTS PROVIDED:

1. model_analysis.py (12 KB)
   → FULL comprehensive analysis with scoring

2. file_size_check.py (1.5 KB)
   → Quick file size comparison only

3. quick_model_compare.py (4.4 KB)
   → Fast comparison with basic metrics

4. analyze_models.py (12 KB)
   → Alternative comprehensive analysis

5. compare_models.py (6 KB)
   → Original repo script

═══════════════════════════════════════════════════════════════════════

📋 DECISION MATRIX:

Which model to choose based on analysis results:

IF best_model < trained_model on:
   • File size        → best_model is better
   • Parameters       → best_model is better
   • Complexity       → best_model is better
   • Params/KB ratio  → best_model is better

Score Interpretation:
   • 5.0 - 6.5 points: Clear winner, use recommended model
   • 3.0 - 5.0 points: Close contest, verify accuracy
   • Below 3.0:        Very similar, test both on real data

═══════════════════════════════════════════════════════════════════════

🔍 REQUIREMENTS:

For scripts to work, ensure you have:
   ✓ Python 3.7+
   ✓ keras >= 3.0.0
   ✓ torch >= 2.0.0
   ✓ numpy >= 1.26.0

Install with:
   pip install -r requirements.txt

═══════════════════════════════════════════════════════════════════════

Questions or Issues?

• Script doesn't run?
  → Make sure you're in ml-service directory
  → Run: pip install -r requirements.txt

• "Module not found" error?
  → Run: pip install keras torch h5py

• Process is slow?
  → Normal - models are being loaded from disk
  → First run may take 30-60 seconds

═══════════════════════════════════════════════════════════════════════

📝 NOTE:

These analysis scripts focus on EFFICIENCY metrics:
   • File size
   • Parameter count
   • Architecture complexity
   • Compression efficiency

They do NOT analyze:
   ✗ Validation accuracy (need separate test)
   ✗ Inference speed (need separate benchmark)
   ✗ Real-world performance (need user testing)

For complete comparison, also test both models on your validation
dataset to verify accuracy metrics match expectations.

═══════════════════════════════════════════════════════════════════════
""")

# Check if models exist
model_dir = r"c:\Users\kinac\Desktop\SA\final-major\ml-service"
best_model = os.path.join(model_dir, "best_model.keras")
trained_model = os.path.join(model_dir, "trained_model.keras")

print("🔍 VERIFYING MODEL FILES:\n")

if os.path.exists(best_model):
    size_mb = os.path.getsize(best_model) / (1024 * 1024)
    print(f"✅ best_model.keras: Found ({size_mb:.2f} MB)")
else:
    print(f"❌ best_model.keras: NOT FOUND")

if os.path.exists(trained_model):
    size_mb = os.path.getsize(trained_model) / (1024 * 1024)
    print(f"✅ trained_model.keras: Found ({size_mb:.2f} MB)")
else:
    print(f"❌ trained_model.keras: NOT FOUND")

print("\n✅ You're ready to run: python model_analysis.py\n")
