import { useRouter } from 'next/router';
import Layout from '@/components/Layout';
import { mockVideos } from '@/data/mockData';
import Link from 'next/link';

export default function WatchVideo() {
  const router = useRouter();
  const { id } = router.query;

  const video = mockVideos.find((v) => v.id === id);
  const suggestedVideos = mockVideos.filter((v) => v.id !== id).slice(0, 10);

  if (!video) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-screen">
          <p className="text-xl">Video not found</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="flex flex-col lg:flex-row gap-6 p-6">
        {/* Main Video Section */}
        <div className="flex-1">
          {/* Video Player */}
          <div className="aspect-video bg-black rounded-xl overflow-hidden mb-4">
            <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
              <svg className="w-24 h-24 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
            </div>
          </div>

          {/* Video Info */}
          <h1 className="text-xl font-bold mb-2">{video.title}</h1>
          
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-semibold">
                {video.channel.charAt(0)}
              </div>
              <div>
                <p className="font-semibold">{video.channel}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">1.2M subscribers</p>
              </div>
              <button className="px-4 py-2 bg-red-600 text-white rounded-full font-semibold hover:bg-red-700">
                Subscribe
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/>
                </svg>
                <span>{video.likes}</span>
              </button>
              <button className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M15 3v2h-2v2h2v2h2V7h2V5h-2V3h-2zM7 14H5v5h5v2h2v-2h2v-2h-2v-2H9v-2H7v1zm10-3h2V9h-2v2zm-2 4h2v-2h-2v2zm-2 2h2v-2h-2v2z"/>
                </svg>
              </button>
              <button className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
                Share
              </button>
            </div>
          </div>

          {/* Description */}
          <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-4">
            <p className="font-semibold mb-2">
              {video.views} views • {video.timestamp}
            </p>
            <p className="text-sm">{video.description}</p>
          </div>

          {/* Comments Section */}
          <div className="mt-6">
            <h2 className="text-lg font-bold mb-4">156 Comments</h2>
            <div className="flex gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center text-white font-semibold">
                U
              </div>
              <input
                type="text"
                placeholder="Add a comment..."
                className="flex-1 bg-transparent border-b border-gray-300 dark:border-gray-700 pb-2 focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Sample Comments */}
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center text-white font-semibold text-sm">
                    U{i}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm">
                      <span className="font-semibold">@user{i}</span>
                      <span className="text-gray-600 dark:text-gray-400 ml-2">2 days ago</span>
                    </p>
                    <p className="text-sm mt-1">Great tutorial! Very helpful and well explained.</p>
                    <div className="flex items-center gap-4 mt-2">
                      <button className="flex items-center gap-1 text-sm">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/>
                        </svg>
                        <span>42</span>
                      </button>
                      <button className="text-sm">Reply</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Suggested Videos */}
        <div className="lg:w-96">
          <h2 className="font-bold mb-4">Suggested Videos</h2>
          <div className="space-y-2">
            {suggestedVideos.map((suggestedVideo) => (
              <Link
                key={suggestedVideo.id}
                href={`/watch/${suggestedVideo.id}`}
                className="flex gap-2 hover:bg-gray-100 dark:hover:bg-gray-800 p-2 rounded-lg"
              >
                <div className="relative w-40 aspect-video bg-gray-200 dark:bg-gray-800 rounded-lg overflow-hidden flex-shrink-0">
                  <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center">
                    <svg className="w-8 h-8 text-gray-400 dark:text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                  <div className="absolute bottom-1 right-1 bg-black bg-opacity-80 text-white text-xs px-1 py-0.5 rounded">
                    {suggestedVideo.duration}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-sm line-clamp-2 mb-1">{suggestedVideo.title}</h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400">{suggestedVideo.channel}</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {suggestedVideo.views} views • {suggestedVideo.timestamp}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
