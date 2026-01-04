import Layout from '@/components/Layout';
import VideoCard from '@/components/VideoCard';
import { mockVideos } from '@/data/mockData';

const categories = ['All', 'Programming', 'Design', 'Music', 'Gaming', 'Sports', 'News', 'Education'];

export default function Home() {
  return (
    <Layout>
      <div className="px-6 py-4">
        {/* Category Pills */}
        <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                category === 'All'
                  ? 'bg-gray-900 dark:bg-white text-white dark:text-black'
                  : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {mockVideos.map((video) => (
            <VideoCard key={video.id} {...video} />
          ))}
        </div>
      </div>
    </Layout>
  );
}
