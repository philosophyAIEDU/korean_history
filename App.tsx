import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { EraCard, ComingSoonCard } from './components/EraCard';
import { Footer } from './components/Footer';
import { Icon } from './components/Icon';
import { CURRENT_USER, ERAS } from './constants';

const App: React.FC = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      <Header user={CURRENT_USER} />
      
      <main className="flex-1 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <Hero user={CURRENT_USER} />
          
          {/* Era Selection Header */}
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold tracking-tight text-text-main dark:text-white">시대 선택</h2>
            <div className="flex gap-2">
              <button className="flex size-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10 transition-colors shadow-sm">
                <Icon name="grid_view" />
              </button>
              <button className="flex size-9 items-center justify-center rounded-lg border border-transparent bg-transparent text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors">
                <Icon name="list" />
              </button>
            </div>
          </div>

          {/* Era Cards Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-8 pb-12">
            {ERAS.map((era) => (
              <EraCard key={era.id} era={era} />
            ))}
            <ComingSoonCard />
          </div>

        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default App;