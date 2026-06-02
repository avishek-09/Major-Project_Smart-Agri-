import os
import sys

# Add to path
sys.path.insert(0, r"c:\Users\kinac\Desktop\SA\final-major\ml-service")

model_dir = r"c:\Users\kinac\Desktop\SA\final-major\ml-service"
best_path = os.path.join(model_dir, "best_model.keras")
trained_path = os.path.join(model_dir, "trained_model.keras")

print("="*70)
print("KERAS MODEL FILE SIZE ANALYSIS")
print("="*70)

print(f"\nDirectory: {model_dir}\n")

# Check file sizes
try:
    best_size = os.path.getsize(best_path)
    best_mb = best_size / (1024 * 1024)
    print(f"best_model.keras:")
    print(f"  File size: {best_size:,} bytes")
    print(f"  File size: {best_mb:.2f} MB")
except Exception as e:
    print(f"Error reading best_model.keras: {e}")

try:
    trained_size = os.path.getsize(trained_path)
    trained_mb = trained_size / (1024 * 1024)
    print(f"\ntrained_model.keras:")
    print(f"  File size: {trained_size:,} bytes")
    print(f"  File size: {trained_mb:.2f} MB")
except Exception as e:
    print(f"Error reading trained_model.keras: {e}")

# Comparison
if os.path.exists(best_path) and os.path.exists(trained_path):
    print(f"\n{'─'*70}")
    print("COMPARISON:")
    diff = trained_size - best_size
    pct = abs(diff) / max(best_size, trained_size) * 100
    if diff > 0:
        print(f"  trained_model is {pct:.1f}% LARGER ({diff:,} bytes more)")
    else:
        print(f"  trained_model is {pct:.1f}% SMALLER ({abs(diff):,} bytes less)")
    print(f"\n  Ratio: {best_size / trained_size:.2f}x")

print(f"\n{'='*70}\n")
