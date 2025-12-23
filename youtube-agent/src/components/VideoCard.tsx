'use client';

import React from 'react';
import { Video } from '@/types';

interface VideoCardProps {
  video: Video;
  onAnalyze?: (video: Video) => void;
}

function formatNumber(num: string | undefined): string {
  if (!num) return '—';
  const n = parseInt(num);
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
  if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
  return n.toString();
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
  if (days < 365) return `${Math.floor(days / 30)} months ago`;
  return `${Math.floor(days / 365)} years ago`;
}

export default function VideoCard({ video, onAnalyze }: VideoCardProps) {
  const handleWatch = () => {
    window.open(`https://www.youtube.com/watch?v=${video.id}`, '_blank');
  };

  return (
    <div className="video-card bg-[var(--card-bg)] rounded-xl overflow-hidden border border-[var(--border)] animate-fade-in">
      <div className="relative group cursor-pointer" onClick={handleWatch}>
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full aspect-video object-cover"
        />
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </div>
        </div>
        {video.duration && (
          <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
            {video.duration}
          </span>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-sm line-clamp-2 mb-2 hover:text-red-400 transition-colors cursor-pointer" onClick={handleWatch}>
          {video.title}
        </h3>
        
        <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
          <span className="hover:text-white transition-colors cursor-pointer">
            {video.channelTitle}
          </span>
          <span>•</span>
          <span>{formatNumber(video.viewCount)} views</span>
          <span>•</span>
          <span>{formatDate(video.publishedAt)}</span>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={handleWatch}
            className="flex-1 flex items-center justify-center gap-2 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors btn-press text-sm"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z"/>
            </svg>
            Watch
          </button>
          {onAnalyze && (
            <button
              onClick={() => onAnalyze(video)}
              className="flex items-center justify-center gap-2 px-3 py-2 bg-[var(--secondary)] hover:bg-[var(--border)] rounded-lg transition-colors btn-press"
              title="Analyze with AI"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
