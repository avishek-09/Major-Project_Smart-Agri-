#!/usr/bin/env python3
"""
Comprehensive Keras Model Analysis
This script loads and analyzes both models and generates a detailed comparison report
"""

import os
import sys
import warnings
import json
from pathlib import Path

# Suppress warnings
warnings.filterwarnings("ignore")

# Set environment variables
os.environ['TORCHDYNAMO_DISABLE'] = '1'
os.environ.setdefault("KERAS_BACKEND", "torch")

# Try to import keras
try:
    import keras
    import keras.backend as K
    print("✅ Keras imported successfully")
except ImportError as e:
    print(f"❌ Failed to import keras: {e}")
    print("   Try: pip install keras torch h5py")
    sys.exit(1)

# Paths
BASE_DIR = Path(__file__).parent
BEST_MODEL_PATH = BASE_DIR / "best_model.keras"
TRAINED_MODEL_PATH = BASE_DIR / "trained_model.keras"

def format_size(bytes_val):
    """Convert bytes to human readable format"""
    for unit in ['B', 'KB', 'MB', 'GB']:
        if bytes_val < 1024:
            return f"{bytes_val:.2f} {unit}"
        bytes_val /= 1024
    return f"{bytes_val:.2f} TB"

def format_params(params):
    """Format parameter count"""
    if params >= 1_000_000:
        return f"{params / 1_000_000:.2f}M"
    elif params >= 1_000:
        return f"{params / 1_000:.2f}K"
    return f"{params}"

def analyze_model(model_path, model_name):
    """Load and analyze a model"""
    print(f"\n{'='*70}")
    print(f"📦 ANALYZING: {model_name}")
    print(f"{'='*70}")
    
    if not model_path.exists():
        print(f"❌ File not found: {model_path}")
        return None
    
    try:
        # Load model
        print(f"⏳ Loading model...")
        model = keras.models.load_model(str(model_path))
        print(f"✅ Model loaded successfully")
        
        # Get file size
        file_size = os.path.getsize(str(model_path))
        
        # Get parameters
        total_params = model.count_params()
        trainable_params = sum([K.count_params(w) for w in model.trainable_weights])
        non_trainable_params = total_params - trainable_params
        
        # Get architecture info
        num_layers = len(model.layers)
        input_shape = model.input_shape
        output_shape = model.output_shape
        
        print(f"\n📊 FILE METRICS:")
        print(f"   Size: {format_size(file_size)} ({file_size:,} bytes)")
        
        print(f"\n🧮 PARAMETER METRICS:")
        print(f"   Total:       {format_params(total_params)} ({total_params:,})")
        print(f"   Trainable:   {format_params(trainable_params)} ({trainable_params:,})")
        print(f"   Non-train:   {format_params(non_trainable_params)} ({non_trainable_params:,})")
        
        print(f"\n🏗️  ARCHITECTURE:")
        print(f"   Layers:      {num_layers}")
        print(f"   Input:       {input_shape}")
        print(f"   Output:      {output_shape}")
        
        print(f"\n📋 LAYER DETAILS:")
        total_layer_params = 0
        for i, layer in enumerate(model.layers):
            layer_params = layer.count_params()
            total_layer_params += layer_params
            layer_config = layer.get_config()
            layer_class = layer.__class__.__name__
            
            params_str = f"{layer_params:,}" if layer_params > 0 else "0"
            print(f"   [{i:2d}] {layer_class:20s} {layer.name:25s} {layer.output_shape!s:30s} {params_str:>10s}")
        
        return {
            'model': model,
            'file_size': file_size,
            'total_params': total_params,
            'trainable_params': trainable_params,
            'non_trainable_params': non_trainable_params,
            'num_layers': num_layers,
            'input_shape': input_shape,
            'output_shape': output_shape,
            'layers': model.layers
        }
        
    except Exception as e:
        print(f"❌ Error analyzing {model_name}: {e}")
        import traceback
        traceback.print_exc()
        return None

