'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PageHeader } from '@/components/page-header';
import { getWeatherAdvisory } from '@/lib/actions';
import { CROPS, FARMING_STAGES } from '@/lib/constants';
import { Input } from '@/components/ui/input';
import { Loader2 } from 'lucide-react';
import type { WeatherAdvisoryOutput } from '@/ai/flows/weather-advisory';

const formSchema = z.object({
  cropType: z.string().min(1, 'Please select a crop.'),
  location: z.string().min(2, 'Location is required.'),
  farmingStage: z.string().min(1, 'Please select a farming stage.'),
});

type FormData = z.infer<typeof formSchema>;

export default function WeatherAdvisoryPage() {
  const [advisory, setAdvisory] = useState<WeatherAdvisoryOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      cropType: '',
      location: '',
      farmingStage: '',
    },
  });

  async function onSubmit(values: FormData) {
    setIsLoading(true);
    setAdvisory(null);
    try {
      const result = await getWeatherAdvisory(values);
      setAdvisory(result);
    } catch (error) {
      console.error('Error getting weather advisory:', error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <PageHeader
        title="AI Weather Advisory"
        description="Receive localized, crop-specific weather advisories."
      />
      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Get Your Advisory</CardTitle>
            <CardDescription>
              Provide details about your farm to receive a tailored weather advisory.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="cropType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Crop Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a crop" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {CROPS.map((crop) => (
                            <SelectItem key={crop} value={crop}>
                              {crop}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Location (e.g., village or district)</FormLabel>
                      <FormControl>
                        <Input placeholder="E.g., Srirangapatna" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="farmingStage"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Current Farming Stage</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a stage" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {FARMING_STAGES.map((stage) => (
                            <SelectItem key={stage} value={stage}>
                              {stage}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading}>
                   {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    'Get Advisory'
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <div className="space-y-6">
            {isLoading && (
                <Card>
                <CardContent className="pt-6">
                    <div className="flex flex-col items-center justify-center space-y-4">
                        <Loader2 className="h-12 w-12 animate-spin text-primary" />
                        <p className="text-muted-foreground">Checking the weather and preparing your advisory...</p>
                    </div>
                </CardContent>
                </Card>
            )}
            {advisory && (
                <Card className="bg-accent/50 border-accent">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl text-primary">Your Weather Advisory</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="whitespace-pre-wrap">{advisory.advisory}</p>
                </CardContent>
                </Card>
            )}
        </div>
      </div>
    </>
  );
}
