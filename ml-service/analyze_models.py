#!/usr/bin/env python3
"""
Comprehensive Keras Model Comparison Analysis
Compares best_model.keras and trained_model.keras
"""

import os
import json
import keras
import numpy as np


def get_model_info(model_path):
    """Load model and extract detailed information"""
    model = keras.models.load_model(model_path)
    
    # Basic metrics
    file_size = os.path.getsize(model_path)
    total_params = model.count_params()
    
    # Count trainable and non-trainable parameters
    trainable_params = sum([keras.backend.count_params(w) for w in model.trainable_weights])
    non_trainable_params = sum([keras.backend.count_params(w) for w in model.non_trainable_weights])
    
    # Architecture info
    layers_info = []
    for i, layer in enumerate(model.layers):
        layer_config = {
            'index': i,
            'name': layer.name,
            'type': layer.__class__.__name__,
            'params': layer.count_params(),
            'output_shape': str(layer.output_shape)
        }
        layers_info.append(layer_config)
    
    return {
        'model': model,
        'file_size': file_size,
        'total_params': total_params,
        'trainable_params': trainable_params,
        'non_trainable_params': non_trainable_params,
        'input_shape': str(model.input_shape),
        'output_shape': str(model.output_shape),
        'num_layers': len(model.layers),
        'layers': layers_info
    }


def format_size(bytes_val):
    """Convert bytes to human-readable format"""
    for unit in ['B', 'KB', 'MB', 'GB']:
        if bytes_val < 1024:
            return f"{bytes_val:.2f} {unit}"
        bytes_val /= 1024
    return f"{bytes_val:.2f} TB"


def format_params(params):
    """Convert parameter count to human-readable format"""
    if params >= 1_000_000:
        return f"{params / 1_000_000:.2f}M"
    elif params >= 1_000:
        return f"{params / 1_000:.2f}K"
    else:
        return f"{params}"


def print_model_details(model_name, info):
    """Print detailed model information"""
    print(f"\n{'='*70}")
    print(f"MODEL: {model_name}")
    print(f"{'='*70}")
    
    print(f"\n📊 FILE METRICS:")
    print(f"  File Size:              {format_size(info['file_size'])} ({info['file_size']:,} bytes)")
    
    print(f"\n🧠 PARAMETER METRICS:")
    print(f"  Total Parameters:       {format_params(info['total_params'])} ({info['total_params']:,})")
    print(f"  Trainable Parameters:   {format_params(info['trainable_params'])} ({info['trainable_params']:,})")
    print(f"  Non-trainable Params:   {format_params(info['non_trainable_params'])} ({info['non_trainable_params']:,})")
    
    print(f"\n🏗️  ARCHITECTURE INFO:")
    print(f"  Input Shape:            {info['input_shape']}")
    print(f"  Output Shape:           {info['output_shape']}")
    print(f"  Number of Layers:       {info['num_layers']}")
    
    print(f"\n📋 LAYER DETAILS:")
    for layer in info['layers']:
        param_str = f"{layer['params']:,}" if layer['params'] > 0 else "0"
        print(f"  [{layer['index']:2d}] {layer['type']:20s} {layer['name']:30s} "
              f"→ {layer['output_shape']:30s} params: {param_str}")


