import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';
import type { Scheme } from '@/lib/definitions';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ExternalLink } from 'lucide-react';
import { ScrollText } from 'lucide-react';

const schemesData: Scheme[] = [
  {
    id: 'pm-kisan',
    title: 'PM-KISAN Scheme',
    description:
      'An income support scheme for all landholding farmer families.',
    eligibility: 'All farmer families with cultivable land.',
    benefits: ['₹6,000 per year in three equal installments.'],
    image: PlaceHolderImages.find(img => img.id === 'scheme-1')?.imageUrl || '',
    officialLink: 'https://pmkisan.gov.in/',
  },
  {
    id: 'pmksy',
    title: 'Pradhan Mantri Krishi Sinchayee Yojana (PMKSY)',
    description:
      'Aims to enhance water use efficiency with "Per Drop More Crop".',
    eligibility: 'All farmers.',
    benefits: ['Subsidies on micro-irrigation systems like drips and sprinklers.'],
    image: PlaceHolderImages.find(img => img.id === 'scheme-2')?.imageUrl || '',
    officialLink: 'https://pmksy.gov.in/',
  },
  {
    id: 'shc',
    title: 'Soil Health Card (SHC) Scheme',
    description:
      'Provides farmers with information on the nutrient status of their soil.',
    eligibility: 'All farmers.',
    benefits: ['Soil health card and crop-wise fertilizer recommendations.'],
    image: PlaceHolderImages.find(img => img.id === 'scheme-3')?.imageUrl || '',
    officialLink: 'https://soilhealth.dac.gov.in/',
  },
  {
    id: 'pmfby',
    title: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
    description: 'Provides insurance coverage and financial support to farmers in the event of crop failure.',
    eligibility: 'All farmers including sharecroppers and tenant farmers growing notified crops in notified areas.',
    benefits: ['Financial support against crop loss due to natural calamities, pests or diseases.'],
    image: PlaceHolderImages.find(img => img.id === 'scheme-4')?.imageUrl || '',
    officialLink: 'https://pmfby.gov.in/',
  },
  {
    id: 'nmsa',
    title: 'National Mission for Sustainable Agriculture (NMSA)',
    description: 'Aims to enhance agricultural productivity especially in rainfed areas focusing on integrated farming, water use efficiency, soil health management.',
    eligibility: 'All farmers, with a special focus on small and marginal farmers.',
    benefits: ['Financial assistance for various sustainable practices like organic farming, soil conservation, and water management.'],
    image: PlaceHolderImages.find(img => img.id === 'scheme-5')?.imageUrl || '',
    officialLink: 'https://nmsa.dac.gov.in/',
  },
  {
    id: 'pkvy',
    title: 'Paramparagat Krishi Vikas Yojana (PKVY)',
    description: 'Promotes organic farming through the adoption of organic village by cluster approach and PGS certification.',
    eligibility: 'Clusters of farmers who are willing to take up organic farming.',
    benefits: ['Financial assistance of ₹50,000 per hectare for 3 years for organic inputs, certification, and marketing.'],
    image: PlaceHolderImages.find(img => img.id === 'scheme-6')?.imageUrl || '',
    officialLink: 'https://pgsindia-ncof.gov.in/pkvy/index.aspx',
  },
  {
    id: 'kisan-samman',
    title: 'Kisan Samman Nidhi Yojana',
    description: 'A central sector scheme with 100% funding from Government of India to supplement the financial needs of the farmers.',
    eligibility: 'All small and marginal farmer families having a combined land holding/ownership of up to 2 hectares.',
    benefits: ['Income support of ₹6000 per year in three equal installments.'],
    image: PlaceHolderImages.find(img => img.id === 'scheme-7')?.imageUrl || '',
    officialLink: 'https://www.pmkisan.gov.in/',
  }
];

const PageHeaderIcon = () => (
    <div className="bg-accent rounded-full p-3 mr-4">
        <ScrollText className="h-6 w-6 text-primary" />
    </div>
);


export default function SchemesPage() {
  return (
    <>
      <PageHeader
        title="Government Scheme Hub"
        description="Discover and learn about relevant central and state government schemes."
      >
        <PageHeaderIcon />
      </PageHeader>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
        {schemesData.map((scheme) => (
          <Card key={scheme.id} className="flex flex-col">
            <CardHeader>
              <div className="relative aspect-video w-full mb-4">
                  <Image
                    src={scheme.image}
                    alt={scheme.title}
                    fill
                    className="rounded-md object-cover"
                    data-ai-hint="farming scheme"
                  />
              </div>
              <CardTitle className="font-headline text-2xl text-primary">{scheme.title}</CardTitle>
              <CardDescription>{scheme.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div>
                <h4 className="font-semibold mb-1">Key Benefit</h4>
                <p className="text-sm text-muted-foreground">{scheme.benefits[0]}</p>
              </div>
              <div className="mt-4">
                <h4 className="font-semibold mb-1">Eligibility</h4>
                <p className="text-sm text-muted-foreground">{scheme.eligibility}</p>
              </div>
            </CardContent>
            <CardFooter className="bg-muted/50 p-4 mt-auto flex gap-2">
                <Button className="w-full bg-amber-300 hover:bg-amber-400 text-amber-900">Apply Now</Button>
                <Button variant="outline" className="w-full" asChild>
                    <Link href={scheme.officialLink} target="_blank" rel="noopener noreferrer">
                        Official Link <ExternalLink className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </>
  );
}
