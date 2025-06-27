
import { generatePersonalizedRecommendations } from '@/ai/flows/personalized-product-recommendations';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default async function PersonalizedRecommendations() {
  try {
    const recommendationsOutput = await generatePersonalizedRecommendations({
      browsingHistory: 'The user has shown interest in Rakhi kits and unique gifts for family members. They appreciate handmade and personalized items.',
      currentSeason: 'Rakhi',
      numberOfRecommendations: 3,
    });
    
    const { recommendations } = recommendationsOutput;

    if (!recommendations || recommendations.length === 0) {
      return null;
    }

    return (
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {recommendations.map((rec, index) => (
          <Card key={index} className="flex flex-col overflow-hidden rounded-xl border-border shadow-md transition-transform duration-300 hover:scale-105 hover:shadow-xl">
            <CardHeader className="p-0">
               <Image
                  src={rec.imageUrl || 'https://placehold.co/400x400.png'}
                  alt={rec.productName}
                  width={400}
                  height={400}
                  className="h-64 w-full object-cover"
                  data-ai-hint="festive gift"
               />
            </CardHeader>
            <CardContent className="flex-grow p-4">
              <CardTitle className="text-lg font-semibold leading-tight">
                {rec.productName}
              </CardTitle>
              <p className="mt-2 text-sm text-muted-foreground">{rec.shortDescription}</p>
              <p className="mt-2 text-2xl font-bold text-primary">₹{rec.price}</p>
            </CardContent>
            <CardFooter className="p-4 pt-0">
              <Button asChild variant="outline" className="w-full">
                <Link href="/shop">
                  Explore More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    );
  } catch (error) {
    console.error("Failed to generate personalized recommendations:", error);
    // Optionally render a fallback or nothing
    return null;
  }
}
