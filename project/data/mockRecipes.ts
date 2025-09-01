import { Recipe } from '@/types/Recipe';

export const mockRecipes: Recipe[] = [
  {
    id: '1',
    title: 'Creamy Mushroom Risotto',
    description: 'A luxurious Italian rice dish with wild mushrooms and parmesan cheese',
    imageUrl: 'https://images.pexels.com/photos/4397842/pexels-photo-4397842.jpeg',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
    prepTime: 15,
    cookTime: 35,
    servings: 4,
    difficulty: 'Medium',
    cuisine: 'Italian',
    dietaryTags: ['Vegetarian', 'Gluten-Free Option'],
    rating: 4.8,
    totalRatings: 124,
    chef: {
      name: 'Chef Maria',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg'
    },
    ingredients: [
      { id: '1', name: 'Arborio Rice', amount: '1.5', unit: 'cups' },
      { id: '2', name: 'Mixed Mushrooms', amount: '300', unit: 'g' },
      { id: '3', name: 'Vegetable Stock', amount: '4', unit: 'cups' },
      { id: '4', name: 'Parmesan Cheese', amount: '100', unit: 'g' },
      { id: '5', name: 'White Wine', amount: '1/2', unit: 'cup' },
      { id: '6', name: 'Onion', amount: '1', unit: 'medium' }
    ],
    steps: [
      {
        id: '1',
        stepNumber: 1,
        instruction: 'Heat olive oil in a large pan and sauté diced onions until translucent',
        videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
        duration: 5,
        tips: 'Keep heat medium to avoid burning'
      },
      {
        id: '2',
        stepNumber: 2,
        instruction: 'Add mushrooms and cook until golden brown',
        videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
        duration: 7
      },
      {
        id: '3',
        stepNumber: 3,
        instruction: 'Add rice and stir for 2 minutes until coated with oil',
        videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
        duration: 3
      }
    ]
  },
  {
    id: '2',
    title: 'Classic Margherita Pizza',
    description: 'Authentic Italian pizza with fresh tomatoes, mozzarella, and basil',
    imageUrl: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
    prepTime: 20,
    cookTime: 15,
    servings: 2,
    difficulty: 'Easy',
    cuisine: 'Italian',
    dietaryTags: ['Vegetarian'],
    rating: 4.9,
    totalRatings: 89,
    chef: {
      name: 'Chef Antonio',
      avatar: 'https://images.pexels.com/photos/3490348/pexels-photo-3490348.jpeg'
    },
    ingredients: [
      { id: '1', name: 'Pizza Dough', amount: '1', unit: 'ball' },
      { id: '2', name: 'Tomato Sauce', amount: '1/2', unit: 'cup' },
      { id: '3', name: 'Fresh Mozzarella', amount: '200', unit: 'g' },
      { id: '4', name: 'Fresh Basil', amount: '10', unit: 'leaves' },
      { id: '5', name: 'Olive Oil', amount: '2', unit: 'tbsp' }
    ],
    steps: [
      {
        id: '1',
        stepNumber: 1,
        instruction: 'Stretch pizza dough into a 12-inch circle',
        videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
        duration: 5
      },
      {
        id: '2',
        stepNumber: 2,
        instruction: 'Spread tomato sauce evenly, leaving 1-inch border',
        videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
        duration: 3
      }
    ]
  },
  {
    id: '3',
    title: 'Chocolate Lava Cake',
    description: 'Decadent dessert with molten chocolate center',
    imageUrl: 'https://images.pexels.com/photos/45202/brownie-dessert-cake-sweet-45202.jpeg',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
    prepTime: 15,
    cookTime: 12,
    servings: 2,
    difficulty: 'Medium',
    cuisine: 'French',
    dietaryTags: ['Dessert'],
    rating: 4.7,
    totalRatings: 156,
    chef: {
      name: 'Chef Sophie',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg'
    },
    ingredients: [
      { id: '1', name: 'Dark Chocolate', amount: '100', unit: 'g' },
      { id: '2', name: 'Butter', amount: '50', unit: 'g' },
      { id: '3', name: 'Eggs', amount: '2', unit: 'large' },
      { id: '4', name: 'Sugar', amount: '50', unit: 'g' },
      { id: '5', name: 'Flour', amount: '30', unit: 'g' }
    ],
    steps: [
      {
        id: '1',
        stepNumber: 1,
        instruction: 'Melt chocolate and butter in double boiler',
        videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
        duration: 8,
        temperature: '180°C'
      }
    ]
  }
];