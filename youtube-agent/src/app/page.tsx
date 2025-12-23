'use client';

import React, { useState, useRef, useEffect } from 'react';
import Header from '@/components/Header';
import ChatMessage from '@/components/ChatMessage';
import ChatInput from '@/components/ChatInput';
import QuickActions from '@/components/QuickActions';
import { ChatMessage as ChatMessageType, Video } from '@/types';
import { processMessage, analyzeVideo, generateId } from '@/lib/youtube-agent';

export default function Home() {
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (content: string) => {
    // Add user message
    const userMessage: ChatMessageType = {
      id: generateId(),
      role: 'user',
      content,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    // Add loading indicator
    const loadingMessage: ChatMessageType = {
      id: 'loading',
      role: 'agent',
      content: '',
      timestamp: new Date(),
      isLoading: true
    };
    setMessages(prev => [...prev, loadingMessage]);

    try {
      // Process with agent
      const response = await processMessage(content);

      // Remove loading and add response
      setMessages(prev => {
        const filtered = prev.filter(m => m.id !== 'loading');
        return [...filtered, {
          id: generateId(),
          role: 'agent',
          content: response.content,
          timestamp: new Date(),
          videos: response.videos
        }];
      });
    } catch (error) {
      // Remove loading and add error message
      setMessages(prev => {
        const filtered = prev.filter(m => m.id !== 'loading');
        return [...filtered, {
          id: generateId(),
          role: 'agent',
          content: 'Sorry, I encountered an error. Please try again.',
          timestamp: new Date()
        }];
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnalyzeVideo = async (video: Video) => {
    const userMessage: ChatMessageType = {
      id: generateId(),
      role: 'user',
      content: `Analyze this video: "${video.title}"`,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    // Add loading indicator
    const loadingMessage: ChatMessageType = {
      id: 'loading',
      role: 'agent',
      content: '',
      timestamp: new Date(),
      isLoading: true
    };
    setMessages(prev => [...prev, loadingMessage]);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const analysis = analyzeVideo(video);

    // Remove loading and add response
    setMessages(prev => {
      const filtered = prev.filter(m => m.id !== 'loading');
      return [...filtered, {
        id: generateId(),
        role: 'agent',
        content: analysis,
        timestamp: new Date()
      }];
    });

    setIsLoading(false);
  };

  const handleNewChat = () => {
    setMessages([]);
  };

  const showWelcome = messages.length === 0;

  return (
    <div className="min-h-screen flex flex-col">
      <Header onNewChat={handleNewChat} />
      
      <main className="flex-1 flex flex-col pt-16 pb-4 max-w-5xl mx-auto w-full px-4">
        {showWelcome ? (
          <div className="flex-1 flex flex-col items-center justify-center py-8 animate-fade-in">
            <div className="text-center mb-8">
              <div className="w-24 h-24 bg-gradient-to-br from-red-500 to-red-700 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-red-500/30">
                <svg className="w-14 h-14 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </div>
              <h1 className="text-4xl font-bold mb-3">
                <span className="gradient-text">YouTube Agent</span>
              </h1>
              <p className="text-gray-400 text-lg max-w-md mx-auto">
                Your AI-powered video discovery assistant. Search, discover, and analyze YouTube content with ease.
              </p>
            </div>
            
            <div className="w-full max-w-2xl mb-8">
              <p className="text-sm text-gray-500 text-center mb-4">Quick Actions</p>
              <QuickActions onAction={handleSendMessage} />
            </div>
            
            <div className="w-full max-w-2xl">
              <ChatInput onSend={handleSendMessage} disabled={isLoading} />
            </div>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto py-4 space-y-6">
              {messages.map((message) => (
                <ChatMessage 
                  key={message.id} 
                  message={message} 
                  onAnalyzeVideo={handleAnalyzeVideo}
                />
              ))}
              <div ref={messagesEndRef} />
            </div>
            
            <div className="sticky bottom-0 pt-4 bg-gradient-to-t from-[var(--background)] via-[var(--background)] to-transparent">
              <ChatInput onSend={handleSendMessage} disabled={isLoading} />
            </div>
          </>
        )}
      </main>
    </div>
  );
}
