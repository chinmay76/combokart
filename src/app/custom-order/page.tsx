import { BoxBuilder } from "./BoxBuilder";
import { AiGiftGenerator } from "./AiGiftGenerator";
import { Separator } from "@/components/ui/separator";
import { Sparkles } from "lucide-react";

export const metadata = {
  title: 'Build Your Own Combo',
  description: 'Create a personalized gift box by choosing your favorite items, or get AI-powered suggestions. A truly unique gift for any occasion.',
};

export default function CustomOrderPage() {
  return (
    <div className="container mx-auto max-w-7xl px-4 py-16 sm:py-24">
       <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight font-headline sm:text-5xl">
            Create Your Perfect Combo
          </h1>
          <p className="mt-4 text-xl text-muted-foreground">
            Get instant AI-powered ideas, or build your own box from scratch.
          </p>
        </div>
        <div className="mt-12">
            <AiGiftGenerator />
        </div>

        <div className="my-16 flex items-center">
            <Separator className="flex-grow" />
            <div className="mx-4 flex flex-col items-center gap-2 text-muted-foreground">
                <Sparkles />
                <span className="font-semibold">OR</span>
                 <span className="text-sm">Build it yourself</span>
            </div>
            <Separator className="flex-grow" />
        </div>

        <div>
            <BoxBuilder />
        </div>
    </div>
  );
}
