import { useEducationalContent } from './hooks/useEducationalContent';
import { SiteHeader } from './components/SiteHeader';
import { ForestSection } from './components/ForestSection';
import { Loader2, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function App() {
  const { data, isLoading, error } = useEducationalContent();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteHeader />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-forest-light via-forest-medium to-forest-dark">
          <div className="absolute inset-0 bg-[url('/assets/generated/forest-hero.dim_1600x600.png')] bg-cover bg-center opacity-30" />
          <div className="relative container mx-auto px-4 py-20 md:py-32">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg">
                Discover the Wonder of Forests
              </h1>
              <p className="text-lg md:text-xl text-forest-lightest leading-relaxed">
                Learn about the vital role forests play in our world, the threats they face, 
                and how you can help protect these precious ecosystems for future generations.
              </p>
            </div>
          </div>
        </section>

        {/* Loading State */}
        {isLoading && (
          <div className="container mx-auto px-4 py-16 flex justify-center items-center">
            <div className="flex flex-col items-center gap-4">
              <Loader2 className="h-12 w-12 animate-spin text-forest-medium" />
              <p className="text-muted-foreground">Loading forest knowledge...</p>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="container mx-auto px-4 py-16">
            <Alert variant="destructive" className="max-w-2xl mx-auto">
              <AlertCircle className="h-5 w-5" />
              <AlertDescription>
                Failed to load educational content. Please try refreshing the page.
              </AlertDescription>
            </Alert>
          </div>
        )}

        {/* Content Sections */}
        {data && (
          <div className="space-y-0">
            <ForestSection
              title="Forest Facts"
              description="Discover fascinating facts about forests and their importance to our planet."
              items={data.facts.map(fact => ({
                title: fact.title,
                description: fact.description
              }))}
              variant="facts"
            />

            <ForestSection
              title="Threats to Forests"
              description="Understanding the challenges forests face is the first step toward protecting them."
              items={data.threats.map(threat => ({
                title: threat.title,
                description: threat.description,
                extra: threat.mitigation
              }))}
              variant="threats"
            />

            <ForestSection
              title="How You Can Help"
              description="Every action counts. Here are simple ways you can make a difference."
              items={data.actions.map(action => ({
                title: action.title,
                description: action.description
              }))}
              variant="actions"
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-forest-dark text-forest-lightest py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm">
            © 2026. Built with <span className="text-forest-accent">♥</span> using{' '}
            <a 
              href="https://caffeine.ai" 
              target="_blank" 
              rel="noopener noreferrer"
              className="underline hover:text-white transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
