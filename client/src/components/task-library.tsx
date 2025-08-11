import { useState } from 'react';
import { useDrag } from 'react-dnd';
import { ChevronUp, ChevronDown, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { useTaskTemplates, useCreateTaskTemplate } from '@/hooks/use-schedule';
import { cn } from '@/lib/utils';
import type { TaskTemplate, TaskCategoryType } from '@shared/schema';

interface DraggableTaskProps {
  task: TaskTemplate;
}

const getCategoryColor = (category: TaskCategoryType) => {
  switch (category) {
    case 'work':
      return 'bg-purple-500';
    case 'personal':
      return 'bg-amber-500';
    case 'break':
      return 'bg-emerald-500';
    case 'transition':
      return 'bg-gray-500';
    default:
      return 'bg-slate-500';
  }
};

function DraggableTask({ task }: DraggableTaskProps) {
  const [{ isDragging }, drag] = useDrag({
    type: 'task-template',
    item: task,
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  return (
    <div
      ref={drag}
      className={cn(
        'p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-move hover:shadow-sm transition-shadow',
        isDragging && 'opacity-50'
      )}
    >
      <div className="flex items-center space-x-2">
        <div className={cn('w-3 h-3 rounded-full', getCategoryColor(task.category as TaskCategoryType))} />
        <span className="text-sm font-medium text-slate-900">{task.name}</span>
      </div>
      <p className="text-xs text-slate-500 mt-1">Est. {task.estimatedDuration} min</p>
    </div>
  );
}

export default function TaskLibrary() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { data: templates = [], isLoading } = useTaskTemplates();
  const createTemplate = useCreateTaskTemplate();

  const handleAddCustomTask = async () => {
    // TODO: Open task creation modal or inline form
    console.log('Add custom task');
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
          <div className="space-y-2">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="h-12 bg-slate-200 rounded"></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-slate-900">Task Library</h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1 h-auto"
          >
            {isCollapsed ? (
              <ChevronDown className="w-4 h-4 text-slate-400" />
            ) : (
              <ChevronUp className="w-4 h-4 text-slate-400" />
            )}
          </Button>
        </div>
      </CardHeader>
      
      {!isCollapsed && (
        <CardContent className="pt-0">
          <div className="space-y-2">
            {templates.map((template) => (
              <DraggableTask key={template.id} task={template} />
            ))}
          </div>

          <Button
            variant="ghost"
            onClick={handleAddCustomTask}
            className="w-full mt-3 py-2 text-sm text-primary hover:bg-primary/5 transition-colors"
            disabled={createTemplate.isPending}
          >
            <Plus className="w-4 h-4 mr-1" />
            Add Custom Task
          </Button>
        </CardContent>
      )}
    </Card>
  );
}