def compare_models(best_info, trained_info):
    """Compare the two models and provide analysis"""
    print(f"\n{'='*70}")
    print("DETAILED COMPARISON ANALYSIS")
    print(f"{'='*70}")
    
    # File size comparison
    size_diff = best_info['file_size'] - trained_info['file_size']
    size_pct = (abs(size_diff) / max(best_info['file_size'], trained_info['file_size'])) * 100
    print(f"\n📁 FILE SIZE COMPARISON:")
    print(f"  best_model.keras:       {format_size(best_info['file_size'])} ({best_info['file_size']:,} bytes)")
    print(f"  trained_model.keras:    {format_size(trained_info['file_size'])} ({trained_info['file_size']:,} bytes)")
    if size_diff > 0:
        print(f"  └─ best_model is {size_pct:.1f}% LARGER ({format_size(abs(size_diff))})")
    else:
        print(f"  └─ best_model is {size_pct:.1f}% SMALLER ({format_size(abs(size_diff))})")
    
    # Parameter comparison
    param_diff = best_info['total_params'] - trained_info['total_params']
    param_pct = (abs(param_diff) / max(best_info['total_params'], trained_info['total_params'])) * 100
    print(f"\n🧮 PARAMETER COMPARISON:")
    print(f"  best_model.keras:       {format_params(best_info['total_params'])} parameters")
    print(f"  trained_model.keras:    {format_params(trained_info['total_params'])} parameters")
    if param_diff > 0:
        print(f"  └─ best_model has {param_pct:.1f}% MORE parameters ({format_params(abs(param_diff))})")
    else:
        print(f"  └─ best_model has {param_pct:.1f}% FEWER parameters ({format_params(abs(param_diff))})")
    
    # Trainable vs total ratio
    best_trainable_ratio = (best_info['trainable_params'] / best_info['total_params']) * 100
    trained_trainable_ratio = (trained_info['trainable_params'] / trained_info['total_params']) * 100
    print(f"\n🔄 TRAINABLE RATIO:")
    print(f"  best_model.keras:       {best_trainable_ratio:.1f}% trainable")
    print(f"  trained_model.keras:    {trained_trainable_ratio:.1f}% trainable")
    
    # Complexity comparison
    print(f"\n🏛️  COMPLEXITY COMPARISON:")
    print(f"  best_model.keras:       {best_info['num_layers']} layers")
    print(f"  trained_model.keras:    {trained_info['num_layers']} layers")
    layer_diff = best_info['num_layers'] - trained_info['num_layers']
    if layer_diff != 0:
        print(f"  └─ best_model has {abs(layer_diff)} {'more' if layer_diff > 0 else 'fewer'} layers")
    
    # Efficiency metrics
    print(f"\n⚡ EFFICIENCY METRICS:")
    best_params_per_kb = best_info['total_params'] / (best_info['file_size'] / 1024)
    trained_params_per_kb = trained_info['total_params'] / (trained_info['file_size'] / 1024)
    print(f"  best_model.keras:       {best_params_per_kb:.2f} params/KB")
    print(f"  trained_model.keras:    {trained_params_per_kb:.2f} params/KB")
    
    return {
        'size_diff': size_diff,
        'size_pct': size_pct,
        'param_diff': param_diff,
        'param_pct': param_pct,
        'layer_diff': layer_diff,
        'best_ppkb': best_params_per_kb,
        'trained_ppkb': trained_params_per_kb
    }


