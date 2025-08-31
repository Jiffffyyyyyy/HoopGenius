import { TrendingUp, BarChart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import type { ChatStats } from "@shared/schema";

interface StatsOverlayProps {
  stats?: ChatStats;
}

export default function StatsOverlay({ stats }: StatsOverlayProps) {
  const [isVisible, setIsVisible] = useState(false);

  if (!stats) return null;

  return (
    <>
      {/* Desktop Stats */}
      <div className="fixed top-4 right-4 bg-card border border-border rounded-xl p-4 shadow-lg hidden lg:block">
        <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center">
          <TrendingUp className="text-primary mr-2 w-4 h-4" />
          Uncle's "Stats"
        </h3>
        <div className="space-y-2 text-xs">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Roasts Survived:</span>
            <span className="text-primary font-bold" data-testid="stat-roasts">
              {stats.roastsSurvived || 0}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Nephews Defeated:</span>
            <span className="text-destructive font-bold" data-testid="stat-nephews">
              {stats.nephewsDefeated || 0}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Impossible Plays:</span>
            <span className="text-accent font-bold" data-testid="stat-plays">
              {stats.impossiblePlays || "∞"}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Ego Remaining:</span>
            <span className="text-yellow-500 font-bold" data-testid="stat-ego">
              {Math.max(0, stats.egoRemaining || 100)}%
            </span>
          </div>
        </div>
      </div>

      {/* Mobile Stats Toggle */}
      <div className="fixed bottom-4 left-4 lg:hidden">
        <Button
          onClick={() => setIsVisible(!isVisible)}
          variant="outline"
          size="sm"
          className="bg-card border border-border rounded-full p-3 shadow-lg text-muted-foreground hover:text-primary transition-colors"
          data-testid="button-toggle-stats"
        >
          <BarChart className="w-5 h-5" />
        </Button>
      </div>

      {/* Mobile Stats Modal */}
      {isVisible && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 lg:hidden">
          <div className="fixed bottom-4 left-4 right-4 bg-card border border-border rounded-xl p-4 shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-foreground flex items-center">
                <TrendingUp className="text-primary mr-2 w-4 h-4" />
                Uncle's "Stats"
              </h3>
              <Button
                onClick={() => setIsVisible(false)}
                variant="ghost"
                size="sm"
                className="text-muted-foreground"
                data-testid="button-close-stats"
              >
                ✕
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="flex flex-col">
                <span className="text-muted-foreground">Roasts Survived</span>
                <span className="text-primary font-bold text-lg">{stats.roastsSurvived || 0}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-muted-foreground">Nephews Defeated</span>
                <span className="text-destructive font-bold text-lg">{stats.nephewsDefeated || 0}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-muted-foreground">Impossible Plays</span>
                <span className="text-accent font-bold text-lg">{stats.impossiblePlays || "∞"}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-muted-foreground">Ego Remaining</span>
                <span className="text-yellow-500 font-bold text-lg">{Math.max(0, stats.egoRemaining || 100)}%</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
