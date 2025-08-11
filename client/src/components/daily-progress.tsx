import { useEffect, useState } from 'react';
import { Flame } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useTodaySchedule } from '@/hooks/use-schedule';
import { format } from 'date-fns';
import type { TimeBlock, TaskCategoryType } from '@shared/schema';

interface ProgressData {
  overall: number;
  work: { completed: number; total: number };
  personal: { completed: number; total: number };
  break: { completed: number; total: number };
}

export default function DailyProgress() {
  const { data: todayData, isLoading } = useTodaySchedule();
  const [progress, setProgress] = useState<ProgressData>({
    overall: 0,
    work: { completed: 0, total: 0 },
    personal: { completed: 0, total: 0 },
    break: { completed: 0, total: 0 },
  });
  const [focusStreak, setFocusStreak] = useState(3);

  useEffect(() => {
    if (todayData?.timeBlocks) {
      calculateProgress(todayData.timeBlocks);
    }
  }, [todayData?.timeBlocks]);

  const calculateProgress = (timeBlocks: TimeBlock[]) => {
    const totalTasks = timeBlocks.length;
    const completedTasks = timeBlocks.filter(block => block.completed).length;
    
    const workTasks = timeBlocks.filter(block => block.category === 'work');
    const personalTasks = timeBlocks.filter(block => block.category === 'personal');
    const breakTasks = timeBlocks.filter(block => block.category === 'break');

    const workCompleted = workTasks.filter(block => block.completed).length;
    const personalCompleted = personalTasks.filter(block => block.completed).length;
    const breakCompleted = breakTasks.filter(block => block.completed).length;

    setProgress({
      overall: totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0,
      work: { completed: workCompleted, total: workTasks.length },
      personal: { completed: personalCompleted, total: personalTasks.length },
      break: { completed: breakCompleted, total: breakTasks.length },
    });
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <div className="animate-pulse">
            <div className="h-4 bg-slate-200 rounded w-1/2"></div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="animate-pulse">
              <div className="h-2 bg-slate-200 rounded w-full"></div>
            </div>
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="animate-pulse flex justify-between">
                  <div className="h-3 bg-slate-200 rounded w-1/3"></div>
                  <div className="h-3 bg-slate-200 rounded w-1/6"></div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-4">
        <h3 className="font-semibold text-slate-900">Today's Progress</h3>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Overall Progress */}
        <div>
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-slate-600">Overall Completion</span>
            <span className="font-medium text-slate-900">{progress.overall}%</span>
          </div>
          <Progress value={progress.overall} className="h-2" />
        </div>

        {/* Category Breakdown */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
              <span className="text-sm text-slate-600">Work Tasks</span>
            </div>
            <span className="text-sm font-medium text-slate-900">
              {progress.work.completed}/{progress.work.total}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
              <span className="text-sm text-slate-600">Personal</span>
            </div>
            <span className="text-sm font-medium text-slate-900">
              {progress.personal.completed}/{progress.personal.total}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
              <span className="text-sm text-slate-600">Breaks</span>
            </div>
            <span className="text-sm font-medium text-slate-900">
              {progress.break.completed}/{progress.break.total}
            </span>
          </div>
        </div>

        {/* Focus Streak */}
        <div className="pt-3 border-t border-slate-200">
          <div className="flex items-center space-x-2">
            <Flame className="w-4 h-4 text-amber-500" />
            <span className="text-sm text-slate-600">Focus Streak:</span>
            <span className="text-sm font-medium text-slate-900">{focusStreak} days</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
