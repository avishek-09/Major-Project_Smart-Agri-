/**
 * Image Validation Utilities
 * Provides multiple layers of validation for leaf image uploads
 */

export interface ImageValidationResult {
  valid: boolean;
  error?: string;
  warning?: string;
}

/**
 * Validate file type and size on the client side
 */
export function validateImageFile(file: File): ImageValidationResult {
  // Check file type
  if (!file.type.startsWith('image/')) {
    return {
      valid: false,
      error: 'Please upload an image file (JPG, PNG, etc.)'
    };
  }

  // Check file size (5MB limit)
  const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
  if (file.size > MAX_FILE_SIZE) {
    return {
      valid: false,
      error: 'File size must be less than 5MB'
    };
  }

  // Warn if file is very small (likely thumbnail or corrupted)
  const MIN_FILE_SIZE = 50 * 1024; // 50KB
  if (file.size < MIN_FILE_SIZE) {
    return {
      valid: true,
      warning: 'Image file is very small. For best results, use a clear photo of a leaf.'
    };
  }

  return { valid: true };
}

/**
 * Validate image dimensions
 */
export async function validateImageDimensions(file: File): Promise<ImageValidationResult> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      const img = new Image();
      
      img.onload = () => {
        // Check minimum dimensions (at least 100x100 pixels)
        const MIN_DIMENSION = 100;
        if (img.width < MIN_DIMENSION || img.height < MIN_DIMENSION) {
          resolve({
            valid: false,
            error: `Image must be at least ${MIN_DIMENSION}x${MIN_DIMENSION} pixels. Your image is ${img.width}x${img.height}px.`
          });
          return;
        }

        // Warn if image is very large (optimization suggestion)
        const MAX_DIMENSION = 4096;
        if (img.width > MAX_DIMENSION || img.height > MAX_DIMENSION) {
          resolve({
            valid: true,
            warning: `Image is very large (${img.width}x${img.height}px). Consider resizing for faster processing.`
          });
          return;
        }

        resolve({ valid: true });
      };

      img.onerror = () => {
        resolve({
          valid: false,
          error: 'Unable to read image. Please try another file.'
        });
      };

      img.src = e.target?.result as string;
    };

    reader.onerror = () => {
      resolve({
        valid: false,
        error: 'Unable to read file. Please try again.'
      });
    };

    reader.readAsDataURL(file);
  });
}

/**
 * Combined validation function
 */
export async function validateLeafImage(file: File): Promise<ImageValidationResult> {
  // First check: file type and size
  const fileValidation = validateImageFile(file);
  if (!fileValidation.valid) {
    return fileValidation;
  }

  // Second check: image dimensions
  const dimensionValidation = await validateImageDimensions(file);
  if (!dimensionValidation.valid) {
    return dimensionValidation;
  }

  // Return with any warnings
  if (fileValidation.warning) {
    return { valid: true, warning: fileValidation.warning };
  }
  if (dimensionValidation.warning) {
    return { valid: true, warning: dimensionValidation.warning };
  }

  return { valid: true };
}
