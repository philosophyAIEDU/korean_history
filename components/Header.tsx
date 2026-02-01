import React from 'react';
import { User } from '../types';
import { Icon } from './Icon';

interface HeaderProps {
  user: User;
}

export const Header: React.FC<HeaderProps> = ({ user }) => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#e5e5ea] bg-white/80 backdrop-blur-md dark:bg-background-dark/90 dark:border-white/10">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo Section */}
        <div className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-white shadow-sm">
            <Icon name="history_edu" className="text-[20px]" />
          </div>
          <span className="text-xl font-bold tracking-tight text-text-main dark:text-white">한국사 마스터</span>
        </div>

        {/* Navigation - Desktop */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm font-medium text-primary dark:text-white transition-colors">홈</a>
          <a href="#" className="text-sm font-medium text-text-muted hover:text-primary dark:text-gray-400 dark:hover:text-white transition-colors">연표</a>
          <a href="#" className="text-sm font-medium text-text-muted hover:text-primary dark:text-gray-400 dark:hover:text-white transition-colors">퀴즈</a>
        </nav>

        {/* User Profile */}
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 rounded-full border border-gray-200 bg-white p-1 pr-3 hover:bg-gray-50 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20">
            <div 
              className="size-8 rounded-full bg-cover bg-center shadow-inner"
              style={{ backgroundImage: `url('${user.avatarUrl}')` }}
            ></div>
            <span className="text-sm font-medium text-text-main dark:text-white hidden sm:block">{user.name}</span>
            <Icon name="expand_more" className="text-gray-400 text-[18px]" />
          </button>
        </div>
      </div>
    </header>
  );
};