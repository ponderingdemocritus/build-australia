import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import { Invention } from "../../../data/australian-inventions";

interface InventionDensityChartProps {
  inventions: Invention[];
}

interface DecadeData {
  decade: string;
  count: number;
  inventions: Invention[];
  rate: number; // inventions per year in that decade
}

export function InventionDensityChart({ inventions }: InventionDensityChartProps) {
  const decadeData = useMemo(() => {
    const decades: Record<string, Invention[]> = {};
    
    inventions.forEach(invention => {
      const decade = Math.floor(invention.year / 10) * 10;
      const decadeKey = `${decade}s`;
      
      if (!decades[decadeKey]) {
        decades[decadeKey] = [];
      }
      decades[decadeKey].push(invention);
    });

    const data: DecadeData[] = Object.entries(decades)
      .map(([decade, inventionList]) => ({
        decade,
        count: inventionList.length,
        inventions: inventionList,
        rate: inventionList.length / 10 // per year
      }))
      .sort((a, b) => parseInt(a.decade) - parseInt(b.decade));

    return data;
  }, [inventions]);

  const maxCount = Math.max(...decadeData.map(d => d.count));
  const currentDecade = Math.floor(new Date().getFullYear() / 10) * 10;
  const recentDecades = decadeData.filter(d => parseInt(d.decade) >= 1990);
  const historicalDecades = decadeData.filter(d => parseInt(d.decade) < 1990);
  
  const recentAverage = recentDecades.reduce((sum, d) => sum + d.rate, 0) / recentDecades.length;
  const historicalAverage = historicalDecades.reduce((sum, d) => sum + d.rate, 0) / historicalDecades.length;

  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Innovation Density Over Time</span>
          <div className="text-sm font-normal text-muted-foreground">
            Tracking Australian innovation patterns
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Bar Chart */}
        <div className="mb-6">
          <div className="relative bg-muted/20 p-4 rounded-lg">
            <div className="flex items-end justify-between gap-1 h-48 mb-12">
              {decadeData.map((data) => {
                const isCurrentDecade = parseInt(data.decade) === currentDecade;
                const heightPercentage = (data.count / maxCount) * 100;
                const minHeight = data.count > 0 ? 8 : 0;
                const actualHeight = Math.max(heightPercentage, minHeight);
                
                return (
                  <div key={data.decade} className="relative flex flex-col items-center flex-1 group">
                    {/* Tooltip on hover */}
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 z-20 bg-popover border rounded-lg p-3 shadow-lg pointer-events-none w-48">
                      <div className="text-sm font-semibold mb-1">{data.decade}</div>
                      <div className="text-xs text-muted-foreground mb-2">
                        {data.count} inventions ({data.rate.toFixed(1)} per year)
                      </div>
                      {data.count > 0 && (
                        <div className="text-xs">
                          <div className="font-medium mb-1">Key Inventions:</div>
                          {data.inventions.slice(0, 3).map((inv, idx) => (
                            <div key={idx} className="text-muted-foreground">
                              • {inv.title}
                            </div>
                          ))}
                          {data.count > 3 && (
                            <div className="text-muted-foreground italic">
                              +{data.count - 3} more...
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Bar */}
                    <div 
                      className={`w-full transition-all duration-700 ease-out rounded-t-md relative cursor-pointer hover:opacity-80 ${
                        isCurrentDecade 
                          ? 'bg-gradient-to-t from-orange-600 to-orange-400 animate-pulse shadow-lg' 
                          : parseInt(data.decade) >= 1990 
                            ? 'bg-gradient-to-t from-blue-600 to-blue-400 hover:from-blue-700 hover:to-blue-500' 
                            : 'bg-gradient-to-t from-gray-600 to-gray-400 hover:from-gray-700 hover:to-gray-500'
                      }`}
                      style={{ 
                        height: `${(data.count / maxCount) * 180}px`,
                        minHeight: data.count > 0 ? '12px' : '0px'
                      }}
                      title={`${data.count} inventions in the ${data.decade}`}
                    >
                      {/* Count label on bar */}
                      {data.count > 0 && (
                        <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 text-foreground text-xs font-bold">
                          {data.count}
                        </div>
                      )}
                    </div>
                    
                    {/* Decade label */}
                    <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs font-medium text-center w-12">
                      <div className="transform -rotate-45 origin-center">
                        {data.decade}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
          {/* Y-axis label */}
          <div className="flex justify-between text-xs text-muted-foreground mt-2">
            <span>Number of Inventions</span>
            <span>Peak: {maxCount} inventions</span>
          </div>
        </div>


        {/* Insights */}
        <div className="mt-6 p-4 bg-muted/50 rounded-lg">
          <h4 className="font-semibold mb-2 text-sm">Key Insights:</h4>
          <ul className="text-sm space-y-1 text-muted-foreground">
            <li>• Peak innovation period: {decadeData.find(d => d.count === maxCount)?.decade} ({maxCount} major inventions)</li>
            <li>• {recentAverage > historicalAverage 
              ? 'Australia is innovating faster in recent decades' 
              : 'Innovation density has decreased in recent decades'}</li>
            <li>• Modern innovations focus more on digital technology and medical breakthroughs</li>
            <li>• Early inventions were primarily agricultural and industrial solutions</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}