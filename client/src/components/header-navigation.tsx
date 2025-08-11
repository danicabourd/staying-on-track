import { useState } from 'react';
import { CalendarCheck, CalendarPlus, LayersIcon, TrendingUp, Settings, Menu, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export default function HeaderNavigation() {
  const [isDropdownOpen, setIsDropdownOpen] = useState<string | null>(null);

  const scheduleItems = [
    { label: 'New Schedule', icon: CalendarPlus, action: () => console.log('New Schedule') },
    { label: 'Time Blocks', icon: CalendarCheck, action: () => console.log('Time Blocks') },
    { label: 'Quick Edit', icon: CalendarCheck, action: () => console.log('Quick Edit') },
  ];

  const templateItems = [
    { label: 'Work Day', icon: CalendarCheck, action: () => console.log('Work Day') },
    { label: 'Weekend', icon: CalendarCheck, action: () => console.log('Weekend') },
    { label: 'Study Session', icon: CalendarCheck, action: () => console.log('Study Session') },
  ];

  const analyticsItems = [
    { label: 'Completion Rate', icon: TrendingUp, action: () => console.log('Completion Rate') },
    { label: 'Time Patterns', icon: TrendingUp, action: () => console.log('Time Patterns') },
    { label: 'Weekly Goals', icon: TrendingUp, action: () => console.log('Weekly Goals') },
  ];

  const settingsItems = [
    { label: 'Profile', icon: Settings, action: () => console.log('Profile') },
    { label: 'Notifications', icon: Settings, action: () => console.log('Notifications') },
    { label: 'Appearance', icon: Settings, action: () => console.log('Appearance') },
  ];

  const DropdownButton = ({ 
    title, 
    icon: Icon, 
    items, 
    dropdownKey 
  }: { 
    title: string; 
    icon: any; 
    items: any[]; 
    dropdownKey: string;
  }) => (
    <DropdownMenu 
      onOpenChange={(open) => setIsDropdownOpen(open ? dropdownKey : null)}
    >
      <DropdownMenuTrigger asChild>
        <Button 
          variant="ghost" 
          className="flex items-center space-x-1 px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors duration-200"
        >
          <Icon className="w-4 h-4" />
          <span>{title}</span>
          <ChevronDown 
            className={`w-3 h-3 transition-transform duration-200 ${
              isDropdownOpen === dropdownKey ? 'rotate-180' : ''
            }`} 
          />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48">
        {items.map((item, index) => (
          <DropdownMenuItem key={index} onClick={item.action}>
            <item.icon className="w-4 h-4 mr-2 text-primary" />
            {item.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );

  return (
    <header className="bg-white shadow-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <CalendarCheck className="text-white w-5 h-5" />
            </div>
            <h1 className="text-xl font-semibold text-slate-900">FocusFlow</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            <DropdownButton 
              title="Schedule Builder" 
              icon={CalendarPlus} 
              items={scheduleItems}
              dropdownKey="schedule"
            />
            <DropdownButton 
              title="Templates" 
              icon={LayersIcon} 
              items={templateItems}
              dropdownKey="templates"
            />
            <DropdownButton 
              title="Analytics" 
              icon={TrendingUp} 
              items={analyticsItems}
              dropdownKey="analytics"
            />
            <DropdownButton 
              title="Settings" 
              icon={Settings} 
              items={settingsItems}
              dropdownKey="settings"
            />
          </nav>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" className="md:hidden">
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <h3 className="font-semibold text-slate-900 mb-2">Schedule Builder</h3>
                  {scheduleItems.map((item, index) => (
                    <Button 
                      key={index}
                      variant="ghost" 
                      className="w-full justify-start" 
                      onClick={item.action}
                    >
                      <item.icon className="w-4 h-4 mr-2" />
                      {item.label}
                    </Button>
                  ))}
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-semibold text-slate-900 mb-2">Templates</h3>
                  {templateItems.map((item, index) => (
                    <Button 
                      key={index}
                      variant="ghost" 
                      className="w-full justify-start" 
                      onClick={item.action}
                    >
                      <item.icon className="w-4 h-4 mr-2" />
                      {item.label}
                    </Button>
                  ))}
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-semibold text-slate-900 mb-2">Analytics</h3>
                  {analyticsItems.map((item, index) => (
                    <Button 
                      key={index}
                      variant="ghost" 
                      className="w-full justify-start" 
                      onClick={item.action}
                    >
                      <item.icon className="w-4 h-4 mr-2" />
                      {item.label}
                    </Button>
                  ))}
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-semibold text-slate-900 mb-2">Settings</h3>
                  {settingsItems.map((item, index) => (
                    <Button 
                      key={index}
                      variant="ghost" 
                      className="w-full justify-start" 
                      onClick={item.action}
                    >
                      <item.icon className="w-4 h-4 mr-2" />
                      {item.label}
                    </Button>
                  ))}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
