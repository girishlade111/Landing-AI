'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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
    <div className="space-y-12 animate-in fade-in-50">
      <section className="text-center space-y-4">
        <div className="inline-block bg-primary/10 text-primary py-1 px-3 rounded-full text-sm font-medium">
          Your AI-Powered Marketing Co-Pilot
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter">
          Build Landing Pages that <span className="text-primary">Convert</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          Leverage our suite of AI-powered tools to optimize your headlines, generate compelling ad copy, and score your page's persuasiveness. Stop guessing, start converting.
        </p>
        <div className="space-x-4">
            <Button size="lg" onClick={() => setActiveComponent('headline-optimizer')}>
                Get Started <ArrowRight className="ml-2" />
            </Button>
            <Button size="lg" variant="outline">
                Learn More
            </Button>
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <Card 
            key={tool.id} 
            className="flex flex-col transition-all hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
            onClick={() => setActiveComponent(tool.id as ActiveComponent)}
          >
            <CardHeader>
                <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg mt-1">
                        <tool.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                        <CardTitle className="text-lg">{tool.title}</CardTitle>
                        <CardDescription className="pt-1">{tool.description}</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="mt-auto pt-0">
                <div className="flex items-center text-primary font-semibold text-sm">
                    <span>Use Tool</span>
                    <ArrowRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" />
                </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
