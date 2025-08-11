import { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useCreateTaskTemplate, useTodaySchedule, useCreateTimeBlock } from '@/hooks/use-schedule';
import { useToast } from '@/hooks/use-toast';
import type { TaskCategoryType, TaskPriorityType } from '@shared/schema';
import { cn } from '@/lib/utils';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TaskModal({ isOpen, onClose }: TaskModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    duration: '30',
    category: 'work' as TaskCategoryType,
    priority: 'medium' as TaskPriorityType,
    startTime: '',
  });
  const [isTemplate, setIsTemplate] = useState(false);

  const { data: todayData } = useTodaySchedule();
  const createTemplate = useCreateTaskTemplate();
  const createTimeBlock = useCreateTimeBlock();
  const { toast } = useToast();

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      duration: '30',
      category: 'work',
      priority: 'medium',
      startTime: '',
    });
    setIsTemplate(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      toast({
        title: "Error",
        description: "Task name is required",
        variant: "destructive",
      });
      return;
    }

    try {
      if (isTemplate) {
        // Create as template only
        await createTemplate.mutateAsync({
          name: formData.name,
          description: formData.description,
          estimatedDuration: parseInt(formData.duration),
          category: formData.category,
          priority: formData.priority,
        });
        
        toast({
          title: "Success",
          description: "Task template created successfully",
        });
      } else {
        // Create and add to schedule
        if (!todayData?.schedule) {
          toast({
            title: "Error",
            description: "No schedule found for today",
            variant: "destructive",
          });
          return;
        }

        await createTimeBlock.mutateAsync({
          scheduleId: todayData.schedule.id,
          title: formData.name,
          description: formData.description,
          startTime: formData.startTime || '09:00',
          duration: parseInt(formData.duration),
          category: formData.category,
          priority: formData.priority,
        });
        
        toast({
          title: "Success",
          description: "Task added to schedule successfully",
        });
      }

      resetForm();
      onClose();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create task",
        variant: "destructive",
      });
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const categories = [
    { value: 'work', label: 'Work', color: 'bg-purple-500' },
    { value: 'personal', label: 'Personal', color: 'bg-amber-500' },
    { value: 'break', label: 'Break', color: 'bg-emerald-500' },
    { value: 'transition', label: 'Transition', color: 'bg-gray-500' },
  ];

  const priorities = [
    { value: 'low', label: 'Low', color: 'border-emerald-500 hover:bg-emerald-50' },
    { value: 'medium', label: 'Medium', color: 'border-amber-500 hover:bg-amber-50' },
    { value: 'high', label: 'High', color: 'border-red-500 hover:bg-red-50' },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Add New Task</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Task Name */}
          <div>
            <Label htmlFor="name" className="text-sm font-medium text-slate-700">
              Task Name
            </Label>
            <Input
              id="name"
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="Enter task name"
              className="mt-1"
              required
            />
          </div>

          {/* Description */}
          <div>
            <Label htmlFor="description" className="text-sm font-medium text-slate-700">
              Description (Optional)
            </Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Enter task description"
              className="mt-1"
              rows={2}
            />
          </div>

          {/* Duration */}
          <div>
            <Label htmlFor="duration" className="text-sm font-medium text-slate-700">
              Duration
            </Label>
            <Select value={formData.duration} onValueChange={(value) => handleInputChange('duration', value)}>
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="15">15 minutes</SelectItem>
                <SelectItem value="30">30 minutes</SelectItem>
                <SelectItem value="45">45 minutes</SelectItem>
                <SelectItem value="60">60 minutes</SelectItem>
                <SelectItem value="90">90 minutes</SelectItem>
                <SelectItem value="120">120 minutes</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Start Time (only if adding to schedule) */}
          {!isTemplate && (
            <div>
              <Label htmlFor="startTime" className="text-sm font-medium text-slate-700">
                Start Time
              </Label>
              <Input
                id="startTime"
                type="time"
                value={formData.startTime}
                onChange={(e) => handleInputChange('startTime', e.target.value)}
                className="mt-1"
                required
              />
            </div>
          )}

          {/* Category */}
          <div>
            <Label className="text-sm font-medium text-slate-700 mb-2 block">
              Category
            </Label>
            <div className="grid grid-cols-2 gap-2">
              {categories.map((category) => (
                <Button
                  key={category.value}
                  type="button"
                  variant="outline"
                  className={cn(
                    'p-3 h-auto transition-colors text-center',
                    formData.category === category.value 
                      ? 'border-primary bg-primary/10' 
                      : 'border-slate-200 hover:bg-slate-50'
                  )}
                  onClick={() => handleInputChange('category', category.value)}
                >
                  <div className={cn('w-4 h-4 rounded-full mx-auto mb-1', category.color)} />
                  <span className="text-xs">{category.label}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Priority */}
          <div>
            <Label className="text-sm font-medium text-slate-700 mb-2 block">
              Priority
            </Label>
            <div className="flex space-x-2">
              {priorities.map((priority) => (
                <Button
                  key={priority.value}
                  type="button"
                  variant="outline"
                  className={cn(
                    'flex-1 py-2 px-3 text-sm transition-colors',
                    formData.priority === priority.value 
                      ? priority.color.replace('hover:bg-', 'bg-').replace('border-', 'border-2 border-')
                      : 'border-slate-200 hover:bg-slate-50'
                  )}
                  onClick={() => handleInputChange('priority', priority.value)}
                >
                  {priority.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Template Toggle */}
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="template"
              checked={isTemplate}
              onChange={(e) => setIsTemplate(e.target.checked)}
              className="rounded"
            />
            <Label htmlFor="template" className="text-sm text-slate-600">
              Save as template only (don't add to schedule)
            </Label>
          </div>

          {/* Actions */}
          <div className="flex space-x-3 pt-4">
            <Button 
              type="button" 
              variant="outline" 
              className="flex-1" 
              onClick={() => {
                resetForm();
                onClose();
              }}
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              className="flex-1"
              disabled={createTemplate.isPending || createTimeBlock.isPending}
            >
              {isTemplate ? 'Save Template' : 'Add Task'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
