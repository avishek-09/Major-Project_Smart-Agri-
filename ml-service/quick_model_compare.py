#!/usr/bin/env python3
"""Quick Keras Model Comparison"""
import os
import sys
import warnings

# Disable warnings
warnings.filterwarnings("ignore")

# Set environment variables (same as compare_models.py)
os.environ['TORCHDYNAMO_DISABLE'] = '1'
os.environ.setdefault("KERAS_BACKEND", "torch")

# Add verbose error handling
try:
    import keras
    print("✓ Keras imported successfully")
except ImportError as e:
    print(f"✗ Error importing keras: {e}")
    print("Try: pip install keras torch")
    sys.exit(1)

model_dir = r"c:\Users\kinac\Desktop\SA\final-major\ml-service"
best_path = os.path.join(model_dir, "best_model.keras")
trained_path = os.path.join(model_dir, "trained_model.keras")

print(f"\n📂 Directory: {model_dir}")
print(f"✓ best_model exists: {os.path.exists(best_path)}")
print(f"✓ trained_model exists: {os.path.exists(trained_path)}")

def analyze_model(path, name):
    """Analyze a single model"""
    print(f"\n\n{'='*70}")
    print(f"ANALYZING: {name}")
    print(f"{'='*70}")
    try:
        model = keras.models.load_model(path)
        file_size = os.path.getsize(path)
        total_params = model.count_params()
        trainable_params = sum([keras.backend.count_params(w) for w in model.trainable_weights])
        
        print(f"\n📊 METRICS:")
        print(f"  File Size:           {file_size:,} bytes ({file_size/1024/1024:.2f} MB)")
        print(f"  Total Parameters:    {total_params:,}")
        print(f"  Trainable Params:    {trainable_params:,}")
        print(f"  Input Shape:         {model.input_shape}")
        print(f"  Output Shape:        {model.output_shape}")
        print(f"  Number of Layers:    {len(model.layers)}")
        
        print(f"\n📋 LAYER BREAKDOWN:")
        for i, layer in enumerate(model.layers):
            params = layer.count_params()
            print(f"  [{i:2d}] {layer.__class__.__name__:20s} {layer.name:25s} params: {params:>10,}")
        
        return {
            'file_size': file_size,
            'total_params': total_params,
            'trainable_params': trainable_params,
            'num_layers': len(model.layers),
            'model': model
        }
    except Exception as e:
        print(f"✗ Error analyzing {name}: {e}")
        import traceback
        traceback.print_exc()
        return None

# Analyze both models
best_info = analyze_model(best_path, "best_model.keras")
trained_info = analyze_model(trained_path, "trained_model.keras")

if best_info and trained_info:
    print(f"\n\n{'='*70}")
    print("COMPARISON RESULTS")
    print(f"{'='*70}")
    
    size_diff = best_info['file_size'] - trained_info['file_size']
    param_diff = best_info['total_params'] - trained_info['total_params']
    
    print(f"\n📁 FILE SIZE:")
    print(f"  best_model:   {best_info['file_size']:>10,} bytes ({best_info['file_size']/1024/1024:.2f} MB)")
    print(f"  trained_model:{trained_info['file_size']:>10,} bytes ({trained_info['file_size']/1024/1024:.2f} MB)")
    print(f"  Difference:   {abs(size_diff):>10,} bytes ({'SMALLER' if size_diff < 0 else 'LARGER'})")
    
    print(f"\n🧮 PARAMETERS:")
    print(f"  best_model:   {best_info['total_params']:>12,}")
    print(f"  trained_model:{trained_info['total_params']:>12,}")
    print(f"  Difference:   {abs(param_diff):>12,} ({'FEWER' if param_diff < 0 else 'MORE'})")
    
    print(f"\n🏛️  COMPLEXITY:")
    print(f"  best_model:    {best_info['num_layers']:>2d} layers")
    print(f"  trained_model: {trained_info['num_layers']:>2d} layers")
    
    # Recommendation
    print(f"\n\n{'='*70}")
    print("RECOMMENDATION")
    print(f"{'='*70}\n")
    
    score_best = 0
    score_trained = 0
    
    if best_info['file_size'] < trained_info['file_size']:
        score_best += 1
    else:
        score_trained += 1
    
    if best_info['total_params'] < trained_info['total_params']:
        score_best += 1
    else:
        score_trained += 1
    
    if best_info['num_layers'] <= trained_info['num_layers']:
        score_best += 1
    else:
        score_trained += 1
    
    print(f"SCORES: best_model={score_best}, trained_model={score_trained}\n")
    
    if score_best >= score_trained:
        print("✅ RECOMMENDATION: USE best_model.keras")
        print("   • More efficient (smaller/fewer parameters)")
        print("   • Better for production deployment")
    else:
        print("✅ RECOMMENDATION: USE trained_model.keras")
        print("   • More efficient (smaller/fewer parameters)")
        print("   • Better for production deployment")
    
    print(f"\n{'='*70}\n")
