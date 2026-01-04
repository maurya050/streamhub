import { useRouter } from 'next/router';
import Layout from '@/components/Layout';
import VideoCard from '@/components/VideoCard';
import { mockVideos } from '@/data/mockData';

export default function SearchPage() {
  const router = useRouter();
  const { q } = router.query;

  const searchResults = q 
    ? mockVideos.filter((video) => 
        video.title.toLowerCase().includes(q.toString().toLowerCase()) ||
        video.channel.toLowerCase().includes(q.toString().toLowerCase())
      )
    : mockVideos;

  return (
    <Layout>
      <div className="px-6 py-4">
        <h1 className="text-2xl font-bold mb-6">
          {q ? `Search results for "${q}"` : 'All Videos'}
        </h1>
        
        {searchResults.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600 dark:text-gray-400">No results found</p>
            <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
              Try different keywords or remove search filters
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {searchResults.map((video) => (
              <div key={video.id} className="flex gap-4 hover:bg-gray-100 dark:hover:bg-gray-800 p-3 rounded-xl">
                <div className="relative w-80 aspect-video bg-gray-200 dark:bg-gray-800 rounded-xl overflow-hidden flex-shrink-0">
                  <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center">
                    <svg className="w-16 h-16 text-gray-400 dark:text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-1.5 py-0.5 rounded">
                    {video.duration}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg line-clamp-2 mb-2 hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">
                    {video.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    {video.views} views • {video.timestamp}
                  </p>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-semibold text-xs">
                      {video.channel.charAt(0)}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{video.channel}</p>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                    {video.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
