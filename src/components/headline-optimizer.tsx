'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateHeadlineVariations, HeadlineOptimizerOutput } from '@/ai/flows/headline-optimizer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from './ui/skeleton';
import { Wand2 } from 'lucide-react';

const formSchema = z.object({
  productDescription: z.string().min(20, {
    message: 'Product description must be at least 20 characters.',
  }),
});

export default function HeadlineOptimizer() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<HeadlineOptimizerOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      productDescription: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const response = await generateHeadlineVariations(values);
      setResult(response);
    } catch (error) {
      console.error(error);
      toast({
        title: 'Error',
        description: 'Failed to generate headlines. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
      <Card className="lg:col-span-1 sticky top-8">
        <CardHeader>
          <CardTitle>Generate Headlines</CardTitle>
          <CardDescription>
            Enter your product description and let AI craft compelling headlines for you.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent>
              <FormField
                control={form.control}
                name="productDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Product Description</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., A SaaS platform that helps hybrid teams communicate, manage projects, and stay productive."
                        className="resize-none h-48"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? 'Generating...' : 'Generate Headlines'}
                <Wand2 className="ml-2 h-4 w-4" />
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
      
      <div className="lg:col-span-2">
        <Card>
            <CardHeader>
                <CardTitle>Generated Variations</CardTitle>
                <CardDescription>
                    Here are the AI-generated headline variations.
                </CardDescription>
            </CardHeader>
            <CardContent>
            {isLoading && (
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            )}
            {result && result.headlineVariations && (
                <ul className="space-y-4">
                {result.headlineVariations.map((headline, index) => (
                  <li key={index} className="p-4 bg-secondary rounded-lg border transition-all hover:shadow-md hover:border-primary/50">
                    <p className="text-secondary-foreground font-medium">{headline}</p>
                  </li>
                ))}
              </ul>
            )}
            {!isLoading && !result && (
                <div className="text-center text-muted-foreground p-12 border-2 border-dashed rounded-lg">
                    <p>Your generated headlines will appear here.</p>
                </div>
            )}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
