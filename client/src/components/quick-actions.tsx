import { Button } from '@/components/ui/button';
import { Plus, Copy, History, Lightbulb } from 'lucide-react';

interface QuickActionsProps {
  onNewTask: () => void;
}

export default function QuickActions({ onNewTask }: QuickActionsProps) {
  const actions = [
    {
      title: 'New Schedule',
      description: 'Start fresh',
      icon: Plus,
      color: 'primary',
      onClick: onNewTask,
    },
    {
      title: 'Use Template',
      description: 'Quick start',
      icon: Copy,
      color: 'secondary',
      onClick: () => console.log('Use Template'),
    },
    {
      title: "Yesterday's Plan",
      description: 'Continue',
      icon: History,
      color: 'personal',
      onClick: () => console.log("Yesterday's Plan"),
    },
    {
      title: 'ADHD Tips',
      description: 'Get help',
      icon: Lightbulb,
      color: 'work',
      onClick: () => console.log('ADHD Tips'),
    },
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'primary':
        return 'hover:border-primary hover:shadow-md group-hover:bg-primary group-hover:text-white bg-primary/10 text-primary';
      case 'secondary':
        return 'hover:border-emerald-500 hover:shadow-md group-hover:bg-emerald-500 group-hover:text-white bg-emerald-100 text-emerald-600';
      case 'personal':
        return 'hover:border-amber-500 hover:shadow-md group-hover:bg-amber-500 group-hover:text-white bg-amber-100 text-amber-600';
      case 'work':
        return 'hover:border-purple-500 hover:shadow-md group-hover:bg-purple-500 group-hover:text-white bg-purple-100 text-purple-600';
      default:
        return 'hover:border-primary hover:shadow-md group-hover:bg-primary group-hover:text-white bg-primary/10 text-primary';
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {actions.map((action, index) => (
        <Button
          key={index}
          variant="outline"
          className="bg-white p-4 h-auto border border-slate-200 hover:shadow-md transition-all duration-200 text-left group"
          onClick={action.onClick}
        >
          <div className="flex items-center space-x-3 w-full">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${getColorClasses(action.color)}`}>
              <action.icon className="w-5 h-5" />
            </div>
            <div>
              <p className="font-medium text-slate-900">{action.title}</p>
              <p className="text-sm text-slate-500">{action.description}</p>
            </div>
          </div>
        </Button>
      ))}
    </div>
  );
}
