import { Button } from '@/components/ui/button';
import { ArrowRight, Play, Palette, Sparkles, Users } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-muted/20 min-h-screen flex items-center">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="absolute top-20 left-20 size-72 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-20 size-96 bg-accent/20 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative py-20">
          {/* Badge */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm font-medium text-primary">
              <Sparkles className="size-4 mr-2" />
              Award-Winning Creative Studio
              <ArrowRight className="ml-2 size-4" />
            </div>
          </div>

          {/* Main Content */}
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6">
              Craft Visual Stories
              <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                That Inspire
              </span>
              & Transform
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
              SinglePage transforms your creative vision into stunning digital experiences. From
              brand identity to interactive design, we bring imagination to life.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button size="lg" className="group text-base px-8">
                View Our Portfolio
                <ArrowRight className="ml-2 size-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button size="lg" variant="outline" className="group text-base px-8">
                <Play className="mr-2 size-5 transition-transform group-hover:scale-110" />
                Creative Process
              </Button>
            </div>

            {/* Social Proof */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  <div className="size-8 rounded-full bg-gradient-to-br from-primary to-primary/60 border-2 border-background" />
                  <div className="size-8 rounded-full bg-gradient-to-br from-accent to-accent/60 border-2 border-background" />
                  <div className="size-8 rounded-full bg-gradient-to-br from-secondary to-secondary/60 border-2 border-background" />
                </div>
                <span className="ml-2">
                  <Users className="inline size-4 mr-1" />
                  500+ Creative Projects
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Palette className="size-4 text-primary" />
                <span>Featured in Design Awards 2024</span>
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="mt-16 relative">
            <div className="relative mx-auto max-w-4xl">
              <div className="rounded-2xl border bg-card p-2 shadow-2xl">
                <div className="rounded-xl bg-gradient-to-br from-muted/50 to-muted aspect-video flex items-center justify-center relative overflow-hidden">
                  {/* Creative Grid Pattern */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="grid grid-cols-8 grid-rows-6 h-full w-full gap-2 p-4">
                      {[...Array(48)].map((_, i) => (
                        <div
                          key={i}
                          className={`rounded ${
                            i % 7 === 0
                              ? 'bg-primary'
                              : i % 5 === 0
                                ? 'bg-accent'
                                : i % 3 === 0
                                  ? 'bg-secondary'
                                  : 'bg-muted'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="text-center relative z-10">
                    <div className="size-16 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                      <Palette className="size-8 text-primary" />
                    </div>
                    <p className="text-muted-foreground font-medium">Creative Showcase</p>
                  </div>
                </div>
              </div>

              {/* Floating Creative Elements */}
              <div className="absolute -top-4 -left-4 size-8 bg-primary rounded-full animate-pulse flex items-center justify-center">
                <div className="size-3 bg-background rounded-full" />
              </div>
              <div className="absolute -bottom-4 -right-4 size-6 bg-accent rounded-full animate-pulse delay-1000" />
              <div className="absolute top-1/2 -right-8 size-4 bg-secondary rounded-full animate-pulse delay-500" />
              <div className="absolute top-1/4 -left-6 size-5 bg-primary/60 rounded-full animate-pulse delay-700" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
