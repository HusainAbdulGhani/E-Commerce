import { Product, Category } from '@/types';

export const dummyCategories: Category[] = [
  { id: '1', name: 'Electronics',   slug: 'electronics' },
  { id: '2', name: 'Fashion',       slug: 'fashion' },
  { id: '3', name: 'Home & Living', slug: 'home-living' },
  { id: '4', name: 'Sports',        slug: 'sports' },
  { id: '5', name: 'Beauty',        slug: 'beauty' },
];

export const dummyProducts: Product[] = [
  // Electronics
  { id: '019d77b7-6768-70a7-9267-57487ce7615f', category_id: '1', category: dummyCategories[0], name: 'Wireless Noise-Cancelling Headphones', description: 'Premium sound quality with active noise cancellation. Up to 30 hours battery life, comfortable over-ear design perfect for travel and work.', price: 1299000, stock: 15, image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop' },
  { id: '019d77b7-68a0-737b-bab6-5397d5bb6c24', category_id: '1', category: dummyCategories[0], name: 'Smartwatch Pro Series', description: 'Track your fitness, receive notifications, and monitor your health with this sleek smartwatch. Water resistant up to 50m.', price: 2499000, stock: 8, image_url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop' },
  { id: '019d77b7-69a3-73cc-876f-60d33fe59b97', category_id: '1', category: dummyCategories[0], name: 'Mechanical Gaming Keyboard', description: 'RGB backlit mechanical keyboard with tactile switches. Perfect for gaming and typing enthusiasts.', price: 899000, stock: 20, image_url: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&h=500&fit=crop' },
  { id: '019d77b7-6aab-715e-b1d4-a8150f2cfb84', category_id: '1', category: dummyCategories[0], name: 'Wireless Earbuds Pro', description: 'True wireless earbuds with 24h total battery, IPX5 water resistance, and crystal clear sound.', price: 799000, stock: 35, image_url: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&h=500&fit=crop' },
  { id: '019d77b7-6bb2-7072-bfd4-ace1851374a5', category_id: '1', category: dummyCategories[0], name: '4K Webcam Ultra HD', description: 'Professional 4K webcam with auto-focus and built-in noise-cancelling microphone.', price: 1199000, stock: 12, image_url: 'https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=500&h=500&fit=crop' },

  // Fashion
  { id: '019d77b7-6cb3-70d4-ba3d-edd5a4ebad87', category_id: '2', category: dummyCategories[1], name: 'Premium Leather Sneakers', description: 'Handcrafted genuine leather sneakers with cushioned insole. Available in multiple colors.', price: 1599000, stock: 12, image_url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop' },
  { id: '019d77b7-6db6-70c2-a326-bb175db58f01', category_id: '2', category: dummyCategories[1], name: 'Classic Denim Jacket', description: 'Timeless denim jacket with a modern slim fit. Versatile piece for any casual outfit.', price: 749000, stock: 25, image_url: 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=500&h=500&fit=crop' },
  { id: '019d77b7-6eb7-72b0-b51a-6d0766f45176', category_id: '2', category: dummyCategories[1], name: 'Minimalist Leather Watch', description: 'Elegant minimalist watch with genuine leather strap. Japanese quartz movement, water resistant.', price: 1899000, stock: 10, image_url: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500&h=500&fit=crop' },
  { id: '019d77b7-6fb9-7130-9419-fa729bb16830', category_id: '2', category: dummyCategories[1], name: 'Canvas Tote Bag', description: 'Eco-friendly heavy-duty canvas tote bag. Perfect for shopping, beach, or everyday use.', price: 249000, stock: 60, image_url: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=500&h=500&fit=crop' },

  // Home & Living
  { id: '019d77b7-70bc-73f7-862d-143a925b197e', category_id: '3', category: dummyCategories[2], name: 'Minimalist Desk Lamp', description: 'Adjustable LED desk lamp with touch control and USB charging port. Perfect for your workspace.', price: 449000, stock: 30, image_url: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&h=500&fit=crop' },
  { id: '019d77b7-71be-721f-b36e-85a1f0fc06e4', category_id: '3', category: dummyCategories[2], name: 'Ceramic Coffee Mug Set', description: 'Set of 4 handmade ceramic mugs. Microwave and dishwasher safe. Elegant matte finish.', price: 299000, stock: 50, image_url: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500&h=500&fit=crop' },
  { id: '019d77b7-72c2-72a2-bda8-93ffdbdab1fb', category_id: '3', category: dummyCategories[2], name: 'Scented Soy Candle Set', description: 'Set of 3 hand-poured soy wax candles with calming lavender, vanilla, and eucalyptus scents.', price: 349000, stock: 40, image_url: 'https://images.unsplash.com/photo-1602607144535-11be3f9f4e8c?w=500&h=500&fit=crop' },
  { id: '019d77b7-73c4-7244-847e-580ca2045740', category_id: '3', category: dummyCategories[2], name: 'Bamboo Cutting Board', description: 'Premium bamboo cutting board with juice groove. Eco-friendly, durable, and easy to clean.', price: 199000, stock: 45, image_url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=500&fit=crop' },

  // Sports
  { id: '019d77b7-74c6-71f5-a26d-402fb9097656', category_id: '4', category: dummyCategories[3], name: 'Yoga Mat Premium', description: 'Non-slip eco-friendly yoga mat with alignment lines. 6mm thick for extra cushioning.', price: 399000, stock: 0, image_url: 'https://images.unsplash.com/photo-1601925228008-f5e4e8e5e5e5?w=500&h=500&fit=crop' },
  { id: '019d77b7-75ca-72cd-9290-9757c52d4cb4', category_id: '4', category: dummyCategories[3], name: 'Adjustable Dumbbell Set', description: 'Space-saving adjustable dumbbells from 2.5kg to 25kg. Perfect for home workouts.', price: 2199000, stock: 7, image_url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=500&fit=crop' },
  { id: '019d77b7-76cd-72eb-9cfc-6577b5419ffd', category_id: '4', category: dummyCategories[3], name: 'Running Shoes Ultralight', description: 'Lightweight breathable running shoes with responsive cushioning. Ideal for daily training.', price: 1299000, stock: 18, image_url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop' },

  // Beauty
  { id: '019d77b7-77ce-70b8-a095-8c700b652919', category_id: '5', category: dummyCategories[4], name: 'Vitamin C Serum', description: 'Brightening vitamin C serum with hyaluronic acid. Reduces dark spots and boosts collagen.', price: 299000, stock: 55, image_url: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&h=500&fit=crop' },
  { id: '019d77b7-78cf-7220-8512-0cba5ddd65d8', category_id: '5', category: dummyCategories[4], name: 'Jade Facial Roller', description: 'Natural jade stone facial roller for lymphatic drainage and reducing puffiness.', price: 179000, stock: 70, image_url: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=500&h=500&fit=crop' },
];
