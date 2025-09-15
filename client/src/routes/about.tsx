import { createFileRoute } from "@tanstack/react-router";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Button } from "../components/ui/button";

export const Route = createFileRoute("/about")({
  component: About,
});

function About() {
  const faqs = [
    {
      question: "What is Build Australia?",
      answer: "Build Australia is a (not-for-profit) movement and a mindset. Our mission is to inspire Australians to adopt a new narrative of ambition, creativity and productivity. We aim to empower our nation's builders with belief, while pushing for an Australia where innovation and entrepreneurship can flourish."
    },
    {
      question: "Is Build Australia a thinktank or politically-affiliated?",
      answer: "No. We are explicitly non-partisan, and do not have affiliations with any political party. We welcome all members and supporters who share our belief that Australia is the best country in the world, and can be even better. We believe Australia has underperformed as a nation in recent memory, and a shift in mindset is needed."
    },
    {
      question: "What does Build Australia do?",
      answer: "Build Australia is at the beginning of its journey. We will be hosting events, speaking to builders, launching our own projects and initiatives, and sharing our stories. If you'd like to follow along and learn about activities as they come up, you can sign up to our newsletter, or get involved."
    },
    {
      question: "Who is behind the project?",
      answer: "Build Australia is a collective of passionate volunteers and supporters, with a small team guiding its direction. The group was initially brought together by Australian entrepreneur and creator Charlie Gearside."
    },
    {
      question: "How are you funded?",
      answer: "Build Australia is funded by donations and our merchandise. If you would like to support us, please donate here or head to our store."
    },
    {
      question: "What is your ultimate goal?",
      answer: "Our goal is to affect change and inspire all Australians to build. That will take many forms, from inspiring young Australians to start companies, restoring national pride and advocating for actions that lead to structural change."
    },
    {
      question: "How do I join the movement?",
      answer: "Anyone who wants to be a part of Build Australia is welcome! We'll be hosting a wide range of activities, many of which will present opportunities for people of all skills and backgrounds to get directly involved. Please complete our form to stay up to date on all relevant opportunities to get involved."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="max-w-5xl mx-auto">
        {/* Compact Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div className="mb-4 md:mb-0">
            <h1 className="text-2xl font-bold tracking-tight mb-2">
              Frequently Asked Questions
            </h1>
            <p className="text-sm text-muted-foreground">
              Learn about Build Australia's mission and vision
            </p>
          </div>
          <Button asChild size="sm">
            <a 
              href="/manifesto" 
              className="inline-flex items-center gap-2"
            >
              📄 Read Manifesto
            </a>
          </Button>
        </div>

        {/* Two-column layout for more content above fold */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {faqs.map((faq, index) => (
            <Card key={index} className="h-fit">
              <CardContent className="p-4">
                <h3 className="font-semibold text-base mb-2">
                  {faq.question}
                </h3>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  {faq.answer}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

    </div>
  );
}