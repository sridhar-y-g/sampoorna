import Image from 'next/image';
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

const schemesData: Scheme[] = [
  {
    id: 'pm-kisan',
    title: 'PM-KISAN Scheme',
    description:
      'An income support scheme for all landholding farmer families.',
    eligibility: 'All farmer families with cultivable land.',
    benefits: ['₹6,000 per year in three equal installments.'],
    image: PlaceHolderImages.find(img => img.id === 'scheme-1')?.imageUrl || '',
  },
  {
    id: 'pmksy',
    title: 'Pradhan Mantri Krishi Sinchayee Yojana (PMKSY)',
    description:
      'Aims to enhance water use efficiency with "Per Drop More Crop".',
    eligibility: 'All farmers.',
    benefits: ['Subsidies on micro-irrigation systems like drips and sprinklers.'],
    image: PlaceHolderImages.find(img => img.id === 'scheme-2')?.imageUrl || '',
  },
  {
    id: 'shc',
    title: 'Soil Health Card (SHC) Scheme',
    description:
      'Provides farmers with information on the nutrient status of their soil.',
    eligibility: 'All farmers.',
    benefits: ['Soil health card and crop-wise fertilizer recommendations.'],
    image: PlaceHolderImages.find(img => img.id === 'scheme-3')?.imageUrl || '',
  },
  {
    id: 'pmfby',
    title: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
    description: 'Provides insurance coverage and financial support to farmers in the event of crop failure.',
    eligibility: 'All farmers including sharecroppers and tenant farmers growing notified crops in notified areas.',
    benefits: ['Financial support against crop loss due to natural calamities, pests or diseases.'],
    image: PlaceHolderImages.find(img => img.id === 'scheme-4')?.imageUrl || '',
  }
];

export default function SchemesPage() {
  return (
    <>
      <PageHeader
        title="Government Scheme Hub"
        description="Discover and learn about relevant central and state government schemes."
      />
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
            <CardFooter>
              <Button className="w-full">Apply Now</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </>
  );
}
