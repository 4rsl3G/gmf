import { Card, CardContent } from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <Card className="rounded-3xl border-white/10 glass">
        <CardContent className="p-6">
          <div className="text-xl font-semibold">PansaGroup Dashboard</div>
          <div className="mt-2 text-sm text-white/65">
            Enterprise mode: mobile nav, skeleton, overlay, deposit invoice flow, WS realtime.
          </div>
        </CardContent>
      </Card>
    </div>
  );
}