def make_recommendation(best_info, trained_info, comparison):
    """Provide recommendation based on analysis"""
    print(f"\n{'='*70}")
    print("RECOMMENDATION & ANALYSIS")
    print(f"{'='*70}\n")
    
    scores = {'best_model': 0, 'trained_model': 0}
    reasons = {'best_model': [], 'trained_model': []}
    
    # Size efficiency (smaller is better)
    if best_info['file_size'] < trained_info['file_size']:
        scores['best_model'] += 2
        reasons['best_model'].append(f"✓ Smaller file size ({format_size(best_info['file_size'])} vs {format_size(trained_info['file_size'])})")
    else:
        scores['trained_model'] += 2
        reasons['trained_model'].append(f"✓ Smaller file size ({format_size(trained_info['file_size'])} vs {format_size(best_info['file_size'])})")
    
    # Parameter efficiency (fewer is better, but must still be effective)
    if best_info['total_params'] < trained_info['total_params']:
        scores['best_model'] += 2
        reasons['best_model'].append(f"✓ Fewer parameters ({format_params(best_info['total_params'])} vs {format_params(trained_info['total_params'])})")
    else:
        scores['trained_model'] += 2
        reasons['trained_model'].append(f"✓ Fewer parameters ({format_params(trained_info['total_params'])} vs {format_params(best_info['total_params'])})")
    
    # Complexity (simpler models generalize better)
    if best_info['num_layers'] < trained_info['num_layers']:
        scores['best_model'] += 1
        reasons['best_model'].append(f"✓ Simpler architecture ({best_info['num_layers']} layers vs {trained_info['num_layers']})")
    elif best_info['num_layers'] > trained_info['num_layers']:
        scores['trained_model'] += 1
        reasons['trained_model'].append(f"✓ Simpler architecture ({trained_info['num_layers']} layers vs {best_info['num_layers']})")
    
    # Efficiency (params per KB)
    if comparison['best_ppkb'] > comparison['trained_ppkb']:
        scores['best_model'] += 1
        reasons['best_model'].append(f"✓ Better efficiency ({comparison['best_ppkb']:.2f} vs {comparison['trained_ppkb']:.2f} params/KB)")
    else:
        scores['trained_model'] += 1
        reasons['trained_model'].append(f"✓ Better efficiency ({comparison['trained_ppkb']:.2f} vs {comparison['best_ppkb']:.2f} params/KB)")
    
    # Model naming convention (best_model should be better)
    if best_info['total_params'] <= trained_info['total_params'] and best_info['file_size'] <= trained_info['file_size']:
        scores['best_model'] += 1
        reasons['best_model'].append("✓ Aligns with 'best_model' naming convention")
    
    print("SCORING BREAKDOWN:")
    print(f"\n🏆 best_model.keras:")
    print(f"   Score: {scores['best_model']}/7")
    for reason in reasons['best_model']:
        print(f"   {reason}")
    
    print(f"\n🔧 trained_model.keras:")
    print(f"   Score: {scores['trained_model']}/7")
    for reason in reasons['trained_model']:
        print(f"   {reason}")
    
    print(f"\n{'─'*70}")
    print("FINAL RECOMMENDATION:")
    print(f"{'─'*70}\n")
    
    if scores['best_model'] > scores['trained_model']:
        advantage = scores['best_model'] - scores['trained_model']
        print(f"✅ USE: best_model.keras (Score: {scores['best_model']} vs {scores['trained_model']})\n")
        print(f"   • More efficient and optimized for deployment")
        print(f"   • {advantage} scoring advantage")
        if best_info['file_size'] < trained_info['file_size']:
            print(f"   • {comparison['size_pct']:.1f}% smaller file size")
        if best_info['total_params'] < trained_info['total_params']:
            print(f"   • {comparison['param_pct']:.1f}% fewer parameters")
        print(f"   • Better for production use (lower memory/storage)")
    else:
        advantage = scores['trained_model'] - scores['best_model']
        print(f"✅ USE: trained_model.keras (Score: {scores['trained_model']} vs {scores['best_model']})\n")
        print(f"   • More efficient for your use case")
        print(f"   • {advantage} scoring advantage")
        if trained_info['file_size'] < best_info['file_size']:
            print(f"   • {comparison['size_pct']:.1f}% smaller file size")
        if trained_info['total_params'] < best_info['total_params']:
            print(f"   • {comparison['param_pct']:.1f}% fewer parameters")
        print(f"   • Better for production use (lower memory/storage)")
    
    print(f"\n   Note: 'best_model' likely refers to the model with best validation")
    print(f"   metrics during training, while 'trained_model' may be a checkpoint.")
    print(f"   Choose based on both efficiency AND accuracy requirements.")


def main():
    """Main analysis function"""
    print("\n" + "="*70)
    print("KERAS MODEL COMPARISON ANALYSIS")
    print("="*70)
    
    model_dir = os.path.dirname(os.path.abspath(__file__))
    best_path = os.path.join(model_dir, 'best_model.keras')
    trained_path = os.path.join(model_dir, 'trained_model.keras')
    
    print(f"\n📂 Loading models from: {model_dir}")
    
    # Load both models
    print("\n⏳ Loading best_model.keras...")
    best_info = get_model_info(best_path)
    print("   ✓ Loaded successfully")
    
    print("⏳ Loading trained_model.keras...")
    trained_info = get_model_info(trained_path)
    print("   ✓ Loaded successfully")
    
    # Print details for each model
    print_model_details("best_model.keras", best_info)
    print_model_details("trained_model.keras", trained_info)
    
    # Compare models
    comparison = compare_models(best_info, trained_info)
    
    # Provide recommendation
    make_recommendation(best_info, trained_info, comparison)
    
    print(f"\n{'='*70}\n")


if __name__ == '__main__':
    main()
