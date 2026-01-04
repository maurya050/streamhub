export interface Video {
  id: string;
  title: string;
  channel: string;
  views: string;
  timestamp: string;
  duration: string;
  thumbnail: string;
  channelAvatar?: string;
  description?: string;
  likes?: string;
  category?: string;
}

export const mockVideos: Video[] = [
  {
    id: '1',
    title: 'Building a Full Stack Application with Next.js and TypeScript',
    channel: 'Tech Academy',
    views: '1.2M',
    timestamp: '2 weeks ago',
    duration: '15:24',
    thumbnail: '/thumbnails/1.jpg',
    channelAvatar: 'TA',
    description: 'Learn how to build a complete full-stack application using Next.js 15 and TypeScript.',
    likes: '45K',
    category: 'programming'
  },
  {
    id: '2',
    title: 'The Ultimate Guide to Tailwind CSS - Complete Tutorial',
    channel: 'CSS Masters',
    views: '890K',
    timestamp: '1 month ago',
    duration: '42:15',
    thumbnail: '/thumbnails/2.jpg',
    channelAvatar: 'CM',
    description: 'Master Tailwind CSS with this comprehensive guide covering everything from basics to advanced techniques.',
    likes: '32K',
    category: 'programming'
  },
  {
    id: '3',
    title: 'React Hooks Explained - useState, useEffect, and More',
    channel: 'Code With Me',
    views: '2.1M',
    timestamp: '3 months ago',
    duration: '28:45',
    thumbnail: '/thumbnails/3.jpg',
    channelAvatar: 'CW',
    description: 'Deep dive into React Hooks and learn how to use them effectively in your applications.',
    likes: '78K',
    category: 'programming'
  },
  {
    id: '4',
    title: 'Mastering JavaScript ES6+ Features',
    channel: 'JavaScript Pro',
    views: '1.5M',
    timestamp: '1 week ago',
    duration: '35:20',
    thumbnail: '/thumbnails/4.jpg',
    channelAvatar: 'JP',
    description: 'Explore modern JavaScript features including arrow functions, destructuring, spread operators, and more.',
    likes: '56K',
    category: 'programming'
  },
  {
    id: '5',
    title: 'Web Design Trends 2026 - What\'s Hot This Year',
    channel: 'Design Hub',
    views: '650K',
    timestamp: '4 days ago',
    duration: '18:30',
    thumbnail: '/thumbnails/5.jpg',
    channelAvatar: 'DH',
    description: 'Discover the latest web design trends that are shaping the industry in 2026.',
    likes: '28K',
    category: 'design'
  },
  {
    id: '6',
    title: 'Node.js Backend Development - REST API Tutorial',
    channel: 'Backend Basics',
    views: '980K',
    timestamp: '2 weeks ago',
    duration: '52:10',
    thumbnail: '/thumbnails/6.jpg',
    channelAvatar: 'BB',
    description: 'Build a production-ready REST API using Node.js, Express, and MongoDB.',
    likes: '41K',
    category: 'programming'
  },
  {
    id: '7',
    title: 'Docker Containers Explained for Beginners',
    channel: 'DevOps Daily',
    views: '1.8M',
    timestamp: '1 month ago',
    duration: '25:45',
    thumbnail: '/thumbnails/7.jpg',
    channelAvatar: 'DD',
    description: 'Learn Docker from scratch and understand how to containerize your applications.',
    likes: '67K',
    category: 'devops'
  },
  {
    id: '8',
    title: 'Git and GitHub Complete Course - Version Control',
    channel: 'Code Academy',
    views: '3.2M',
    timestamp: '5 months ago',
    duration: '1:15:30',
    thumbnail: '/thumbnails/8.jpg',
    channelAvatar: 'CA',
    description: 'Complete guide to Git and GitHub for beginners and intermediate developers.',
    likes: '125K',
    category: 'programming'
  },
  {
    id: '9',
    title: 'Responsive Web Design - Mobile First Approach',
    channel: 'Web Dev Weekly',
    views: '720K',
    timestamp: '3 weeks ago',
    duration: '31:20',
    thumbnail: '/thumbnails/9.jpg',
    channelAvatar: 'WD',
    description: 'Learn how to create responsive websites using a mobile-first approach with modern CSS.',
    likes: '35K',
    category: 'design'
  },
  {
    id: '10',
    title: 'Python for Data Science - Complete Crash Course',
    channel: 'Data Science Hub',
    views: '2.5M',
    timestamp: '2 months ago',
    duration: '2:45:15',
    thumbnail: '/thumbnails/10.jpg',
    channelAvatar: 'DS',
    description: 'Comprehensive Python tutorial for data science including NumPy, Pandas, and Matplotlib.',
    likes: '95K',
    category: 'data-science'
  },
  {
    id: '11',
    title: 'Machine Learning Basics - Neural Networks Explained',
    channel: 'AI Masters',
    views: '1.9M',
    timestamp: '1 week ago',
    duration: '38:50',
    thumbnail: '/thumbnails/11.jpg',
    channelAvatar: 'AM',
    description: 'Understand the fundamentals of neural networks and how they power modern AI.',
    likes: '72K',
    category: 'ai'
  },
  {
    id: '12',
    title: 'AWS Cloud Computing Fundamentals',
    channel: 'Cloud Experts',
    views: '1.1M',
    timestamp: '2 weeks ago',
    duration: '45:30',
    thumbnail: '/thumbnails/12.jpg',
    channelAvatar: 'CE',
    description: 'Get started with AWS cloud services and learn about EC2, S3, Lambda, and more.',
    likes: '48K',
    category: 'cloud'
  }
];

export const trendingVideos = mockVideos.slice(0, 6);
export const recommendedVideos = mockVideos.slice(6);
