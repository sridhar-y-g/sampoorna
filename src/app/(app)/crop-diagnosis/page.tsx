'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { PageHeader } from '@/components/page-header';
import { diagnoseCropHealth } from '@/lib/actions';
import { Loader2, Upload } from 'lucide-react';
import type { DiagnoseCropHealthOutput } from '@/ai/flows/crop-health-diagnosis';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { HeartPulse } from 'lucide-react';

const PageHeaderIcon = () => (
    <div className="bg-accent rounded-full p-3 mr-4">
        <HeartPulse className="h-6 w-6 text-primary" />
    </div>
);

export default function CropDiagnosisPage() {
  const [diagnosis, setDiagnosis] = useState<DiagnoseCropHealthOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [photoDataUri, setPhotoDataUri] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const placeholderImage = PlaceHolderImages.find(img => img.id === 'crop-diagnosis-placeholder');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 4 * 1024 * 1024) { // 4MB limit
        setError('File size must be less than 4MB.');
        return;
      }
      const reader = new FileReader();
      reader.onload = (e) => {
        setPhotoDataUri(e.target?.result as string);
        setError(null);
        setDiagnosis(null);
      };
      reader.onerror = () => {
        setError('Failed to read file.');
      };
      reader.readAsDataURL(file);
    }
  };

  async function handleSubmit() {
    if (!photoDataUri) {
      setError('Please upload a photo first.');
      return;
    }
    setIsLoading(true);
    setDiagnosis(null);
    setError(null);
    try {
      const result = await diagnoseCropHealth({ photoDataUri });
      setDiagnosis(result);
    } catch (err) {
      console.error('Error diagnosing crop health:', err);
      setError('Failed to get diagnosis. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <PageHeader
        title="AI Crop Health Diagnosis"
        description="Upload a photo of an ailing plant for an AI diagnosis."
      >
        <PageHeaderIcon />
      </PageHeader>
      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Upload Plant Photo</CardTitle>
            <CardDescription>
              For the best results, use a clear photo of the affected area.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="relative aspect-square w-full rounded-lg border-2 border-dashed border-border flex items-center justify-center">
                {photoDataUri ? (
                  <Image src={photoDataUri} alt="Uploaded plant" fill className="object-contain rounded-lg" />
                ) : (
                  placeholderImage && <Image src={placeholderImage.imageUrl} alt="Placeholder" fill className="object-cover rounded-lg opacity-30" data-ai-hint={placeholderImage.imageHint} />
                )}
                <div className="absolute flex flex-col items-center justify-center text-center p-4">
                     <Upload className="w-10 h-10 text-muted-foreground mb-2" />
                     <p className="text-muted-foreground">
                        <label htmlFor="file-upload" className="font-semibold text-primary cursor-pointer hover:underline">
                        Click to upload
                        </label>
                        {' '}or drag and drop
                    </p>
                    <p className="text-xs text-muted-foreground">PNG, JPG, or WEBP (max 4MB)</p>
                </div>
                <Input id="file-upload" type="file" className="absolute w-full h-full opacity-0 cursor-pointer" accept="image/png, image/jpeg, image/webp" onChange={handleFileChange} />
              </div>
              {error && <p className="text-sm text-destructive">{error}</p>}
            </div>
            <Button onClick={handleSubmit} disabled={isLoading || !photoDataUri}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Diagnosing...
                </>
              ) : (
                'Get Diagnosis'
              )}
            </Button>
          </CardContent>
        </Card>
        
        <div className="space-y-6">
            {isLoading && (
                <Card>
                <CardContent className="pt-6">
                    <div className="flex flex-col items-center justify-center space-y-4">
                        <Loader2 className="h-12 w-12 animate-spin text-primary" />
                        <p className="text-muted-foreground">AI is analyzing your plant photo...</p>
                    </div>
                </CardContent>
                </Card>
            )}
            {diagnosis && (
                <Card className="bg-accent/50 border-accent">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl text-primary">Diagnosis Result</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <h3 className="font-semibold">Diagnosis</h3>
                        <p className="whitespace-pre-wrap">{diagnosis.diagnosis}</p>
                    </div>
                    <div>
                        <h3 className="font-semibold">Treatment Recommendations</h3>
                        <p className="whitespace-pre-wrap">{diagnosis.treatmentRecommendations}</p>
                    </div>
                </CardContent>
                </Card>
            )}
        </div>
      </div>
    </>
  );
}
