import { Suspense } from 'react';
import OrderSuccessClient from './OrderSuccessClient';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

function OrderSuccessLoading() {
  return (
    <div className="container mx-auto max-w-2xl px-4 py-16 sm:py-24">
      <Card className="text-center shadow-xl p-6">
        <CardHeader className="items-center">
            <Skeleton className="h-16 w-16 rounded-full" />
            <Skeleton className="h-8 w-48 mt-4" />
            <Skeleton className="h-5 w-64 mt-2" />
        </CardHeader>
        <CardContent className="space-y-6 mt-6">
            <Skeleton className="h-32 w-full" />
             <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Skeleton className="h-11 w-full sm:w-40" />
                <Skeleton className="h-11 w-full sm:w-40" />
            </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default function OrderSuccessPage() {
    return (
        <Suspense fallback={<OrderSuccessLoading />}>
            <OrderSuccessClient />
        </Suspense>
    );
}
