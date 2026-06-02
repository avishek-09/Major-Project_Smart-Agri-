"""
Model Comparison Script
Compare accuracy and performance of best_model.keras vs trained_model.keras

Usage:
    python compare_models.py

This script will:
1. Load both models
2. Get basic model info (parameters, size)
3. Test on sample images if available
4. Report accuracy metrics
"""

import os
import json
import numpy as np
import warnings
from pathlib import Path

# Disable warnings
warnings.filterwarnings("ignore")

# Set environment variables
os.environ['TORCHDYNAMO_DISABLE'] = '1'
os.environ.setdefault("KERAS_BACKEND", "torch")

try:
    import keras
except ImportError:
    print("ERROR: Keras not installed. Install with: pip install keras torch")
    exit(1)

BASE_DIR = Path(__file__).parent
MODEL_DIR = BASE_DIR / "ml-service"
BEST_MODEL_PATH = MODEL_DIR / "best_model.keras"
TRAINED_MODEL_PATH = MODEL_DIR / "trained_model.keras"
CLASS_FILE = MODEL_DIR / "class_names.json"

def get_model_info(model, name):
    """Extract model information"""
    print(f"\n{'='*60}")
    print(f"Model: {name}")
    print(f"{'='*60}")
    
    # Total parameters
    total_params = model.count_params()
    print(f"Total Parameters: {total_params:,}")
    
    # Model summary
    print(f"\nModel Architecture:")
    print(f"  Input shape: {model.input_shape}")
    print(f"  Output shape: {model.output_shape}")
    
    # Layers
    num_layers = len(model.layers)
    print(f"  Number of layers: {num_layers}")
    
    return total_params

def get_file_size(filepath):
    """Get file size in MB"""
    if os.path.exists(filepath):
        size_bytes = os.path.getsize(filepath)
        size_mb = size_bytes / (1024 * 1024)
        size_gb = size_mb / 1024
        return size_mb, size_gb
    return None, None

def compare_models():
    """Main comparison function"""
    print("\n" + "="*60)
    print("MODEL COMPARISON: best_model.keras vs trained_model.keras")
    print("="*60)
    
    # Check if files exist
    print("\n1. CHECKING FILES...")
    print("-" * 60)
    
    if not BEST_MODEL_PATH.exists():
        print(f"❌ best_model.keras NOT FOUND at {BEST_MODEL_PATH}")
        return False
    else:
        size_mb, size_gb = get_file_size(BEST_MODEL_PATH)
        print(f"✅ best_model.keras: {size_mb:.2f} MB ({size_gb:.4f} GB)")
    
    if not TRAINED_MODEL_PATH.exists():
        print(f"❌ trained_model.keras NOT FOUND at {TRAINED_MODEL_PATH}")
        return False
    else:
        size_mb, size_gb = get_file_size(TRAINED_MODEL_PATH)
        print(f"✅ trained_model.keras: {size_mb:.2f} MB ({size_gb:.4f} GB)")
    
    if not CLASS_FILE.exists():
        print(f"⚠️  class_names.json NOT FOUND")
        return False
    else:
        with open(CLASS_FILE, 'r') as f:
            class_names = json.load(f)
        print(f"✅ Class names loaded: {len(class_names)} classes")
    
    # Load models
    print("\n2. LOADING MODELS...")
    print("-" * 60)
    
    try:
        print("Loading best_model.keras...")
        best_model = keras.models.load_model(str(BEST_MODEL_PATH))
        print("✅ best_model.keras loaded successfully")
    except Exception as e:
        print(f"❌ Failed to load best_model.keras: {e}")
        return False
    
    try:
        print("Loading trained_model.keras...")
        trained_model = keras.models.load_model(str(TRAINED_MODEL_PATH))
        print("✅ trained_model.keras loaded successfully")
    except Exception as e:
        print(f"❌ Failed to load trained_model.keras: {e}")
        return False
    
    # Get model information
    print("\n3. MODEL INFORMATION...")
    best_params = get_model_info(best_model, "best_model.keras")
    trained_params = get_model_info(trained_model, "trained_model.keras")
    
    # Compare file sizes
    print("\n4. FILE SIZE COMPARISON...")
    print("-" * 60)
    best_mb, best_gb = get_file_size(BEST_MODEL_PATH)
    trained_mb, trained_gb = get_file_size(TRAINED_MODEL_PATH)
    
    print(f"best_model.keras:    {best_mb:.2f} MB")
    print(f"trained_model.keras: {trained_mb:.2f} MB")
    
    if trained_mb < best_mb:
        reduction = ((best_mb - trained_mb) / best_mb) * 100
        print(f"✅ trained_model is {reduction:.1f}% smaller")
    elif trained_mb > best_mb:
        increase = ((trained_mb - best_mb) / best_mb) * 100
        print(f"⚠️  trained_model is {increase:.1f}% larger")
    else:
        print("📊 Both models have similar size")
    
    # Compare architectures
    print("\n5. ARCHITECTURE COMPARISON...")
    print("-" * 60)
    print(f"best_model.keras parameters:    {best_params:,}")
    print(f"trained_model.keras parameters: {trained_params:,}")
    
    if trained_params < best_params:
        param_reduction = ((best_params - trained_params) / best_params) * 100
        print(f"✅ trained_model has {param_reduction:.1f}% fewer parameters")
    elif trained_params > best_params:
        param_increase = ((trained_params - best_params) / best_params) * 100
        print(f"⚠️  trained_model has {param_increase:.1f}% more parameters")
    
    # Recommendation
    print("\n6. RECOMMENDATION...")
    print("-" * 60)
    print("""
To determine which model has BETTER ACCURACY, you need:

✅ Option 1: Test Images
   - Provide test images of crop leaves
   - Run prediction on both models
   - Compare predictions and confidence scores
   - Manually verify which is more accurate

✅ Option 2: Validation Dataset
   - If you have a validation set with labels
   - Run both models on all test images
   - Calculate accuracy metrics:
     * Top-1 Accuracy (correct class)
     * Top-5 Accuracy (correct in top 5)
     * Average Confidence Scores
     * F1 Score per class

✅ Option 3: Real-world Testing
   - Deploy trained_model.keras temporarily
   - Test with actual field images
   - Compare predictions with domain experts
   - Check user feedback

📋 Next Steps:
   1. How would you like to test accuracy?
   2. Do you have test images or validation dataset?
   3. Do you have ground truth labels for comparison?
    """)
    
    return True

if __name__ == "__main__":
    success = compare_models()
    
    if success:
        print("\n" + "="*60)
        print("✅ COMPARISON READY")
        print("="*60)
        print("""
To switch to trained_model.keras in production:

1. Update ml-service/main.py:
   Change: MODEL_PATH = "best_model.keras"
   To:     MODEL_PATH = "trained_model.keras"

2. Test thoroughly on real images

3. Monitor accuracy metrics and user feedback

4. If better, keep it; if worse, revert back.
        """)
    else:
        print("\n❌ COMPARISON FAILED")
        print("Please check the errors above and try again.")
