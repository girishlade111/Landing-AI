'use client';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Gem, Newspaper, TextCursorInput } from "lucide-react";
import type { Dispatch, SetStateAction } from "react";
import type { ActiveComponent } from "@/app/page";

interface DashboardProps {
    setActiveComponent: Dispatch<SetStateAction<ActiveComponent>>;
}

export default function Dashboard({ setActiveComponent }: DashboardProps) {
  const tools = [
    {
      id: 'headline-optimizer',
      title: "Headline Optimizer",
      description: "Generate headline variations to boost your click-through rates.",
      icon: TextCursorInput,
    },
    {
      id: 'ad-copy-generator',
      title: "Ad Copy Generator",
      description: "Create compelling short-form ad copy for your campaigns.",
      icon: Newspaper,
    },
    {
      id: 'persuasiveness-score',
      title: "Persuasiveness Score",
      description: "Evaluate your landing page's effectiveness based on proven best practices.",
      icon: Gem,
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in-50">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Welcome to LandingAI!</h2>
        <p className="text-muted-foreground">
          Your AI-powered toolkit to build and optimize high-converting landing pages.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <Card key={tool.id} className="flex flex-col transition-all hover:shadow-lg hover:-translate-y-1">
            <CardHeader>
                <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg mt-1">
                        <tool.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                        <CardTitle>{tool.title}</CardTitle>
                        <CardDescription className="pt-1">{tool.description}</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardFooter className="mt-auto bg-slate-50 dark:bg-slate-900/50 p-4 rounded-b-lg">
              <Button onClick={() => setActiveComponent(tool.id as ActiveComponent)} variant="secondary" className="w-full bg-transparent shadow-none border-0 hover:text-primary justify-between">
                Use Tool <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
