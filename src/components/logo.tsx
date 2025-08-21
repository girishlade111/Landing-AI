import { Rocket } from 'lucide-react';
import React from 'react';

export function Logo() {
  return (
    <div className="flex items-center gap-2.5 font-bold text-xl text-primary-foreground group-data-[collapsible=icon]:justify-center">
      <div className="bg-primary/90 text-primary-foreground p-2 rounded-lg">
        <Rocket className="h-5 w-5" />
      </div>
      <span className="group-data-[collapsible=icon]:hidden">LandingAI</span>
    </div>
  );
}
