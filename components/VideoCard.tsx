import Link from 'next/link';

interface VideoCardProps {
  id: string;
  title: string;
  channel: string;
  views: string;
  timestamp: string;
  duration: string;
  thumbnail: string;
  channelAvatar?: string;
}

export default function VideoCard({
  id,
  title,
  channel,
  views,
  timestamp,
  duration,
  thumbnail,
  channelAvatar,
}: VideoCardProps) {
  return (
    <Link href={`/watch/${id}`} className="flex flex-col group cursor-pointer">
      {/* Thumbnail */}
      <div className="relative aspect-video bg-gray-200 dark:bg-gray-800 rounded-xl overflow-hidden">
        <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center">
          <svg className="w-16 h-16 text-gray-400 dark:text-gray-600" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z"/>
          </svg>
        </div>
        <div className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-1.5 py-0.5 rounded">
          {duration}
        </div>
      </div>

      {/* Info */}
      <div className="flex gap-3 mt-3">
        {channelAvatar && (
          <div className="flex-shrink-0">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-semibold text-sm">
              {channel.charAt(0)}
            </div>
          </div>
        )}
        <div className="flex-1 min-w-0">
          <h3 className="font-medium line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400">
            {title}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{channel}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {views} views • {timestamp}
          </p>
        </div>
      </div>
    </Link>
  );
}
