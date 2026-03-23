import { ShoppingCart, Search, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface NavbarProps {
  cartCount: number;
}

export function Navbar({ cartCount }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gold/15 flex items-center justify-center">
              <span className="text-gold font-bold text-sm">A</span>
            </div>
            <span className="text-lg font-bold tracking-tight">
              <span className="text-gold">Aether</span>
              <span className="text-foreground/70 font-light ml-1">Audio</span>
            </span>
          </div>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm text-muted-foreground hover:text-gold transition-colors">Headphones</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-gold transition-colors">Earbuds</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-gold transition-colors">Speakers</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-gold transition-colors">Support</a>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-gold">
              <Search size={20} />
            </Button>
            <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-gold">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px] bg-gold text-background border-0">
                  {cartCount}
                </Badge>
              )}
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden text-muted-foreground">
              <Menu size={20} />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
