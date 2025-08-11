import { DndProvider as ReactDndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { TouchBackend } from 'react-dnd-touch-backend';
import { useIsMobile } from '@/hooks/use-mobile';

interface DndProviderProps {
  children: React.ReactNode;
}

export function DndProvider({ children }: DndProviderProps) {
  const isMobile = useIsMobile();
  
  return (
    <ReactDndProvider backend={isMobile ? TouchBackend : HTML5Backend}>
      {children}
    </ReactDndProvider>
  );
}
