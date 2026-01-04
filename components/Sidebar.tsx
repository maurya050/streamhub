import Link from 'next/link';

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-14 bottom-0 w-64 bg-white dark:bg-[#0f0f0f] border-r border-gray-200 dark:border-gray-800 overflow-y-auto">
      <div className="py-2">
        {/* Home Section */}
        <div className="px-3 mb-4">
          <Link href="/" className="flex items-center gap-4 px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
            </svg>
            <span className="font-medium">Home</span>
          </Link>
          <Link href="/trending" className="flex items-center gap-4 px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"/>
            </svg>
            <span className="font-medium">Trending</span>
          </Link>
          <Link href="/subscriptions" className="flex items-center gap-4 px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 8H4V6h16v2zm-2-6H6v2h12V2zm4 10v8c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2v-8c0-1.1.9-2 2-2h16c1.1 0 2 .9 2 2zm-6 4l-6-3.27v6.53L16 16z"/>
            </svg>
            <span className="font-medium">Subscriptions</span>
          </Link>
        </div>

        <hr className="border-gray-200 dark:border-gray-800 my-2" />

        {/* Library Section */}
        <div className="px-3 mb-4">
          <Link href="/library" className="flex items-center gap-4 px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8 12.5v-9l6 4.5-6 4.5z"/>
            </svg>
            <span className="font-medium">Library</span>
          </Link>
          <Link href="/history" className="flex items-center gap-4 px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z"/>
            </svg>
            <span className="font-medium">History</span>
          </Link>
          <Link href="/watch-later" className="flex items-center gap-4 px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm4.2 14.2L11 13V7h1.5v5.2l4.5 2.7-.8 1.3z"/>
            </svg>
            <span className="font-medium">Watch Later</span>
          </Link>
          <Link href="/liked" className="flex items-center gap-4 px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/>
            </svg>
            <span className="font-medium">Liked Videos</span>
          </Link>
        </div>

        <hr className="border-gray-200 dark:border-gray-800 my-2" />

        {/* Categories */}
        <div className="px-3">
          <h3 className="px-3 py-2 text-sm font-semibold text-gray-600 dark:text-gray-400">Explore</h3>
          <Link href="/category/music" className="flex items-center gap-4 px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
            </svg>
            <span className="font-medium">Music</span>
          </Link>
          <Link href="/category/gaming" className="flex items-center gap-4 px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M21.58 16.09l-1.09-7.66C20.21 6.46 18.52 5 16.53 5H7.47C5.48 5 3.79 6.46 3.51 8.43l-1.09 7.66C2.2 17.63 3.39 19 4.94 19c.68 0 1.32-.27 1.8-.75L9 16h6l2.25 2.25c.48.48 1.13.75 1.8.75 1.56 0 2.75-1.37 2.53-2.91zM11 11H9v2H8v-2H6v-1h2V8h1v2h2v1zm4-1c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm2 3c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"/>
            </svg>
            <span className="font-medium">Gaming</span>
          </Link>
          <Link href="/category/sports" className="flex items-center gap-4 px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM13 5.3l1.35 1.35L13 7.99V5.3zm-2 .15V7.9l-1.31-1.31L11 5.45zM7.6 6.6l1.35 1.35L7.6 9.3 6.25 7.95 7.6 6.6zM6.25 16.05L7.6 14.7l1.35 1.35-1.35 1.35-1.35-1.35zm1.35-6.4L6.25 8.3l1.35-1.35L9.96 9.3 8.61 10.65 7.6 9.65zm2.56 7.35l-1.35-1.35 1.35-1.35L11 15.59v2.31l-1.84-.91.84-.84-.84-.91zm2.13 1.55V15.6l1.35-1.35 1.35 1.35-2.7 2.7zm4.96-1.55l-1.35 1.35-1.35-1.35L15.9 14.7l1.35 1.35zm-1.35-7.35L14.55 8.3l1.35-1.35 1.35 1.35-1.35 1.35z"/>
            </svg>
            <span className="font-medium">Sports</span>
          </Link>
        </div>
      </div>
    </aside>
  );
}
