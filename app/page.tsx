import { Button } from "@/components/button";
import { DataCard } from "@/components/data-card";
import { FeatureCard } from "@/components/feature-card";
import { Tunnel } from "@/components/tunnel";

export default function Home() {
  return (
    <main className="flex min-h-full flex-col items-center justify-center gap-6 p-8">
      <FeatureCard
        title="PILKINGTON RESEARCH"
        description="Investigating the impact of AI on the future of work"
        variant="highlight"
      />
      <DataCard
        title="James Pilkington"
        fields={[
          { label: "Description", value: "CEO of Pilkington Research", highlight: true },
          { label: "Email", value: "james@pilkingtonresearch.com", highlight: false },
          { label: "Website", value: "https://pilkingtonresearch.com", highlight: true },
        ]}
      />
      <Tunnel
        ringCount={15}
        enableSpeedLines={true}
      />
      <Button>GridCN Button</Button>
    </main>
  );
}
