import HeaderNavigation from '@/components/header-navigation';
import QuickActions from '@/components/quick-actions';
import ScheduleBuilder from '@/components/schedule-builder';
import TaskLibrary from '@/components/task-library';
import DailyProgress from '@/components/daily-progress';
import ADHDTips from '@/components/adhd-tips';
import TaskModal from '@/components/task-modal';
import { useState } from 'react';

export default function Home() {
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      <HeaderNavigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl p-6 border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-slate-900 mb-2">Good morning!</h2>
                <p className="text-slate-600">Ready to build your focused day? Let's create a schedule that works with your brain.</p>
              </div>
              <div className="hidden sm:block">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                  <i className="fas fa-brain text-primary text-2xl"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        <QuickActions onNewTask={() => setIsTaskModalOpen(true)} />

        {/* Main Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Schedule Builder Section */}
          <div className="lg:col-span-2">
            <ScheduleBuilder onNewTask={() => setIsTaskModalOpen(true)} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <TaskLibrary />
            <DailyProgress />
            <ADHDTips />
          </div>
        </div>
      </main>

      <TaskModal 
        isOpen={isTaskModalOpen} 
        onClose={() => setIsTaskModalOpen(false)} 
      />
    </div>
  );
}
