export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-forest-medium/20 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container mx-auto px-4 h-16 flex items-center gap-4">
        <div className="flex items-center gap-3">
          <img 
            src="/assets/generated/forest-icon.dim_512x512.png" 
            alt="Forest Guardian" 
            className="h-10 w-10 rounded-lg"
          />
          <div className="flex flex-col">
            <h1 className="text-lg font-bold text-forest-dark dark:text-forest-light">
              Forest Guardian
            </h1>
            <p className="text-xs text-muted-foreground hidden sm:block">
              Learn, Protect, Preserve
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
