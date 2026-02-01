import React from 'react';
import { User } from '../types';
import { Icon } from './Icon';

interface HeroProps {
  user: User;
}

export const Hero: React.FC<HeroProps> = ({ user }) => {
  return (
    <div className="mb-12 rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-900/5 dark:bg-card-dark dark:ring-white/10">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-black tracking-tight text-text-main dark:text-white sm:text-4xl">
            {user.name}님, 환영합니다
          </h1>
          <p className="text-lg text-text-muted dark:text-gray-400">
            역사 여행을 계속할 준비가 되셨나요?
          </p>
        </div>

        {/* Overall Progress Widget */}
        <div className="w-full max-w-md rounded-xl bg-background-light p-5 dark:bg-white/5 border border-gray-100 dark:border-white/5">
          <div className="mb-3 flex items-end justify-between">
            <div>
              <p className="text-sm font-medium text-text-muted dark:text-gray-400">전체 학습도</p>
              <p className="text-2xl font-bold text-primary dark:text-white">{user.overallMastery}%</p>
            </div>
            <Icon name="school" className="text-primary/40 text-4xl" />
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-white/10">
            <div 
              className="h-full rounded-full bg-primary transition-all duration-1000 ease-out" 
              style={{ width: `${user.overallMastery}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};