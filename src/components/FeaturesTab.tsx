import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { features } from '@/lib/product-data';
import { Volume2, BatteryFull, AudioLines, CloudSun } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  volume: <Volume2 size={28} className="text-gold" />,
  battery: <BatteryFull size={28} className="text-gold" />,
  audio: <AudioLines size={28} className="text-gold" />,
  comfort: <CloudSun size={28} className="text-gold" />,
};

export function FeaturesTab() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {features.map((feature, index) => (
        <motion.div
          key={feature.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
        >
          <Card className="bg-secondary/50 border-border/50 hover:border-gold/30 transition-all duration-300 h-full group">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center group-hover:bg-gold/15 transition-colors">
                  {iconMap[feature.icon]}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground mb-1.5">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
