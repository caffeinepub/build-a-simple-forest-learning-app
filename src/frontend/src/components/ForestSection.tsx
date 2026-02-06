import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Leaf, AlertTriangle, Heart } from 'lucide-react';

interface SectionItem {
  title: string;
  description: string;
  extra?: string;
}

interface ForestSectionProps {
  title: string;
  description: string;
  items: SectionItem[];
  variant: 'facts' | 'threats' | 'actions';
}

const variantConfig = {
  facts: {
    icon: Leaf,
    bgClass: 'bg-forest-lightest/30 dark:bg-forest-dark/30',
    iconColor: 'text-forest-medium',
    accentColor: 'border-l-forest-medium'
  },
  threats: {
    icon: AlertTriangle,
    bgClass: 'bg-amber-50/50 dark:bg-amber-950/20',
    iconColor: 'text-amber-600 dark:text-amber-500',
    accentColor: 'border-l-amber-600 dark:border-l-amber-500'
  },
  actions: {
    icon: Heart,
    bgClass: 'bg-forest-accent/10 dark:bg-forest-accent/5',
    iconColor: 'text-forest-accent',
    accentColor: 'border-l-forest-accent'
  }
};

export function ForestSection({ title, description, items, variant }: ForestSectionProps) {
  const config = variantConfig[variant];
  const Icon = config.icon;

  return (
    <section className={`py-16 md:py-24 ${config.bgClass}`}>
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12 space-y-3">
            <div className="flex justify-center mb-4">
              <div className={`p-3 rounded-full bg-background shadow-sm ${config.iconColor}`}>
                <Icon className="h-8 w-8" />
              </div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              {title}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {description}
            </p>
          </div>

          {/* Items Grid */}
          <div className="grid gap-6 md:grid-cols-2">
            {items.map((item, index) => (
              <Card 
                key={index} 
                className={`border-l-4 ${config.accentColor} hover:shadow-lg transition-shadow duration-300`}
              >
                <CardHeader>
                  <CardTitle className="text-xl flex items-start gap-2">
                    <span className={`mt-1 ${config.iconColor}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <span>{item.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <CardDescription className="text-base leading-relaxed">
                    {item.description}
                  </CardDescription>
                  {item.extra && (
                    <div className="pt-3 border-t border-border">
                      <p className="text-sm font-medium text-foreground mb-1">
                        What you can do:
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {item.extra}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