def compare_models(best_info, trained_info):
    """Compare two models"""
    print(f"\n\n{'='*70}")
    print("📊 DETAILED COMPARISON")
    print(f"{'='*70}")
    
    # File size comparison
    size_diff = best_info['file_size'] - trained_info['file_size']
    size_pct = abs(size_diff) / max(best_info['file_size'], trained_info['file_size']) * 100
    
    print(f"\n📁 FILE SIZE:")
    print(f"   best_model:    {format_size(best_info['file_size']):>12s} ({best_info['file_size']:,} bytes)")
    print(f"   trained_model: {format_size(trained_info['file_size']):>12s} ({trained_info['file_size']:,} bytes)")
    if size_diff > 0:
        print(f"   Difference:    +{format_size(size_diff)} ({size_pct:.1f}% larger)")
    else:
        print(f"   Difference:    {format_size(size_diff)} ({size_pct:.1f}% smaller)")
    
    # Parameter comparison
    param_diff = best_info['total_params'] - trained_info['total_params']
    param_pct = abs(param_diff) / max(best_info['total_params'], trained_info['total_params']) * 100
    
    print(f"\n🧮 PARAMETERS:")
    print(f"   best_model:    {format_params(best_info['total_params']):>12s} ({best_info['total_params']:,})")
    print(f"   trained_model: {format_params(trained_info['total_params']):>12s} ({trained_info['total_params']:,})")
    if param_diff > 0:
        print(f"   Difference:    +{format_params(param_diff)} ({param_pct:.1f}% more)")
    else:
        print(f"   Difference:    {format_params(param_diff)} ({param_pct:.1f}% fewer)")
    
    # Trainable ratio
    best_trainable_pct = (best_info['trainable_params'] / best_info['total_params']) * 100
    trained_trainable_pct = (trained_info['trainable_params'] / trained_info['total_params']) * 100
    
    print(f"\n🔄 TRAINABLE RATIO:")
    print(f"   best_model:    {best_trainable_pct:.1f}%")
    print(f"   trained_model: {trained_trainable_pct:.1f}%")
    
    # Layer complexity
    layer_diff = best_info['num_layers'] - trained_info['num_layers']
    
    print(f"\n🏛️  COMPLEXITY:")
    print(f"   best_model:    {best_info['num_layers']} layers")
    print(f"   trained_model: {trained_info['num_layers']} layers")
    if layer_diff != 0:
        print(f"   Difference:    {abs(layer_diff)} {'more' if layer_diff > 0 else 'fewer'} layers")
    
    # Efficiency metrics
    best_ppkb = best_info['total_params'] / (best_info['file_size'] / 1024)
    trained_ppkb = trained_info['total_params'] / (trained_info['file_size'] / 1024)
    
    print(f"\n⚡ EFFICIENCY (params/KB):")
    print(f"   best_model:    {best_ppkb:.2f} params/KB")
    print(f"   trained_model: {trained_ppkb:.2f} params/KB")
    
    return {
        'size_diff': size_diff,
        'size_pct': size_pct,
        'param_diff': param_diff,
        'param_pct': param_pct,
        'layer_diff': layer_diff,
        'best_ppkb': best_ppkb,
        'trained_ppkb': trained_ppkb
    }

