import { Card, CardContent, CardHeader } from "@/components/ui/card";

export function PageSkeleton({ lines = 6 }: { lines?: number }) {
  return (
    <Card className="rounded-3xl border-white/10 glass">
      <CardHeader>
        <div className="h-5 w-40 rounded-xl bg-white/10 shimmer" />
        <div className="mt-2 h-4 w-64 rounded-xl bg-white/10 shimmer" />
      </CardHeader>
      <CardContent className="space-y-3">
        {Array.from({ length: lines }).map((_, i) => (
          <div key={i} className="h-10 w-full rounded-2xl bg-white/10 shimmer" />
        ))}
      </CardContent>
    </Card>
  );
}