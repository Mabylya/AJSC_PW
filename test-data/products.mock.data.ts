export const mockProducts = Array.from({ length: 20 }, (_, index) => ({
  id: `mock-product-${index + 1}`,
  name: `Mock Product ${index + 1}`,
  description: `Description for product ${index + 1}`,
  price: 10 + index,
  is_location_offer: false,
  is_rental: false,
  co2_rating: 'D',
  in_stock: true,
  is_eco_friendly: false,
  product_image: {
    id: `mock-image-${index + 1}`,
    file_name: 'pliers01.avif',
    title: `Mock Product ${index + 1}`,
  },
  category: {
    id: 'mock-category',
    name: 'Tools',
    slug: 'tools',
  },
  brand: {
    id: 'mock-brand',
    name: 'Test Brand',
  },
}));