'use client';

import { useState } from 'react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarFooter,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  TextCursorInput,
  Newspaper,
  Gem,
  GitCompareArrows,
  BarChart3,
  Settings,
} from 'lucide-react';
import { Logo } from '@/components/logo';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import dynamic from 'next/dynamic';

const Dashboard = dynamic(() => import('@/components/dashboard'), { ssr: false });
const HeadlineOptimizer = dynamic(() => import('@/components/headline-optimizer'), { ssr: false });
const AdCopyGenerator = dynamic(() => import('@/components/ad-copy-generator'), { ssr: false });
const PersuasivenessScore = dynamic(() => import('@/components/persuasiveness-score'), { ssr: false });
const Analytics = dynamic(() => import('@/components/analytics'), { ssr: false });
const AbTesting = dynamic(() => import('@/components/ab-testing'), { ssr: false });

export type ActiveComponent =
  | 'dashboard'
  | 'headline-optimizer'
  | 'ad-copy-generator'
  | 'persuasiveness-score'
  | 'ab-testing'
  | 'analytics';

export default function Home() {
  const [activeComponent, setActiveComponent] = useState<ActiveComponent>('dashboard');

  const renderComponent = () => {
    switch (activeComponent) {
      case 'dashboard':
        return <Dashboard setActiveComponent={setActiveComponent} />;
      case 'headline-optimizer':
        return <HeadlineOptimizer />;
      case 'ad-copy-generator':
        return <AdCopyGenerator />;
      case 'persuasiveness-score':
        return <PersuasivenessScore />;
      case 'analytics':
        return <Analytics />;
      case 'ab-testing':
        return <AbTesting />;
      default:
        return <Dashboard setActiveComponent={setActiveComponent} />;
    }
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'headline-optimizer', label: 'Headline Optimizer', icon: TextCursorInput },
    { id: 'ad-copy-generator', label: 'Ad Copy Generator', icon: Newspaper },
    { id: 'persuasiveness-score', label: 'Persuasiveness Score', icon: Gem },
    { id: 'ab-testing', label: 'A/B Testing', icon: GitCompareArrows },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ];

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.id}>
                <SidebarMenuButton
                  onMouseEnter={() => {
                    switch (item.id) {
                      case 'dashboard':
                        Dashboard.preload();
                        break;
                      case 'headline-optimizer':
                        HeadlineOptimizer.preload();
                        break;
                      case 'ad-copy-generator':
                        AdCopyGenerator.preload();
                        break;
                      case 'persuasiveness-score':
                        PersuasivenessScore.preload();
                        break;
                      case 'analytics':
                        Analytics.preload();
                        break;
                      case 'ab-testing':
                        AbTesting.preload();
                        break;
                    }
                  }}
                  onClick={() => setActiveComponent(item.id as ActiveComponent)}
                  isActive={activeComponent === item.id}
                  tooltip={item.label}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
           <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton tooltip="Settings">
                    <Settings/>
                    <span>Settings</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <div className="flex items-center gap-3 p-2 group-data-[collapsible=icon]:justify-center">
                    <Avatar className="h-8 w-8">
                        <AvatarImage src="https://placehold.co/40x40.png" alt="User Avatar" data-ai-hint="person avatar" />
                        <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col text-sm group-data-[collapsible=icon]:hidden">
                        <span className="font-semibold text-sidebar-foreground">User</span>
                        <span className="text-muted-foreground text-xs">user@email.com</span>
                    </div>
                </div>
            </SidebarMenuItem>
           </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <div className="p-4 md:p-8 w-full min-h-svh">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl md:text-3xl font-bold capitalize text-primary">
                    {activeComponent.replace(/-/g, ' ')}
                </h1>
                <div className="md:hidden">
                    <SidebarTrigger />
                </div>
            </div>
            {renderComponent()}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
