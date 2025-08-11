import { useState } from 'react';
import { Lightbulb, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const tips = [
  {
    title: "Break Tasks Into Chunks",
    content: "Break large tasks into 15-25 minute focused chunks with 5-minute breaks between them. This matches your brain's natural attention cycles!"
  },
  {
    title: "Use Visual Cues",
    content: "Color-code your tasks by type (work, personal, breaks) to quickly understand your schedule at a glance and reduce decision fatigue."
  },
  {
    title: "Schedule Buffer Time",
    content: "Add 10-15 minutes of buffer time between tasks to account for transitions and unexpected delays. This reduces stress and keeps you on track."
  },
  {
    title: "Start with Low Energy Tasks",
    content: "Begin your day with easier, routine tasks to build momentum before tackling more challenging work that requires deep focus."
  },
  {
    title: "Use Body Doubling",
    content: "Work alongside others (in person or virtually) to increase focus and accountability. The presence of others can help maintain attention."
  }
];

export default function ADHDTips() {
  const [currentTip, setCurrentTip] = useState(0);

  const nextTip = () => {
    setCurrentTip((prev) => (prev + 1) % tips.length);
  };

  const tip = tips[currentTip];

  return (
    <Card className="bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
      <CardContent className="p-4">
        <div className="flex items-center space-x-2 mb-3">
          <Lightbulb className="w-4 h-4 text-purple-600" />
          <h3 className="font-semibold text-slate-900">ADHD Tip</h3>
        </div>
        
        <div className="mb-3">
          <h4 className="text-sm font-medium text-slate-900 mb-1">{tip.title}</h4>
          <p className="text-sm text-slate-700 leading-relaxed">
            {tip.content}
          </p>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-500">
            {currentTip + 1} of {tips.length}
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={nextTip}
            className="text-xs text-purple-600 hover:text-purple-700 font-medium p-0 h-auto"
          >
            More Tips <ArrowRight className="w-3 h-3 ml-1" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
