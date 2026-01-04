import Layout from '@/components/Layout';
import VideoCard from '@/components/VideoCard';
import { trendingVideos } from '@/data/mockData';

export default function TrendingPage() {
  return (
    <Layout>
      <div className="px-6 py-4">
        <h1 className="text-2xl font-bold mb-6">Trending</h1>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {trendingVideos.map((video) => (
            <VideoCard key={video.id} {...video} />
          ))}
        </div>
      </div>
    </Layout>
  );
}
