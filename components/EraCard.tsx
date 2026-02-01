import React from 'react';
import { Era } from '../types';
import { Icon } from './Icon';

interface EraCardProps {
  era: Era;
}

export const EraCard: React.FC<EraCardProps> = ({ era }) => {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-gray-900/5 transition-all hover:-translate-y-1 hover:shadow-md dark:bg-card-dark dark:ring-white/10 cursor-pointer">
      
      {/* Image Container */}
      <div className="relative aspect-video w-full overflow-hidden bg-gray-100">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
          style={{ backgroundImage: `url('${era.imageUrl}')` }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"></div>
        <div className="absolute bottom-4 left-4 text-white drop-shadow-md">
          <Icon name={era.iconName} className="mb-1 text-[28px]" />
        </div>
      </div>

      {/* Content Container */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-4">
          <h3 className="text-lg font-bold text-text-main dark:text-white group-hover:text-primary transition-colors">
            {era.title}
          </h3>
          <p className="text-sm font-medium text-text-muted dark:text-gray-400">
            {era.subtitle}
          </p>
        </div>

        <div className="mt-auto space-y-4">
          {/* Progress Section */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-medium">
              <span className="text-text-muted dark:text-gray-400">
                {era.isStarted ? "진행률" : "미시작"}
              </span>
              <span className={era.isStarted ? "text-primary dark:text-white" : "text-text-muted dark:text-gray-500"}>
                {era.progress}%
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-white/10">
              <div 
                className="h-full rounded-full bg-primary transition-all duration-700" 
                style={{ width: `${era.progress}%` }}
              ></div>
            </div>
          </div>

          {/* Action Button */}
          {era.isStarted ? (
            <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary/10 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white dark:bg-white/10 dark:text-white dark:hover:bg-primary">
              <span>학습 이어하기</span>
              <Icon name="play_arrow" className="text-[18px]" />
            </button>
          ) : (
            <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-gray-100 py-2.5 text-sm font-semibold text-text-main transition-colors hover:bg-primary hover:text-white dark:bg-white/10 dark:text-white dark:hover:bg-primary">
              <span>시대 시작하기</span>
              <Icon name="arrow_forward" className="text-[18px]" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export const ComingSoonCard: React.FC = () => {
  return (
    <div className="group relative flex flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-gray-200 bg-transparent p-5 text-center transition-all hover:border-primary/50 hover:bg-primary/5 dark:border-white/10 dark:hover:border-primary/50 dark:hover:bg-white/5 min-h-[300px]">
      <div className="mb-3 rounded-full bg-gray-100 p-3 text-gray-400 group-hover:bg-primary/10 group-hover:text-primary dark:bg-white/5 dark:text-gray-500 transition-colors">
        <Icon name="add" className="text-2xl" />
      </div>
      <h3 className="text-lg font-bold text-text-muted dark:text-gray-400">추후 공개 예정</h3>
      <p className="text-sm text-gray-400 dark:text-gray-600 mt-1 max-w-[200px]">
        새로운 커리큘럼이 개발 중입니다.
      </p>
    </div>
  );
};