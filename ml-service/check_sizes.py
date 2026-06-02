import os

# File paths
model_dir = r"c:\Users\kinac\Desktop\SA\final-major\ml-service"
best_path = os.path.join(model_dir, "best_model.keras")
trained_path = os.path.join(model_dir, "trained_model.keras")

# Check file sizes
if os.path.exists(best_path):
    best_size = os.path.getsize(best_path)
    print(f"best_model.keras: {best_size:,} bytes ({best_size/1024/1024:.2f} MB)")
else:
    print(f"best_model.keras: NOT FOUND")

if os.path.exists(trained_path):
    trained_size = os.path.getsize(trained_path)
    print(f"trained_model.keras: {trained_size:,} bytes ({trained_size/1024/1024:.2f} MB)")
else:
    print(f"trained_model.keras: NOT FOUND")
