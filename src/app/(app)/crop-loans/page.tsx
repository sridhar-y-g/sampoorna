'use client';
import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Banknote, ExternalLink } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useTranslation } from '@/hooks/use-translation';

export default function CropLoansPage() {
  const { t, T } = useTranslation();

  const loanData = [
    {
      id: 'kcc',
      title: 'Kisan Credit Card (KCC)',
      provider: 'By National Bank for Agriculture and Rural Development (NABARD)',
      image: PlaceHolderImages.find(img => img.id === 'loan-kcc')?.imageUrl || '',
      imageHint: 'credit card payment',
      interestRate: '7% p.a. (subject to govt. subsidies)',
      maxAmount: 'Up to ₹3 lakhs',
      tenure: 'Up to 5 years',
      eligibility: [
        'All farmers - individuals/joint cultivators',
        'Tenant farmers, oral lessees & sharecroppers',
        'SHGs or Joint Liability Groups of farmers',
      ],
    },
    {
      id: 'gold-loan',
      title: 'Agri Gold Loan',
      provider: 'By State Bank of India (SBI)',
      image: PlaceHolderImages.find(img => img.id === 'loan-gold')?.imageUrl || '',
      imageHint: 'gold coins stack',
      interestRate: 'From 9.95% p.a.',
      maxAmount: 'Up to ₹50 lakhs',
      tenure: 'Up to 3 years',
      eligibility: [
          'Farmers owning gold ornaments',
          'Minimum 18 years of age'
      ],
    },
    {
      id: 'tractor-loan',
      title: 'Tractor Loan',
      provider: 'By HDFC Bank',
      image: PlaceHolderImages.find(img => img.id === 'loan-tractor')?.imageUrl || '',
      imageHint: 'woman on tractor',
      interestRate: 'Varies (check with bank)',
      maxAmount: 'Up to 90% of tractor cost',
      tenure: '1 to 7 years',
      eligibility: [
          'Minimum 2 acres of land ownership',
          'Regular income source'
      ],
    },
    {
      id: 'solar-pump-loan',
      title: 'Solar Pump Set Loan',
      provider: 'Multiple banks under government schemes',
      image: PlaceHolderImages.find(img => img.id === 'loan-solar-pump')?.imageUrl || '',
      imageHint: 'solar panels farm',
      interestRate: 'Varies (Subsidized)',
      maxAmount: 'Up to 90% of the cost',
      tenure: 'Up to 10 years',
      eligibility: [
          'Farmers with land records',
          'Small & marginal farmers prioritized',
      ],
    },
    {
      id: 'warehouse-receipt-loan',
      title: 'Warehouse Receipt Loan',
      provider: 'By various commercial banks',
      image: PlaceHolderImages.find(img => img.id === 'loan-warehouse')?.imageUrl || '',
      imageHint: 'warehouse grain sacks',
      interestRate: 'Varies',
      maxAmount: 'Up to 80% of produce market value',
      tenure: 'Up to 12 months',
      eligibility: [
          'Produce stored in registered warehouses',
      ],
    },
  ];

  return (
    <>
      <PageHeader
        title={t('cropLoans.pageTitle')}
        description={t('cropLoans.pageDescription')}
      >
        <div className="bg-accent rounded-full p-3 mr-4">
          <Banknote className="h-6 w-6 text-primary" />
        </div>
      </PageHeader>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {loanData.map((loan) => (
          <Card key={loan.id} className="flex flex-col">
            <CardHeader>
                <div className="relative aspect-video w-full mb-4">
                    <Image
                        src={loan.image}
                        alt={T(`cropLoans.loans.${loan.id}.title`)}
                        fill
                        className="rounded-md object-cover"
                        data-ai-hint={loan.imageHint}
                    />
                </div>
                <CardTitle className="font-headline text-2xl text-primary"><T>{`cropLoans.loans.${loan.id}.title`}</T></CardTitle>
                <CardDescription><T>{`cropLoans.loans.${loan.id}.provider`}</T></CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
                <div>
                    <h4 className="font-semibold text-sm"><T>cropLoans.interestRate</T></h4>
                    <Badge variant="secondary" className="bg-green-100 text-green-800"><T>{`cropLoans.loans.${loan.id}.interestRate`}</T></Badge>
                </div>
                <div>
                    <h4 className="font-semibold text-sm"><T>cropLoans.maxAmount</T></h4>
                    <p className="text-sm text-muted-foreground"><T>{`cropLoans.loans.${loan.id}.maxAmount`}</T></p>
                </div>
                <div>
                    <h4 className="font-semibold text-sm"><T>cropLoans.tenure</T></h4>
                    <p className="text-sm text-muted-foreground"><T>{`cropLoans.loans.${loan.id}.tenure`}</T></p>
                </div>
                <div>
                    <h4 className="font-semibold text-sm"><T>cropLoans.eligibility</T></h4>
                    <ul className="list-disc pl-5 text-sm text-muted-foreground">
                        {loan.eligibility.map((item, index) => <li key={item}><T>{`cropLoans.loans.${loan.id}.eligibility.${index}`}</T></li>)}
                    </ul>
                </div>
            </CardContent>
            <CardFooter className="bg-muted/50 p-4 mt-auto flex gap-2">
              <Button className="w-full bg-amber-300 hover:bg-amber-400 text-amber-900"><T>cropLoans.applyNow</T></Button>
              <Button variant="outline" className="w-full">
                <T>cropLoans.officialLink</T> <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </>
  );
}
