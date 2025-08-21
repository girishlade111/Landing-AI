import { Rocket } from 'lucide-react';
import React from 'react';

export function Logo() {
  return (
    <div className="flex items-center gap-2 font-bold text-xl text-primary group-data-[collapsible=icon]:justify-center">
      <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
        <Rocket className="h-5 w-5" />
      </div>
      <span className="group-data-[collapsible=icon]:hidden">LandingAI</span>
    </div>
  );
}
