
'use client';

import Link from 'next/link';
import {
  ArrowUpRight,
  Home,
  Sun,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { NAV_LINKS } from '@/lib/constants';
import { useState, useEffect } from 'react';
import { format } from 'date-fns';

const featureLinks = NAV_LINKS.filter(link => link.href !== '/dashboard');

const WelcomeHeader = () => (
    <div className="flex items-start gap-4 mb-8">
        <div className="bg-accent rounded-full p-3">
            <Home className="h-6 w-6 text-primary" />
        </div>
        <div>
            <h1 className="font-headline text-3xl md:text-4xl font-bold tracking-tight text-primary">
                Welcome, Farmer!
            </h1>
            <p className="mt-1 text-lg text-muted-foreground">Your agricultural dashboard for success.</p>
        </div>
    </div>
);

const WeatherWidget = () => {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Card className="mb-8 bg-accent/50 border-accent">
        <CardContent className="pt-6 flex items-center gap-6">
            <div className="text-center">
                <div className="font-bold text-lg">{now ? format(now, 'eeee, MMMM d, yyyy') : 'Loading...'}</div>
                <div className="text-5xl font-bold text-primary">{now ? format(now, 'hh:mm:ss a') : '...'}</div>
            </div>
            <div className="flex-1 flex items-center gap-4">
                <Sun className="h-12 w-12 text-yellow-500" />
                <div>
                    <p className="font-semibold">Highs in the low 80s Fahrenheit (around 27-28 degrees Celsius), lows in the mid-70s Fahrenheit (around 24-25 degrees Celsius)</p>
                    <p className="text-muted-foreground text-sm">A slight chance of showers, mainly in the afternoons. Total weekly rainfall is expected to be less than half an inch.</p>
                </div>
            </div>
        </CardContent>
    </Card>
  );
};


export default function Dashboard() {
  const cards = [
    { href: "/crop-loans", title: "Crop Loans", description: "Explore loan options for your crops.", icon: featureLinks.find(l => l.href === '/crop-loans')?.icon },
    { href: "/market-price", title: "Market Prices", description: "Get price forecasts for your produce.", icon: featureLinks.find(l => l.href === '/market-price')?.icon },
    { href: "/weather-advisory", title: "Weather Advisory", description: "Stay updated on weather conditions.", icon: featureLinks.find(l => l.href === '/weather-advisory')?.icon },
    { href: "/schemes", title: "Government Schemes", description: "Discover beneficial government programs.", icon: featureLinks.find(l => l.href === '/schemes')?.icon },
    { href: "/crop-diagnosis", title: "Crop Health Diagnosis", description: "Diagnose plant issues with AI.", icon: featureLinks.find(l => l.href === '/crop-diagnosis')?.icon },
    { href: "/farming-tips", title: "AI Farming Tips", description: "AI advice for your farm stage.", icon: featureLinks.find(l => l.href === '/farming-tips')?.icon },
    { href: "/subsidy-finder", title: "Subsidy Finder", description: "AI search for govt. subsidies.", icon: featureLinks.find(l => l.href === '/subsidy-finder')?.icon },
    { href: "/fertilizers", title: "AI Fertilizer Advisor & Info", description: "AI fertilizer advice & general info.", icon: featureLinks.find(l => l.href === '/fertilizers')?.icon },
  ]

  return (
    <>
      <WelcomeHeader />
      <WeatherWidget />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Card key={card.href} className="hover:shadow-lg transition-shadow duration-300 flex flex-col">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                    <CardTitle className="text-xl font-headline font-medium text-primary">
                        {card.title}
                    </CardTitle>
                    {Icon && <Icon className="h-6 w-6 text-muted-foreground" />}
                </div>
                <CardDescription className="text-sm text-muted-foreground">
                    {card.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="mt-auto">
                <Button asChild variant="outline" className="w-full group">
                  <Link href={card.href}>
                    View Details
                    <ArrowUpRight className="ml-2 h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </>
  );
}
