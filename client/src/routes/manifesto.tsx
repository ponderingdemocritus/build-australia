import { createFileRoute } from "@tanstack/react-router";
import { Separator } from "../components/ui/separator";

export const Route = createFileRoute("/manifesto")({
  component: Manifesto,
});

function Manifesto() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            A call to Build Australia
          </h1>
        </header>

        <div className="space-y-8 text-lg leading-relaxed">
          <div>
            <p className="mb-4">
              Build Australia is a movement to shake us out of stagnation and
              reignite Australian industry, excellence, and ambition. We exist
              to ensure our luck persists for generations to come.
            </p>

            <p className="mb-4">
              We believe Australia is the best country in the world, and with
              enough courage, we can be better still.
            </p>

            <p className="mb-4">
              We will tell a story of forward-looking optimism. A future that
              inspires Australians to build, dream bigger and unlock our full
              potential.
            </p>

            <p>
              The best way to raise living standards for all Australians is to
              create value at scale, unlocking builders today so future
              generations can thrive.
            </p>
          </div>

          <Separator className="my-12" />

          <div>
            <h2 className="text-3xl font-semibold mb-8 text-center">
              Principles for a new national ambition
            </h2>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-2">Bias to build.</h3>
                <p>
                  We wish to re-industrialise Australia and make things again.
                  This means that capital must flow into productive enterprises,
                  not passive assets.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">
                  Strategy over symbolism.
                </h3>
                <p>
                  Not everything must be built onshore, but where national
                  capacity matters, we build.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">
                  Structural change.
                </h3>
                <p>Australia needs audacious leaps, not timid tweaks.</p>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">Think in decades.</h3>
                <p>
                  Politicians think in terms; builders think in generations.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">Love of risk.</h3>
                <p>
                  We must valourise risk-takers and normalise failure as a
                  precondition of creativity, innovation, and invention.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">
                  Restoring the fair go.
                </h3>
                <p>
                  Egalitarianism and hard yakka are fading to nostalgia. We must
                  revive them as living principles of a culture that builds
                  together and shares its prosperity.
                </p>
              </div>
            </div>
          </div>

          <Separator className="my-12" />

          {/* Industrial Vision Section */}
          <div className="relative my-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <img
                  src="/steel-foundry-manufacturing.jpg"
                  alt="Modern Australian steel manufacturing - representing our industrial renaissance"
                  className="w-full h-64 object-cover rounded-xl shadow-lg"
                />
              </div>
              <div>
                <img
                  src="/advanced-robotics-manufacturing.jpg"
                  alt="Advanced robotics and precision manufacturing"
                  className="w-full h-64 object-cover rounded-xl shadow-lg"
                />
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-semibold mb-8">A cultural reset</h2>

            <p className="mb-6">
              Australia is firmly in the grips of a cultural malaise. We have
              lost the optimism and reformist zeal of eras past, when building
              great things was a duty rather than an ideal. Build Australia
              champions a cultural reset:
            </p>

            <div className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Celebrate builders.</h4>
                <p>
                  Job creation and company building are acts of national
                  service, not slogans. We are pro-excellence, and champion
                  those having a crack.
                </p>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Anti-doomer optimism.</h4>
                <p>
                  Pessimism is easy; building requires courage. We will champion
                  the great in our society, and stand against tall poppy
                  syndrome.
                </p>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Community and connection.</h4>
                <p>
                  Building does not mean sterile industry alone; it means
                  culture, arts, sport—cities, regions, and expanses alive with
                  possibility, rich local communities, and mateship between all
                  Australians.
                </p>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Beauty matters.</h4>
                <p>
                  Aesthetics, design and taste are intrinsic to things that are
                  worth building. Acts of creation should inspire.
                </p>
              </div>

              <div>
                <h4 className="font-semibold mb-2">
                  Building an Australia to be proud of.
                </h4>
                <p>
                  Many young Australians are no longer proud of Australia nor
                  proud to be Australian. We need to change that.
                </p>
              </div>
            </div>
          </div>

          <Separator className="my-12" />

          {/* Future Infrastructure Section */}
          <div className="relative my-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <img
                src="/ai-data-center-infrastructure.jpg"
                alt="AI and computing infrastructure - the backbone of future innovation"
                className="w-full h-48 object-cover rounded-xl shadow-lg"
              />
              <img
                src="/futuristic-aircraft-countryside.jpg"
                alt="Advanced transport technology in Australian landscapes"
                className="w-full h-48 object-cover rounded-xl shadow-lg"
              />
              <img
                src="/australian-mining-operations.jpg"
                alt="Modern Australian mining - extracting resources sustainably"
                className="w-full h-48 object-cover rounded-xl shadow-lg"
              />
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-semibold mb-8">
              An economic imperative
            </h2>

            <div className="space-y-4">
              <p>
                We are pro-growth, pro-innovation, pro-dynamism. We put
                productivity and prosperity first. We believe this is achieved
                through a mix of state capacity, markets and individuals alike.
              </p>

              <p>
                We reject the archaic mercantilism of eras past and are eager to
                usher in a new era of economic prosperity defined by risk-taking,
                dynamism, and Australian excellence.
              </p>

              <p>
                We disrespect rent-seeking of all forms—we don't need handbrakes
                holding our builders back, but abundant energy, an empowered
                people, and accessible opportunity.
              </p>

              <p>
                We champion innovation, research, creativity, and ownership;
                undertakings that expand the frontier of possibility, creating
                and sustaining value. We are a movement made of entrepreneurs,
                scientists, artists, and tradespeople: builders of all kinds.
              </p>

              <p>
                We stand against pessimism, zero-sum politics or those that say
                it can't be done because it's too hard.
              </p>
            </div>
          </div>

          <Separator className="my-12" />

          <div>
            <h2 className="text-3xl font-semibold mb-8">
              Building the new Australian Dream
            </h2>

            <div className="space-y-4">
              <p>
                The old Australian dream was a quarter-acre block in quiet
                coastal suburbia. The new dream must be bigger: a nation that
                makes things, that exports ideas, not just resources, that
                builds companies and culture the world admires, that inspires
                its young with projects grander than themselves.
              </p>

              <p>
                From expansive lands, abundant energy and material resources, to
                a highly educated workforce, innovative culture, and access to
                mountains of capital—we have everything we need today to build
                this dream.
              </p>

              <p>
                With the right balance of values and ambition, we believe we can
                build products, industries, and cultural institutions that
                endure for decades. That we can once again make Australia a
                country defined not by what it digs up, but by what it builds.
              </p>

              <p>
                Now is the time to reset the narrative, reject inertia, and
                restore national pride and prosperity for ourselves, and every
                Australian to come.
              </p>

              <p>
                The new Australian Dream must promise something larger: shared
                prosperity built on what we create, so young people and their
                families can look forward to a future of genuine prosperity once
                again.
              </p>
            </div>
          </div>

          {/* Future Vision Section */}
          <div className="relative my-16">
            <div className="relative overflow-hidden rounded-xl">
              <img
                src="/sydney-harbour-future-transport.jpg"
                alt="Sydney Harbour with advanced transport - symbolizing Australia's innovative future"
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <div className="text-center text-white px-4">
                  <p className="text-2xl sm:text-3xl font-bold mb-4">
                    This is a call to all who seek a brighter future.
                  </p>
                  <p className="text-3xl sm:text-4xl font-bold">
                    It's time to <strong>Build Australia</strong>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
