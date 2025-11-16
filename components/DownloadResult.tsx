
import React from 'react';
import type { VideoData } from '../types';

interface DownloadResultProps {
  videoData: VideoData;
}

export const DownloadResult: React.FC<DownloadResultProps> = ({ videoData }) => {
  return (
    <div className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700 animate-fade-in w-full text-left">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="md:w-1/3 flex-shrink-0">
          <img 
            src={videoData.thumbnailUrl} 
            alt="Video thumbnail" 
            className="rounded-lg w-full h-auto object-cover aspect-video"
          />
        </div>
        <div className="md:w-2/3">
          <h2 className="text-xl font-semibold text-gray-100 mb-2" title={videoData.title}>
            {videoData.title}
          </h2>
          <p className="text-sm text-gray-400 mb-4">সময়কাল: {videoData.duration}</p>
          
          <div className="space-y-3">
            {videoData.links.map((link, index) => (
              <a
                key={index}
                href={link.url}
                onClick={(e) => e.preventDefault()}
                className="flex items-center justify-between p-3 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                   <span className={`px-2 py-1 text-xs font-bold rounded ${link.quality === 'HD' ? 'bg-green-500 text-white' : 'bg-blue-500 text-white'}`}>
                    {link.quality}
                  </span>
                  <span className="font-medium text-gray-200">{link.format}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-400">{link.size}</span>
                  <div className="p-2 bg-blue-600 rounded-full group-hover:bg-blue-500 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5z"/>
                      <path d="M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354 8.146a.5.5 0 1 0-.708.708l3 3z"/>
                    </svg>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
