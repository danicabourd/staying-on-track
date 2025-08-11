import { useState } from 'react';
import { useDrop } from 'react-dnd';
import { format } from 'date-fns';
import { Calendar, Plus, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useTodaySchedule, useCreateTimeBlock, useUpdateTimeBlock, useDeleteTimeBlock } from '@/hooks/use-schedule';
import type { TimeBlock, TaskTemplate, TaskCategoryType, TaskPriorityType } from '@shared/schema';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface ScheduleBuilderProps {
  onNewTask: () => void;
}

interface TimeSlotProps {
  time: string;
  timeBlock?: TimeBlock;
  onDrop: (template: TaskTemplate, time: string) => void;
  onEdit: (timeBlock: TimeBlock) => void;
  onDelete: (timeBlock: TimeBlock) => void;
  onToggleComplete: (timeBlock: TimeBlock) => void;
}

const getCategoryIcon = (category: TaskCategoryType) => {
  switch (category) {
    case 'work':
      return 'fas fa-laptop-code';
    case 'personal':
      return 'fas fa-utensils';
    case 'break':
      return 'fas fa-coffee';
    case 'transition':
      return 'fas fa-walking';
    default:
      return 'fas fa-clock';
  }
};

const getCategoryColor = (category: TaskCategoryType) => {
  switch (category) {
    case 'work':
      return 'task-work border-l-4';
    case 'personal':
      return 'task-personal border-l-4';
    case 'break':
      return 'task-break border-l-4';
    case 'transition':
      return 'task-transition border-l-4';
    default:
      return 'bg-slate-100 border-l-slate-500 border-l-4';
  }
};

const getPriorityColor = (priority: TaskPriorityType) => {
  switch (priority) {
    case 'high':
      return 'bg-red-500 text-white';
    case 'medium':
      return 'bg-amber-500 text-white';
    case 'low':
      return 'bg-emerald-500 text-white';
    default:
      return 'bg-slate-500 text-white';
  }
};

function TimeSlot({ time, timeBlock, onDrop, onEdit, onDelete, onToggleComplete }: TimeSlotProps) {
  const [{ isOver }, drop] = useDrop({
    accept: 'task-template',
    drop: (item: TaskTemplate) => {
      onDrop(item, time);
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  if (timeBlock) {
    return (
      <div ref={drop} className="flex items-center group">
        <div className="w-16 text-xs text-slate-500 font-medium">{time}</div>
        <div className="flex-1 ml-4">
          <div 
            className={cn(
              'p-3 rounded-lg hover:shadow-sm transition-shadow cursor-pointer',
              getCategoryColor(timeBlock.category as TaskCategoryType),
              timeBlock.completed && 'opacity-60'
            )}
            onClick={() => onToggleComplete(timeBlock)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <i className={`${getCategoryIcon(timeBlock.category as TaskCategoryType)} text-sm`} />
                <span className={cn("font-medium", timeBlock.completed && "line-through")}>
                  {timeBlock.title}
                </span>
              </div>
              <div className="flex items-center space-x-1">
                {timeBlock.priority !== 'low' && (
                  <Badge className={cn("text-xs", getPriorityColor(timeBlock.priority as TaskPriorityType))}>
                    {timeBlock.priority}
                  </Badge>
                )}
                <span className="text-xs text-slate-500">{timeBlock.duration} min</span>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="p-1 h-auto text-slate-400 hover:text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <MoreHorizontal className="w-3 h-3" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem onClick={() => onEdit(timeBlock)}>
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onDelete(timeBlock)}>
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
            {timeBlock.description && (
              <p className="text-xs text-slate-500 mt-1">{timeBlock.description}</p>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div ref={drop} className="flex items-center group">
      <div className="w-16 text-xs text-slate-500 font-medium">{time}</div>
      <div className="flex-1 ml-4">
        <div 
          className={cn(
            'border-2 border-dashed border-slate-200 p-4 rounded-lg hover:border-primary hover:bg-primary/5 transition-colors cursor-pointer',
            isOver && 'border-primary bg-primary/10'
          )}
        >
          <div className="text-center">
            <Plus className="w-4 h-4 text-slate-400 mx-auto" />
            <p className="text-xs text-slate-500 mt-1">
              {isOver ? 'Drop here' : 'Add time block'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ScheduleBuilder({ onNewTask }: ScheduleBuilderProps) {
  const { data: todayData, isLoading } = useTodaySchedule();
  const createTimeBlock = useCreateTimeBlock();
  const updateTimeBlock = useUpdateTimeBlock();
  const deleteTimeBlock = useDeleteTimeBlock();

  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 8; hour < 18; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        slots.push(time);
      }
    }
    return slots;
  };

  const timeSlots = generateTimeSlots();
  const timeBlocks = todayData?.timeBlocks || [];
  const schedule = todayData?.schedule;

  const handleDrop = async (template: TaskTemplate, time: string) => {
    if (!schedule) return;

    const newTimeBlock = {
      scheduleId: schedule.id,
      title: template.name,
      description: template.description || '',
      startTime: time,
      duration: template.estimatedDuration,
      category: template.category,
      priority: template.priority,
    };

    try {
      await createTimeBlock.mutateAsync(newTimeBlock);
    } catch (error) {
      console.error('Failed to create time block:', error);
    }
  };

  const handleToggleComplete = async (timeBlock: TimeBlock) => {
    try {
      await updateTimeBlock.mutateAsync({
        id: timeBlock.id,
        updates: { completed: !timeBlock.completed },
      });
    } catch (error) {
      console.error('Failed to toggle completion:', error);
    }
  };

  const handleEdit = (timeBlock: TimeBlock) => {
    // TODO: Open edit modal
    console.log('Edit time block:', timeBlock);
  };

  const handleDelete = async (timeBlock: TimeBlock) => {
    try {
      await deleteTimeBlock.mutateAsync(timeBlock.id);
    } catch (error) {
      console.error('Failed to delete time block:', error);
    }
  };

  const getTimeBlockForSlot = (time: string) => {
    return timeBlocks.find(block => block.startTime === time);
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <div className="animate-pulse space-y-2">
            <div className="h-4 bg-slate-200 rounded w-1/4"></div>
            <div className="h-3 bg-slate-200 rounded w-1/3"></div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="animate-pulse flex items-center space-x-4">
                <div className="h-4 bg-slate-200 rounded w-16"></div>
                <div className="h-12 bg-slate-200 rounded flex-1"></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900">Today's Schedule</h3>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-slate-500">
              {format(new Date(), 'EEEE, MMM d')}
            </span>
            <Button variant="ghost" size="sm">
              <Calendar className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-1">
          {timeSlots.map((time) => (
            <TimeSlot
              key={time}
              time={time}
              timeBlock={getTimeBlockForSlot(time)}
              onDrop={handleDrop}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onToggleComplete={handleToggleComplete}
            />
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-slate-200">
          <Button 
            onClick={onNewTask} 
            className="w-full"
            disabled={createTimeBlock.isPending}
          >
            <Plus className="w-4 h-4 mr-2" />
            Add New Time Block
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
