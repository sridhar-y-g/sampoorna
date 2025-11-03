
'use client';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldCheck } from 'lucide-react';

export default function CropInsurancePage() {
  return (
    <>
      <PageHeader
        title="Crop Insurance"
        description="Protect your crops from unforeseen events."
      >
        <div className="bg-accent rounded-full p-3 mr-4">
            <ShieldCheck className="h-6 w-6 text-primary" />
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
