
import React, { useState, useCallback } from 'react';
import { SocialIcons } from './components/SocialIcons';
import { DownloadResult } from './components/DownloadResult';
import { Loader } from './components/Loader';
import type { VideoData } from './types';

const App: React.FC = () => {
  const [url, setUrl] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [videoData, setVideoData] = useState<VideoData | null>(null);

  const handleDownload = useCallback(() => {
    if (!url.trim()) {
      setError('অনুগ্রহ করে একটি বৈধ ভিডিও লিঙ্ক লিখুন। (Please enter a valid video link.)');
      return;
    }
    
    // Simple URL validation
    try {
      new URL(url);
    } catch (_) {
      setError('আপনি যে লিঙ্কটি দিয়েছেন তা অবৈধ। অনুগ্রহ করে আবার চেষ্টা করুন। (The link you provided is invalid. Please try again.)');
      return;
    }

    setIsLoading(true);
    setError(null);
    setVideoData(null);

    // Simulate API call to a backend service
    setTimeout(() => {
      // Mocked data for demonstration purposes
      const mockVideoData: VideoData = {
        thumbnailUrl: `https://picsum.photos/seed/${encodeURIComponent(url)}/500/300`,
        title: 'আপনার ভিডিও শিরোনাম এখানে প্রদর্শিত হবে (Your Video Title Would Appear Here)',
        duration: '02:35',
        links: [
          { quality: 'HD', format: 'MP4', size: '75.3 MB', url: '#' },
          { quality: 'SD', format: 'MP4', size: '34.1 MB', url: '#' },
          { quality: 'LQ', format: 'MP4', size: '12.8 MB', url: '#' },
          { quality: 'Audio', format: 'MP3', size: '4.5 MB', url: '#' },
        ],
      };

      setVideoData(mockVideoData);
      setIsLoading(false);
    }, 2000);
  }, [url]);

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4 font-sans">
      <main className="w-full max-w-2xl mx-auto flex flex-col items-center text-center">
        <header className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">
          সর্বজনীন ভিডিও ডাউনলোডার
          </h1>
          <p className="text-gray-400 mt-2 text-lg">
          যেকোনো প্ল্যাটফর্ম থেকে ভিডিও ডাউনলোড করুন, দ্রুত এবং সহজে।
          </p>
        </header>

        <div className="w-full bg-gray-800 p-6 rounded-xl shadow-2xl border border-gray-700">
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="এখানে ভিডিওর লিঙ্ক পেস্ট করুন..."
              className="flex-grow p-4 bg-gray-700 border-2 border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white transition-all"
              disabled={isLoading}
            />
            <button
              onClick={handleDownload}
              disabled={isLoading}
              className="p-4 bg-blue-600 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-500 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader />
                  <span>প্রসেসিং...</span>
                </>
              ) : (
                'ডাউনলোড করুন'
              )}
            </button>
          </div>
          <SocialIcons />
        </div>

        <div className="w-full mt-8 min-h-[300px]">
          {isLoading ? (
             <div className="flex flex-col items-center justify-center bg-gray-800 p-6 rounded-xl border border-gray-700 h-full">
                <Loader />
                <p className="mt-4 text-gray-300">আপনার ভিডিও আনা হচ্ছে...</p>
             </div>
          ) : error ? (
            <div className="bg-red-900/50 text-red-300 p-4 rounded-lg border border-red-700">
              {error}
            </div>
          ) : videoData ? (
            <DownloadResult videoData={videoData} />
          ) : (
             <div className="flex flex-col items-center justify-center bg-gray-800/50 p-6 rounded-xl border border-dashed border-gray-700 h-full">
                <p className="text-gray-400">ডাউনলোড শুরু করতে একটি লিঙ্ক পেস্ট করুন।</p>
             </div>
          )}
        </div>
      </main>

      <footer className="w-full max-w-2xl mx-auto mt-12 text-center text-xs text-gray-500">
        <p><strong>Disclaimer:</strong> This is a user interface concept and does not actually download videos. Real video downloading functionality requires a complex backend service and must comply with the terms of service of each platform. Always respect copyright and platform policies.</p>
        <p className="mt-2"><strong>দাবিত্যাগ:</strong> এটি একটি ইউজার ইন্টারফেস কনসেপ্ট এবং এটি আসলে ভিডিও ডাউনলোড করে না। আসল ভিডিও ডাউনলোড করার জন্য একটি জটিল ব্যাকএন্ড পরিষেবা প্রয়োজন এবং প্রতিটি প্ল্যাটফর্মের পরিষেবার শর্তাবলী মেনে চলতে হবে। সর্বদা কপিরাইট এবং প্ল্যাটফর্ম নীতি সম্মান করুন।</p>
      </footer>
    </div>
  );
};

export default App;
