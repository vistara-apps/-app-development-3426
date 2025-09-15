export const mockUsers = [
  {
    userId: '1',
    username: 'alexdesign',
    email: 'alex@example.com',
    avatar: '/api/placeholder/40/40',
    bio: 'UI/UX Designer & Digital Artist',
    subscriptionTier: 'Pro',
    createdAt: '2024-01-15'
  },
  {
    userId: '2',
    username: 'sarahdeveloper',
    email: 'sarah@example.com',
    avatar: '/api/placeholder/40/40',
    bio: 'Full-stack Developer & Code Educator',
    subscriptionTier: 'Team',
    createdAt: '2024-02-20'
  },
  {
    userId: '3',
    username: 'mikephoto',
    email: 'mike@example.com',
    avatar: '/api/placeholder/40/40',
    bio: 'Professional Photographer',
    subscriptionTier: 'Free',
    createdAt: '2024-03-10'
  }
]

export const mockProducts = [
  {
    productId: '1',
    creatorId: '1',
    title: 'Modern UI Component Library',
    description: 'A comprehensive collection of modern React components with Tailwind CSS styling.',
    tags: ['UI', 'React', 'Components', 'Design System'],
    pricingModel: 'one-time',
    price: 49,
    thumbnailUrl: '/api/placeholder/300/200',
    status: 'published',
    createdAt: '2024-03-15',
    downloads: 234,
    rating: 4.8
  },
  {
    productId: '2',
    creatorId: '2',
    title: 'JavaScript Mastery Course',
    description: 'Complete JavaScript course from basics to advanced concepts with practical projects.',
    tags: ['JavaScript', 'Education', 'Programming', 'Course'],
    pricingModel: 'subscription',
    price: 29,
    thumbnailUrl: '/api/placeholder/300/200',
    status: 'published',
    createdAt: '2024-03-10',
    downloads: 456,
    rating: 4.9
  },
  {
    productId: '3',
    creatorId: '3',
    title: 'Professional Photo Presets',
    description: 'Lightroom presets for professional photography with various styles and moods.',
    tags: ['Photography', 'Presets', 'Lightroom', 'Professional'],
    pricingModel: 'one-time',
    price: 25,
    thumbnailUrl: '/api/placeholder/300/200',
    status: 'published',
    createdAt: '2024-03-05',
    downloads: 189,
    rating: 4.7
  }
]

export const mockProjects = [
  {
    projectId: '1',
    title: 'E-commerce Design System',
    description: 'Collaborative project to build a comprehensive design system for e-commerce platforms.',
    status: 'active',
    createdAt: '2024-03-01',
    collaborators: [
      {
        collaboratorId: '1',
        userId: '1',
        role: 'Lead Designer',
        revenueSplitPercentage: 60
      },
      {
        collaboratorId: '2',
        userId: '2',
        role: 'Developer',
        revenueSplitPercentage: 40
      }
    ],
    products: ['1']
  }
]

export const mockSales = [
  {
    saleId: '1',
    productId: '1',
    buyerId: '3',
    price: 49,
    transactionDate: '2024-03-20',
    commissionAmount: 4.9,
    payoutStatus: 'completed'
  }
]