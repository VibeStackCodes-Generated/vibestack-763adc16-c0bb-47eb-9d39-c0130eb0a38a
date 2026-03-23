import { motion } from 'framer-motion';
import { colorVariants, type ColorVariant } from '@/lib/product-data';
import { Check } from 'lucide-react';

interface ColorSelectorProps {
  selected: number;
  onSelect: (index: number) => void;
}

export function ColorSelector({ selected, onSelect }: ColorSelectorProps) {
  return (
    <div className="flex flex-col gap-3">
      <span className="text-sm font-medium text-muted-foreground">
        Color: <span className="text-foreground">{colorVariants[selected].name}</span>
      </span>
      <div className="flex items-center gap-3">
        {colorVariants.map((variant, index) => (
          <button
            key={variant.name}
            onClick={() => onSelect(index)}
            className={`relative w-10 h-10 rounded-full ${variant.swatch} transition-all duration-300 hover:scale-110 focus:outline-none ${
              selected === index
                ? 'ring-2 ring-offset-2 ring-offset-background ' + variant.ring
                : 'ring-1 ring-white/10'
            }`}
            aria-label={`Select ${variant.name}`}
          >
            {selected === index && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <Check size={16} className="text-white drop-shadow-md" />
              </motion.div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
