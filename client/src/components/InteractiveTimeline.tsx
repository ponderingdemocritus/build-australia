import { useState, useMemo } from "react";
import {
  australianInventions,
  categories,
  Invention,
} from "../data/australian-inventions";
import { TimelineItem } from "./TimelineItem";
import { CategoryFilter } from "./CategoryFilter";
import { InventionDensityChart } from "./InventionDensityChart";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

export function InteractiveTimeline() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredInventions = useMemo(() => {
    if (selectedCategory === "All") {
      return australianInventions;
    }
    return australianInventions.filter(
      (invention) => invention.category === selectedCategory
    );
  }, [selectedCategory]);

  const sortedInventions = useMemo(() => {
    return [...filteredInventions].sort((a, b) => a.year - b.year);
  }, [filteredInventions]);

  const inventionCounts = useMemo(() => {
    const counts: Record<string, number> = { All: australianInventions.length };

    categories.slice(1).forEach((category) => {
      counts[category] = australianInventions.filter(
        (inv) => inv.category === category
      ).length;
    });

    return counts;
  }, []);

  const stats = useMemo(() => {
    const filtered = filteredInventions;
    const years = filtered.map((inv) => inv.year);
    const earliestYear = Math.min(...years);
    const latestYear = Math.max(...years);
    const timespan = latestYear - earliestYear;

    return {
      total: filtered.length,
      timespan: timespan,
      earliestYear,
      latestYear,
      averagePerDecade: (filtered.length / (timespan / 10)).toFixed(1),
    };
  }, [filteredInventions]);

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4">
          Australian Inventions Timeline
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Explore the remarkable innovations that shaped Australia and the
          world. From agricultural breakthroughs to cutting-edge technology,
          discover how Australian ingenuity has contributed to global progress.
        </p>
      </div>

      {/* Density Analysis */}
      <InventionDensityChart inventions={australianInventions} />

      {/* Stats Card */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Timeline Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">
                {stats.total}
              </div>
              <div className="text-sm text-muted-foreground">Inventions</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">
                {stats.timespan}
              </div>
              <div className="text-sm text-muted-foreground">Years Covered</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">
                {stats.earliestYear}
              </div>
              <div className="text-sm text-muted-foreground">
                First Invention
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">
                {stats.averagePerDecade}
              </div>
              <div className="text-sm text-muted-foreground">Per Decade</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Category Filter */}
      <CategoryFilter
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        inventionCounts={inventionCounts}
      />

      {/* Timeline */}
      <div className="relative">
        {/* Central Timeline Line */}
        <div className="absolute left-1/2 transform -translate-x-0.5 top-0 bottom-0 w-0.5 bg-border" />

        {/* Timeline Items */}
        <div className="space-y-0">
          {sortedInventions.map((invention, index) => (
            <TimelineItem
              key={invention.id}
              invention={invention}
              index={index}
            />
          ))}
        </div>

        {/* Timeline End */}
        <div className="flex justify-center mt-8">
          <div className="bg-primary text-primary-foreground px-6 py-3 rounded-full text-sm font-bold shadow-lg">
            Present Day
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center mt-12 p-6 bg-muted/50 rounded-lg">
        <p className="text-sm text-muted-foreground">
          This timeline showcases major Australian inventions that have had
          significant global impact. Data compiled from multiple sources
          including Wikipedia and Australian Geographic.
        </p>
      </div>
    </div>
  );
}
