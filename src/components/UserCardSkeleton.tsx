import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export const UserCardSkeleton = () => {
  return (
    <Card className="border-border bg-card">
      <div className="h-2 bg-muted" />
      <CardContent className="pt-6 pb-4">
        <div className="space-y-3">
          <Skeleton className="h-7 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      </CardContent>
      <CardFooter className="pt-0 pb-6">
        <Skeleton className="h-10 w-full" />
      </CardFooter>
    </Card>
  );
};
