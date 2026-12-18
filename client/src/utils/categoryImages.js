/**
 * Curated high-resolution generalized images for campus marketplace categories.
 * When a user lists an item without uploading custom photos, these default
 * category images are automatically applied.
 */
export const CATEGORY_DEFAULT_IMAGES = {
  Textbooks:
    'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1200&q=80',
  Electronics:
    'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80',
  Furniture:
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80',
  Clothing:
    'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1200&q=80',
  Stationery:
    'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=1200&q=80',
  'Sports & Fitness':
    'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80',
  'Dorm & Housing':
    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80',
  Other:
    'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1200&q=80',
};

const DEFAULT_FALLBACK_IMAGE = CATEGORY_DEFAULT_IMAGES.Other;

/**
 * Returns a generalized image URL corresponding to the product category.
 *
 * @param {string} category - Category name (e.g. 'Textbooks', 'Electronics')
 * @returns {string} Image URL
 */
export const getCategoryDefaultImage = (category) => {
  if (!category) return DEFAULT_FALLBACK_IMAGE;
  return CATEGORY_DEFAULT_IMAGES[category] || DEFAULT_FALLBACK_IMAGE;
};

/**
 * Returns the primary display image for a product.
 * Falls back to the generalized category image if no valid image is provided.
 *
 * @param {Object} product - Product object
 * @returns {string} Image URL
 */
export const getProductDisplayImage = (product) => {
  if (!product) return DEFAULT_FALLBACK_IMAGE;

  if (Array.isArray(product.images) && product.images.length > 0) {
    const firstImg = product.images[0];
    if (typeof firstImg === 'string' && firstImg.trim().length > 0) {
      return firstImg;
    }
  }

  return getCategoryDefaultImage(product.category);
};
