'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { recommendSnack, type RecommendSnackOutput } from '@/ai/flows/ai-snack-recommendation';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from '@/components/ui/form';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Wand2 } from 'lucide-react';

const formSchema = z.object({
  salty: z.boolean().default(false),
  sweet: z.boolean().default(false),
  crunchy: z.boolean().default(false),
  healthy: z.boolean().default(false),
});

type FormValues = z.infer<typeof formSchema>;

const AiSnackRecommender = () => {
  const [recommendation, setRecommendation] = useState<RecommendSnackOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      salty: false,
      sweet: false,
      crunchy: false,
      healthy: false,
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setRecommendation(null);
    try {
      const result = await recommendSnack(values);
      setRecommendation(result);
    } catch (error) {
      console.error('AI recommendation failed:', error);
      toast({
        variant: 'destructive',
        title: 'Oh no! Something went wrong.',
        description: 'We couldn\'t get a recommendation for you. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section id="recommender" className="w-full py-12 md:py-24 lg:py-32 bg-accent/20">
      <div className="container grid items-center justify-center gap-8 px-4 md:px-6 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-4">
          <div className="inline-block rounded-lg bg-primary px-3 py-1 text-sm text-primary-foreground">
            AI-Powered
          </div>
          <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl md:text-5xl">
            Can't Decide? Let Us Help!
          </h2>
          <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
            Our AI snack expert is here to find the perfect match for your cravings. Just tell us what you're in the mood for, and we'll suggest a delicious option.
          </p>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 pt-4">
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="salty"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4 bg-card">
                      <FormLabel className="text-base">Salty</FormLabel>
                      <FormControl>
                        <Switch checked={field.value} onCheckedChange={field.onChange} aria-label="Salty preference"/>
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="sweet"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4 bg-card">
                      <FormLabel className="text-base">Sweet</FormLabel>
                      <FormControl>
                        <Switch checked={field.value} onCheckedChange={field.onChange} aria-label="Sweet preference"/>
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="crunchy"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4 bg-card">
                      <FormLabel className="text-base">Crunchy</FormLabel>
                      <FormControl>
                        <Switch checked={field.value} onCheckedChange={field.onChange} aria-label="Crunchy preference"/>
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="healthy"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4 bg-card">
                      <FormLabel className="text-base">Healthy</FormLabel>
                      <FormControl>
                        <Switch checked={field.value} onCheckedChange={field.onChange} aria-label="Healthy preference"/>
                      </FormControl>
                    </FormItem>
                  )}
                />
              </div>

              <Button type="submit" disabled={isLoading} className="w-full" size="lg">
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Wand2 className="mr-2 h-4 w-4" />
                )}
                Find My Snack
              </Button>
            </form>
          </Form>
        </div>
        <div className="flex items-center justify-center min-h-[300px] rounded-lg bg-card p-8">
            {isLoading && (
              <Loader2 className="h-16 w-16 animate-spin text-primary" />
            )}
            {recommendation && !isLoading && (
                <div className="w-full transition-opacity duration-500 animate-in fade-in">
                    <Card className="bg-accent/50 border-primary/50 shadow-2xl">
                    <CardHeader>
                        <CardDescription>Our AI recommends...</CardDescription>
                        <CardTitle className="text-3xl font-headline text-primary">{recommendation.recommendation}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-lg">{recommendation.description}</p>
                    </CardContent>
                    </Card>
                </div>
            )}
            {!isLoading && !recommendation && (
                <div className="text-center text-muted-foreground">
                    <Wand2 className="mx-auto h-12 w-12"/>
                    <p className="mt-2">Your recommendation will appear here!</p>
                </div>
            )}
        </div>
      </div>
    </section>
  );
};

export default AiSnackRecommender;
