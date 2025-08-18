import { useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Invention } from "../data/australian-inventions";

interface TimelineItemProps {
  invention: Invention;
  index: number;
}

export function TimelineItem({ invention, index }: TimelineItemProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const categoryColors: Record<string, string> = {
    Agriculture: "bg-green-500",
    Technology: "bg-blue-500",
    Medical: "bg-red-500",
    Transportation: "bg-purple-500",
    Military: "bg-gray-500",
    Politics: "bg-yellow-500",
    "Food & Beverage": "bg-orange-500",
    Environmental: "bg-teal-500",
  };

  const isEven = index % 2 === 0;

  return (
    <div
      className={`flex items-center ${
        isEven ? "flex-row" : "flex-row-reverse"
      } mb-8 group`}
    >
      {/* Content Card */}
      <div
        className={`w-5/12 ${isEven ? "pr-8 text-right" : "pl-8 text-left"}`}
      >
        <Card
          className={`transition-all duration-300 cursor-pointer transform hover:scale-105 hover:shadow-lg ${
            isHovered ? "shadow-xl" : ""
          }`}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={() => setShowDetails(!showDetails)}
        >
          <CardContent className="p-6">
            <div
              className={`flex items-center gap-3 mb-3 ${
                isEven ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`w-3 h-3 rounded-full ${
                  categoryColors[invention.category] || "bg-gray-400"
                }`}
                title={invention.category}
              />
              <span className="text-sm font-medium text-muted-foreground">
                {invention.category}
              </span>
            </div>

            <h3 className="text-xl font-bold mb-2 text-foreground">
              {invention.title}
            </h3>

            <p className="text-sm text-muted-foreground mb-2">
              by {invention.inventor}
            </p>

            <p className="text-sm leading-relaxed mb-3">
              {invention.description}
            </p>

            {showDetails && (
              <div className="mt-4 p-4 bg-muted/50 rounded-lg animate-in slide-in-from-top-2 duration-200">
                <h4 className="font-semibold mb-2 text-sm">Impact:</h4>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {invention.impact}
                </p>
              </div>
            )}

            <button
              className="text-xs text-primary hover:underline mt-2"
              onClick={(e) => {
                e.stopPropagation();
                setShowDetails(!showDetails);
              }}
            >
              {showDetails ? "Show less" : "Learn more"}
            </button>
          </CardContent>
        </Card>
      </div>

      {/* Timeline Center */}
      <div className="w-2/12 flex flex-col items-center">
        {/* Year Badge */}
        <div
          className={`bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-bold shadow-lg transition-all duration-300 ${
            isHovered ? "scale-110" : ""
          }`}
        >
          {invention.year}
        </div>

        {/* Vertical Line */}
        <div className="w-0.5 h-16 bg-border mt-4" />
      </div>

      {/* Empty Space */}
      <div className="w-5/12" />
    </div>
  );
}
