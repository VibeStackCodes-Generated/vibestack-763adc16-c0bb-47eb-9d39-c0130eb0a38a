import { Minus, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface QuantitySelectorProps {
  quantity: number;
  onQuantityChange: (quantity: number) => void;
  max?: number;
}

export function QuantitySelector({ quantity, onQuantityChange, max = 10 }: QuantitySelectorProps) {
  return (
    <div className="flex items-center gap-1 bg-secondary rounded-lg p-1">
      <Button
        variant="ghost"
        size="icon"
        className="h-9 w-9 rounded-md hover:bg-background/50"
        onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
        disabled={quantity <= 1}
      >
        <Minus size={16} />
      </Button>
      <span className="w-10 text-center text-sm font-semibold tabular-nums">
        {quantity}
      </span>
      <Button
        variant="ghost"
        size="icon"
        className="h-9 w-9 rounded-md hover:bg-background/50"
        onClick={() => onQuantityChange(Math.min(max, quantity + 1))}
        disabled={quantity >= max}
      >
        <Plus size={16} />
      </Button>
    </div>
  );
}
