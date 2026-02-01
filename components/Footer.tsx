import React from 'react';
import { Icon } from './Icon';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#e5e5ea] bg-white py-12 dark:border-white/10 dark:bg-background-dark mt-auto">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:text-left">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-center gap-2 sm:justify-start">
            <div className="flex size-6 items-center justify-center rounded bg-primary text-white">
              <Icon name="history_edu" className="text-[14px]" />
            </div>
            <span className="font-bold text-text-main dark:text-white">한국사 마스터</span>
          </div>
          <p className="text-sm text-text-muted dark:text-gray-500">한국사능력검정시험 완전 정복.</p>
        </div>
        
        <div className="flex gap-8 text-sm font-medium text-text-muted dark:text-gray-400">
          <a href="#" className="hover:text-primary dark:hover:text-white transition-colors">개인정보처리방침</a>
          <a href="#" className="hover:text-primary dark:hover:text-white transition-colors">이용약관</a>
          <a href="#" className="hover:text-primary dark:hover:text-white transition-colors">고객지원</a>
        </div>
        
        <p className="text-xs text-gray-400 dark:text-gray-600">© 2023 K-History Master. All rights reserved.</p>
      </div>
    </footer>
  );
};