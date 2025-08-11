import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { format } from 'date-fns';
import type { Schedule, TimeBlock, InsertTimeBlock, TaskTemplate } from '@shared/schema';

export function useTodaySchedule() {
  return useQuery({
    queryKey: ['/api/today'],
    select: (data: { schedule: Schedule; timeBlocks: TimeBlock[]; progressStats: any }) => data,
  });
}

export function useScheduleByDate(date: string) {
  return useQuery({
    queryKey: ['/api/schedules/date', date],
  });
}

export function useTimeBlocks(scheduleId: string) {
  return useQuery({
    queryKey: ['/api/schedules', scheduleId, 'timeblocks'],
    enabled: !!scheduleId,
  });
}

export function useTaskTemplates() {
  return useQuery({
    queryKey: ['/api/task-templates'],
  });
}

export function useCreateTimeBlock() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (timeBlock: InsertTimeBlock) => {
      const response = await apiRequest('POST', '/api/timeblocks', timeBlock);
      return response.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['/api/today'] });
      queryClient.invalidateQueries({ queryKey: ['/api/schedules', data.scheduleId, 'timeblocks'] });
    },
  });
}

export function useUpdateTimeBlock() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: Partial<TimeBlock> }) => {
      const response = await apiRequest('PATCH', `/api/timeblocks/${id}`, updates);
      return response.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['/api/today'] });
      queryClient.invalidateQueries({ queryKey: ['/api/schedules', data.scheduleId, 'timeblocks'] });
    },
  });
}

export function useDeleteTimeBlock() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: string) => {
      await apiRequest('DELETE', `/api/timeblocks/${id}`);
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/today'] });
      queryClient.invalidateQueries({ queryKey: ['/api/schedules'] });
    },
  });
}

export function useCreateTaskTemplate() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (template: Omit<TaskTemplate, 'id' | 'createdAt'>) => {
      const response = await apiRequest('POST', '/api/task-templates', template);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/task-templates'] });
    },
  });
}

export function useProgressStats(date?: string) {
  const queryDate = date || format(new Date(), 'yyyy-MM-dd');
  
  return useQuery({
    queryKey: ['/api/progress', queryDate],
  });
}

export function useUpdateProgressStats() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ date, updates }: { date: string; updates: any }) => {
      const response = await apiRequest('PATCH', `/api/progress/${date}`, updates);
      return response.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['/api/progress', data.date] });
      queryClient.invalidateQueries({ queryKey: ['/api/today'] });
    },
  });
}
