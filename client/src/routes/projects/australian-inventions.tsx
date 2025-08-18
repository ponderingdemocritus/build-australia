import { createFileRoute } from "@tanstack/react-router";
import { InteractiveTimeline } from "../../components/InteractiveTimeline";

export const Route = createFileRoute("/projects/australian-inventions")({
  component: AustralianInventions,
});

function AustralianInventions() {
  return (
    <div className="container mx-auto px-4 py-12">
      <InteractiveTimeline />
    </div>
  );
}
