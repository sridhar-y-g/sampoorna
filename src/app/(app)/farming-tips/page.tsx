
'use client';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Wheat } from 'lucide-react';

export default function FarmingTipsPage() {
  return (
    <>
      <PageHeader
        title="AI Farming Tips"
        description="AI advice for your farm stage."
      >
        <div className="bg-accent rounded-full p-3 mr-4">
            <Wheat className="h-6 w-6 text-primary" />
        </div>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Feature Coming Soon</CardTitle>
          <CardDescription>
            We are working hard to bring you this feature. Please check back later.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>This page is under construction.</p>
        </CardContent>
      </Card>
    </>
  );
}
