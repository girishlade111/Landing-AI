'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { persuasivenessScore, PersuasivenessScoreOutput } from '@/ai/flows/persuasiveness-score';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Wand2, Info } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from './ui/skeleton';
import { ScrollArea } from './ui/scroll-area';

const formSchema = z.object({
  heroHeadline: z.string().min(5, 'Headline is too short.'),
  heroSubheadline: z.string().min(10, 'Subheadline is too short.'),
  primaryCtaText: z.string().min(2, 'CTA text is required.'),
  featureDescriptions: z.string().min(20, 'Please describe at least one feature.'),
  trustSignals: z.string().min(10, 'Please describe your trust signals.'),
});

export default function PersuasivenessScore() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<PersuasivenessScoreOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      heroHeadline: '',
      heroSubheadline: '',
      primaryCtaText: '',
      featureDescriptions: '',
      trustSignals: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const input = {
        ...values,
        featureDescriptions: values.featureDescriptions.split('\n').filter(s => s.trim() !== ''),
      };
      const response = await persuasivenessScore(input);
      setResult(response);
    } catch (error) {
      console.error(error);
      toast({
        title: 'Error',
        description: 'Failed to calculate score. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  }

  const ScoreBar = ({ title, score }: { title: string, score: number }) => (
    <div className="space-y-2">
      <div className="flex justify-between items-baseline">
        <p className="font-medium">{title}</p>
        <span className="font-bold text-xl text-primary">{score}/100</span>
      </div>
      <Progress value={score} className="h-2" />
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
      <Card className="lg:col-span-1 sticky top-8">
        <CardHeader>
          <CardTitle>Evaluate Your Page</CardTitle>
          <CardDescription>
            Enter your landing page content to get a score and improvement tips.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent>
                <ScrollArea className="h-[calc(100vh-22rem)] pr-4">
                    <div className="space-y-4">
                        <FormField control={form.control} name="heroHeadline" render={({ field }) => (
                            <FormItem><FormLabel>Hero Headline</FormLabel><FormControl><Input placeholder="e.g., Effortless Collaboration" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="heroSubheadline" render={({ field }) => (
                            <FormItem><FormLabel>Hero Subheadline</FormLabel><FormControl><Textarea placeholder="The all-in-one platform for hybrid teams..." className="h-24" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="primaryCtaText" render={({ field }) => (
                            <FormItem><FormLabel>Primary CTA Text</FormLabel><FormControl><Input placeholder="e.g., Start Your 14-Day Free Trial" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="featureDescriptions" render={({ field }) => (
                            <FormItem><FormLabel>Feature Descriptions (one per line)</FormLabel><FormControl><Textarea placeholder="- Your Unified Workspace: Stop the app-switching chaos." className="h-32" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="trustSignals" render={({ field }) => (
                            <FormItem><FormLabel>Trust Signals</FormLabel><FormControl><Textarea placeholder="e.g., Trusted by companies like NexaTech, Innovate Inc." className="h-24" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                    </div>
                </ScrollArea>
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? 'Calculating...' : 'Calculate Score'}
                <Wand2 className="ml-2 h-4 w-4" />
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
      
      <div className="lg:col-span-2">
        <Card>
            <CardHeader>
                <CardTitle>Persuasiveness Results</CardTitle>
                <CardDescription>
                    Here's how your landing page content scores based on best practices.
                </CardDescription>
            </CardHeader>
            <CardContent>
            {isLoading && (
              <div className="space-y-8">
                <div className="space-y-4">
                    <Skeleton className="h-6 w-1/4" />
                    <Skeleton className="h-2 w-full" />
                </div>
                <div className="space-y-4">
                    <Skeleton className="h-6 w-1/3" />
                    <Skeleton className="h-2 w-full" />
                </div>
                <div className="space-y-4">
                    <Skeleton className="h-6 w-1/2" />
                    <Skeleton className="h-2 w-full" />
                </div>
                <Skeleton className="h-24 w-full" />
              </div>
            )}
            {result && (
                <div className="space-y-8">
                    <div className="p-6 rounded-lg bg-secondary border space-y-4">
                        <ScoreBar title="Overall Score" score={result.overallScore} />
                        <ScoreBar title="Clarity Score" score={result.clarityScore} />
                        <ScoreBar title="CTA Effectiveness Score" score={result.ctaEffectivenessScore} />
                    </div>

                    <Alert>
                        <Info className="h-4 w-4" />
                        <AlertTitle>Actionable Insights</AlertTitle>
                        <AlertDescription className="whitespace-pre-wrap leading-relaxed">
                            {result.insights}
                        </AlertDescription>
                    </Alert>
                </div>
            )}
            {!isLoading && !result && (
                <div className="text-center text-muted-foreground p-12 border-2 border-dashed rounded-lg">
                    <p>Your persuasiveness score and insights will appear here.</p>
                </div>
            )}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
