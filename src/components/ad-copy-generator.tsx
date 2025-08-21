'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateAdCopy, AdCopyOutput } from '@/ai/flows/ad-copy-generator';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Wand2 } from 'lucide-react';
import { Skeleton } from './ui/skeleton';
import { ScrollArea } from './ui/scroll-area';

const formSchema = z.object({
  productName: z.string().min(2, 'Product name is required.'),
  productDescription: z.string().min(20, 'Please provide a more detailed description.'),
  targetAudience: z.string().min(10, 'Target audience description is too short.'),
  keyFeatures: z.string().min(10, 'Please list at least one key feature.'),
  brandTone: z.string({ required_error: 'Please select a brand tone.' }),
  primaryCTA: z.string().min(2, 'Primary CTA is required.'),
  uvp: z.string().min(10, 'Unique Value Proposition is too short.'),
});

export default function AdCopyGenerator() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AdCopyOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      productName: '',
      productDescription: '',
      targetAudience: '',
      keyFeatures: '',
      primaryCTA: '',
      uvp: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const input = {
        ...values,
        keyFeatures: values.keyFeatures.split('\n').filter(s => s.trim() !== ''),
      };
      const response = await generateAdCopy(input);
      setResult(response);
    } catch (error) {
      console.error(error);
      toast({
        title: 'Error',
        description: 'Failed to generate ad copy. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  }

  const brandTones = [
    'Professional & Authoritative',
    'Friendly & Approachable',
    'Tech-savvy & Innovative',
    'Fun & Witty',
    'Luxurious & Exclusive',
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
      <Card className="lg:col-span-1 sticky top-8">
        <CardHeader>
          <CardTitle>Ad Copy Details</CardTitle>
          <CardDescription>
            Fill in your product details to generate diverse ad copy variations.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent>
                <ScrollArea className="h-[calc(100vh-22rem)] pr-4">
                    <div className="space-y-4">
                        <FormField control={form.control} name="productName" render={({ field }) => (
                            <FormItem><FormLabel>Product Name</FormLabel><FormControl><Input placeholder="e.g., ConnectSphere" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="productDescription" render={({ field }) => (
                            <FormItem><FormLabel>Product Description</FormLabel><FormControl><Textarea placeholder="A detailed description of the product..." className="h-32" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="targetAudience" render={({ field }) => (
                            <FormItem><FormLabel>Target Audience</FormLabel><FormControl><Input placeholder="e.g., Tech startups and SMEs" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="keyFeatures" render={({ field }) => (
                            <FormItem><FormLabel>Key Features (one per line)</FormLabel><FormControl><Textarea placeholder="- Unified Dashboard&#10;- AI-powered 'Pulse' Surveys" className="h-24" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="uvp" render={({ field }) => (
                            <FormItem><FormLabel>Unique Value Proposition</FormLabel><FormControl><Input placeholder="What makes you different?" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="brandTone" render={({ field }) => (
                            <FormItem><FormLabel>Brand Tone</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select a brand tone" /></SelectTrigger></FormControl><SelectContent>{brandTones.map(tone => (<SelectItem key={tone} value={tone}>{tone}</SelectItem>))}</SelectContent></Select><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="primaryCTA" render={({ field }) => (
                            <FormItem><FormLabel>Primary Call-to-Action</FormLabel><FormControl><Input placeholder="e.g., Start Free Trial" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                    </div>
                </ScrollArea>
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? 'Generating...' : 'Generate Ad Copy'}
                <Wand2 className="ml-2 h-4 w-4" />
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
      
      <div className="lg:col-span-2">
        <Card>
            <CardHeader>
                <CardTitle>Generated Ad Copy</CardTitle>
                <CardDescription>
                    Here are the AI-generated ad copy variations for your campaigns.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <ScrollArea className="h-[calc(100vh-14rem)]">
                    {isLoading && (
                        <div className="space-y-6">
                            {[...Array(3)].map((_, i) => (<div key={i} className="space-y-2"><Skeleton className="h-16 w-full" /></div>))}
                        </div>
                    )}
                    {result && result.adCopyVariations && (
                        <ul className="space-y-4">
                            {result.adCopyVariations.map((copy, index) => (
                                <li key={index} className="p-4 bg-secondary rounded-lg border transition-all hover:shadow-md">
                                    <p className="text-secondary-foreground">{copy}</p>
                                </li>
                            ))}
                        </ul>
                    )}
                    {!isLoading && !result && (
                        <div className="text-center text-muted-foreground p-12 border-2 border-dashed rounded-lg">
                            <p>Your generated ad copy will appear here.</p>
                        </div>
                    )}
                </ScrollArea>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
