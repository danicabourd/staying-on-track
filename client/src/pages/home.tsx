import HeaderNavigation from '@/components/header-navigation';
import QuickActions from '@/components/quick-actions';
import ScheduleBuilder from '@/components/schedule-builder';
import TaskLibrary from '@/components/task-library';
import DailyProgress from '@/components/daily-progress';
import ADHDTips from '@/components/adhd-tips';
import TaskModal from '@/components/task-modal';
import { useState } from 'react';
import { ChevronDown, ChevronUp, Calendar, Clock, TrendingUp, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface DropdownSectionProps {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function DropdownSection({ title, icon: Icon, children, defaultOpen = true }: DropdownSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <Card>
      <CardHeader className="pb-3">
        <Button
          variant="ghost"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full justify-between p-0 h-auto text-left font-semibold text-slate-900 hover:bg-transparent"
        >
          <div className="flex items-center space-x-2">
            <Icon className="w-5 h-5 text-primary" />
            <span>{title}</span>
          </div>
          {isOpen ? (
            <ChevronUp className="w-4 h-4 text-slate-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400" />
          )}
        </Button>
      </CardHeader>
      
      {isOpen && (
        <CardContent className="pt-0">
          {children}
        </CardContent>
      )}
    </Card>
  );
}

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
                  <Calendar className="text-primary text-2xl w-8 h-8" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <QuickActions onNewTask={() => setIsTaskModalOpen(true)} />

        {/* Organized Dropdown Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Schedule Section */}
          <div className="lg:col-span-2 space-y-6">
            <DropdownSection title="Today's Schedule" icon={Calendar} defaultOpen={true}>
              <ScheduleBuilder onNewTask={() => setIsTaskModalOpen(true)} />
            </DropdownSection>
          </div>

          {/* Sidebar Sections */}
          <div className="space-y-6">
            <DropdownSection title="Task Library" icon={Clock} defaultOpen={true}>
              <TaskLibrary onAddTask={() => setIsTaskModalOpen(true)} />
            </DropdownSection>
            
            <DropdownSection title="Daily Progress" icon={TrendingUp} defaultOpen={true}>
              <DailyProgress />
            </DropdownSection>
            
            <DropdownSection title="ADHD Tips" icon={Lightbulb} defaultOpen={false}>
              <ADHDTips />
            </DropdownSection>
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