def make_recommendation(best_info, trained_info, comparison):
    """Make recommendation based on comparison"""
    print(f"\n\n{'='*70}")
    print("🏆 RECOMMENDATION & SCORING")
    print(f"{'='*70}\n")
    
    scores = {'best': 0, 'trained': 0}
    reasons = {'best': [], 'trained': []}
    
    # Score 1: File size (smaller is better)
    if best_info['file_size'] < trained_info['file_size']:
        scores['best'] += 2
        reasons['best'].append(f"Smaller file size ({format_size(best_info['file_size'])} vs {format_size(trained_info['file_size'])})")
    else:
        scores['trained'] += 2
        reasons['trained'].append(f"Smaller file size ({format_size(trained_info['file_size'])} vs {format_size(best_info['file_size'])})")
    
    # Score 2: Parameter count (fewer is better)
    if best_info['total_params'] < trained_info['total_params']:
        scores['best'] += 2
        reasons['best'].append(f"Fewer parameters ({format_params(best_info['total_params'])} vs {format_params(trained_info['total_params'])})")
    else:
        scores['trained'] += 2
        reasons['trained'].append(f"Fewer parameters ({format_params(trained_info['total_params'])} vs {format_params(best_info['total_params'])})")
    
    # Score 3: Complexity (simpler is better)
    if best_info['num_layers'] < trained_info['num_layers']:
        scores['best'] += 1
        reasons['best'].append(f"Simpler architecture ({best_info['num_layers']} layers vs {trained_info['num_layers']})")
    elif best_info['num_layers'] > trained_info['num_layers']:
        scores['trained'] += 1
        reasons['trained'].append(f"Simpler architecture ({trained_info['num_layers']} layers vs {best_info['num_layers']})")
    else:
        scores['best'] += 0.5
        scores['trained'] += 0.5
    
    # Score 4: Efficiency
    if comparison['best_ppkb'] > comparison['trained_ppkb']:
        scores['best'] += 1
        reasons['best'].append(f"Better parameter density ({comparison['best_ppkb']:.2f} vs {comparison['trained_ppkb']:.2f} params/KB)")
    else:
        scores['trained'] += 1
        reasons['trained'].append(f"Better parameter density ({comparison['trained_ppkb']:.2f} vs {comparison['best_ppkb']:.2f} params/KB)")
    
    print("📊 SCORING BREAKDOWN:\n")
    print(f"🥇 best_model.keras: {scores['best']:.1f}/6.5 points")
    for reason in reasons['best']:
        print(f"   ✓ {reason}")
    
    print(f"\n🥈 trained_model.keras: {scores['trained']:.1f}/6.5 points")
    for reason in reasons['trained']:
        print(f"   ✓ {reason}")
    
    print(f"\n{'─'*70}")
    print("💡 FINAL RECOMMENDATION:\n")
    
    if scores['best'] > scores['trained']:
        print("✅ USE: best_model.keras\n")
        print("   ✓ More efficient and optimized")
        print("   ✓ Better for production deployment")
        print("   ✓ Lower memory/storage footprint")
        if best_info['file_size'] < trained_info['file_size']:
            print(f"   ✓ {comparison['size_pct']:.1f}% smaller file size")
        if best_info['total_params'] < trained_info['total_params']:
            print(f"   ✓ {comparison['param_pct']:.1f}% fewer parameters")
    elif scores['trained'] > scores['best']:
        print("✅ USE: trained_model.keras\n")
        print("   ✓ More efficient for your use case")
        print("   ✓ Better for production deployment")
        print("   ✓ Lower memory/storage footprint")
        if trained_info['file_size'] < best_info['file_size']:
            print(f"   ✓ {comparison['size_pct']:.1f}% smaller file size")
        if trained_info['total_params'] < best_info['total_params']:
            print(f"   ✓ {comparison['param_pct']:.1f}% fewer parameters")
    else:
        print("⚠️  MODELS ARE SIMILAR\n")
        print("   • Both models are comparable in efficiency")
        print("   • Choose based on validation accuracy")
        print("   • Test both on your dataset")
    
    print("\n   📝 NOTE:")
    print("   • 'best_model' = highest validation accuracy during training")
    print("   • 'trained_model' = last checkpoint or specific epoch")
    print("   • Choose the one with BOTH high accuracy AND efficiency")

def main():
    """Main execution"""
    print("\n" + "="*70)
    print("🤖 KERAS MODEL COMPARISON ANALYSIS")
    print("="*70)
    
    print(f"\n📂 Working directory: {BASE_DIR}")
    print(f"   Best model:   {BEST_MODEL_PATH}")
    print(f"   Trained model: {TRAINED_MODEL_PATH}")
    
    # Analyze both models
    best_info = analyze_model(BEST_MODEL_PATH, "best_model.keras")
    if best_info is None:
        print("❌ Failed to analyze best_model.keras")
        sys.exit(1)
    
    trained_info = analyze_model(TRAINED_MODEL_PATH, "trained_model.keras")
    if trained_info is None:
        print("❌ Failed to analyze trained_model.keras")
        sys.exit(1)
    
    # Compare models
    comparison = compare_models(best_info, trained_info)
    
    # Make recommendation
    make_recommendation(best_info, trained_info, comparison)
    
    print(f"\n{'='*70}\n")
    print("✅ Analysis complete!")

if __name__ == '__main__':
    main()
