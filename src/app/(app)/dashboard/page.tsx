import Link from 'next/link';
import {
  ArrowUpRight,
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
import { PageHeader } from '@/components/page-header';

export default function Dashboard() {
  const featureLinks = NAV_LINKS.filter(link => link.href !== '/dashboard');

  return (
    <>
      <PageHeader
        title="Welcome, Farmer Kumar!"
        description="Your personal hub for smart farming."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {featureLinks.map((link) => (
          <Card key={link.href} className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xl font-headline font-medium text-primary">
                {link.label}
              </CardTitle>
              <link.icon className="h-6 w-6 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-sm text-muted-foreground mb-4">
                Access the {link.label.toLowerCase()} tool.
              </div>
              <Button asChild size="sm" className="w-full sm:w-auto">
                <Link href={link.href}>
                  Go to {link.label}
                  <ArrowUpRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
