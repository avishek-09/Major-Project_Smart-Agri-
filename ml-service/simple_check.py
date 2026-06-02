import os

# Get file sizes
model_dir = r"c:\Users\kinac\Desktop\SA\final-major\ml-service"
best = os.path.join(model_dir, "best_model.keras")
trained = os.path.join(model_dir, "trained_model.keras")

print("="*70)
print("MODEL FILE ANALYSIS")
print("="*70)

if os.path.exists(best):
    best_size = os.path.getsize(best)
    best_mb = best_size / 1024 / 1024
    print(f"\nbest_model.keras:")
    print(f"  Bytes: {best_size:,}")
    print(f"  MB:    {best_mb:.2f}")
else:
    print(f"\nbest_model.keras: NOT FOUND")
    best_size = None

if os.path.exists(trained):
    trained_size = os.path.getsize(trained)
    trained_mb = trained_size / 1024 / 1024
    print(f"\ntrained_model.keras:")
    print(f"  Bytes: {trained_size:,}")
    print(f"  MB:    {trained_mb:.2f}")
else:
    print(f"\ntrained_model.keras: NOT FOUND")
    trained_size = None

if best_size and trained_size:
    print(f"\n{'-'*70}")
    diff = best_size - trained_size
    pct = abs(diff) / max(best_size, trained_size) * 100
    if diff > 0:
        print(f"trained_model is {pct:.1f}% smaller ({abs(diff):,} bytes)")
    else:
        print(f"trained_model is {pct:.1f}% larger ({abs(diff):,} bytes)")
    print(f"Ratio: {max(best_size, trained_size) / min(best_size, trained_size):.2f}x")

print(f"\n{'='*70}\n")

# Try to load models
print("Attempting to load models with Keras...\n")
try:
    import os
    os.environ['TORCHDYNAMO_DISABLE'] = '1'
    os.environ.setdefault("KERAS_BACKEND", "torch")
    
    import keras
    import warnings
    warnings.filterwarnings("ignore")
    
    print("Loading best_model.keras...")
    best_model = keras.models.load_model(best)
    best_params = best_model.count_params()
    print(f"✓ Loaded: {best_params:,} parameters")
    
    print("\nLoading trained_model.keras...")
    trained_model = keras.models.load_model(trained)
    trained_params = trained_model.count_params()
    print(f"✓ Loaded: {trained_params:,} parameters")
    
    print(f"\n{'-'*70}")
    print("PARAMETER COMPARISON:")
    if best_params < trained_params:
        pct = (trained_params - best_params) / trained_params * 100
        print(f"best_model has {pct:.1f}% fewer parameters")
    elif trained_params < best_params:
        pct = (best_params - trained_params) / best_params * 100
        print(f"trained_model has {pct:.1f}% fewer parameters")
    else:
        print("Both models have the same number of parameters")
    
    print(f"\nbest_model:    {best_params:,} params")
    print(f"trained_model: {trained_params:,} params")
    
except ImportError as e:
    print(f"✗ Could not import Keras: {e}")
    print("  Run: pip install keras torch h5py")
except Exception as e:
    print(f"✗ Error: {e}")
