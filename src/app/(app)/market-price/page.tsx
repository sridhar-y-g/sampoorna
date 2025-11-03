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
import { getMarketPriceForecast } from '@/lib/actions';
import { CROPS, LOCATIONS } from '@/lib/constants';
import { Loader2 } from 'lucide-react';
import type { MarketPriceForecastOutput } from '@/ai/flows/market-price-forecasting';

const formSchema = z.object({
  crop: z.string().min(1, 'Please select a crop.'),
  location: z.string().min(1, 'Please select a location.'),
  currentDate: z.string(),
});

type FormData = z.infer<typeof formSchema>;

export default function MarketPricePage() {
  const [forecast, setForecast] = useState<MarketPriceForecastOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      crop: '',
      location: '',
      currentDate: new Date().toLocaleDateString('en-CA'),
    },
  });

  async function onSubmit(values: FormData) {
    setIsLoading(true);
    setForecast(null);
    try {
      const result = await getMarketPriceForecast(values);
      setForecast(result);
    } catch (error) {
      console.error('Error getting market price forecast:', error);
      // You can add a toast notification here to inform the user
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <PageHeader
        title="AI Market Price Forecasting"
        description="Get future price predictions for your crops."
      />
      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Forecast Your Crop Price</CardTitle>
            <CardDescription>
              Fill in the details below to get an AI-powered price prediction.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="crop"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Crop</FormLabel>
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
                      <FormLabel>Location</FormLabel>
                       <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a location" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {LOCATIONS.map((location) => (
                            <SelectItem key={location} value={location}>
                              {location}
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
                      Forecasting...
                    </>
                  ) : (
                    'Get Forecast'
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
                    <p className="text-muted-foreground">Generating your forecast...</p>
                </div>
              </CardContent>
            </Card>
          )}
          {forecast && (
            <Card className="bg-accent/50 border-accent">
              <CardHeader>
                <CardTitle className="font-headline text-2xl text-primary">Forecast Result</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold">Prediction</h3>
                  <p>{forecast.forecast}</p>
                </div>
                <div>
                  <h3 className="font-semibold">Confidence</h3>
                  <p>{forecast.confidence}</p>
                </div>
                <div>
                  <h3 className="font-semibold">Influencing Factors</h3>
                  <p>{forecast.factors}</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}
