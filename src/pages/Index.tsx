import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Truck, Shield, RotateCcw, Heart } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';

import { Navbar } from '@/components/Navbar';
import { HeadphoneVisual } from '@/components/HeadphoneVisual';
import { StarRating } from '@/components/StarRating';
import { ColorSelector } from '@/components/ColorSelector';
import { QuantitySelector } from '@/components/QuantitySelector';
import { FeaturesTab } from '@/components/FeaturesTab';
import { SpecsTab } from '@/components/SpecsTab';
import { ReviewsTab } from '@/components/ReviewsTab';

import { colorVariants } from '@/lib/product-data';

export default function Index() {
  const [selectedColor, setSelectedColor] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [cartCount, setCartCount] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleAddToCart = () => {
    setCartCount((prev) => prev + quantity);
    toast.success('Added to Cart', {
      description: `${quantity}× Aether Pro Headphones (${colorVariants[selectedColor].name}) — $${(299 * quantity).toLocaleString()}`,
      duration: 4000,
      style: {
        background: 'hsl(240 8% 8%)',
        border: '1px solid hsl(42 65% 58% / 0.3)',
        color: 'hsl(40 20% 92%)',
      },
    });
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    toast(isWishlisted ? 'Removed from Wishlist' : 'Added to Wishlist', {
      description: 'Aether Pro Headphones',
      duration: 2000,
      style: {
        background: 'hsl(240 8% 8%)',
        border: '1px solid hsl(240 6% 18%)',
        color: 'hsl(40 20% 92%)',
      },
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar cartCount={cartCount} />

      {/* Hero Section */}
      <section
        className="gradient-transition relative overflow-hidden"
        style={{ background: colorVariants[selectedColor].gradient }}
      >
        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(212,168,83,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(212,168,83,0.3) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Product Visual */}
            <div className="order-1 lg:order-1">
              <HeadphoneVisual />
            </div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="order-2 lg:order-2 space-y-6"
            >
              {/* Breadcrumb */}
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>Home</span>
                <span>/</span>
                <span>Headphones</span>
                <span>/</span>
                <span className="text-gold">Aether Pro</span>
              </div>

              {/* Title & Rating */}
              <div className="space-y-3">
                <div className="inline-block px-3 py-1 rounded-full bg-gold/10 border border-gold/20">
                  <span className="text-xs font-semibold text-gold uppercase tracking-wider">
                    New Release
                  </span>
                </div>
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
                  Aether Pro
                  <br />
                  <span className="text-gold">Headphones</span>
                </h1>
                <div className="flex items-center gap-3">
                  <StarRating rating={4.5} showValue />
                  <span className="text-sm text-muted-foreground">(127 reviews)</span>
                </div>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold text-foreground">$299</span>
                <span className="text-lg text-muted-foreground line-through">$399</span>
                <span className="px-2 py-0.5 rounded-md bg-gold/15 text-gold text-sm font-semibold">
                  25% OFF
                </span>
              </div>

              <Separator className="bg-border/50" />

              {/* Color Selection */}
              <ColorSelector selected={selectedColor} onSelect={setSelectedColor} />

              {/* Quantity & Add to Cart */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <QuantitySelector quantity={quantity} onQuantityChange={setQuantity} />
                <Button
                  onClick={handleAddToCart}
                  className="flex-1 h-12 bg-gold hover:bg-gold-light text-background font-semibold text-base rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-gold/20"
                >
                  <ShoppingBag size={20} className="mr-2" />
                  Add to Cart — ${(299 * quantity).toLocaleString()}
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className={`h-12 w-12 rounded-xl border-border/50 shrink-0 ${
                    isWishlisted
                      ? 'bg-rose-500/10 border-rose-500/30 text-rose-500'
                      : 'text-muted-foreground hover:text-rose-500 hover:border-rose-500/30'
                  }`}
                  onClick={handleWishlist}
                >
                  <Heart size={20} fill={isWishlisted ? 'currentColor' : 'none'} />
                </Button>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-secondary/30">
                  <Truck size={18} className="text-gold" />
                  <span className="text-[11px] text-muted-foreground text-center leading-tight">
                    Free Shipping
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-secondary/30">
                  <Shield size={18} className="text-gold" />
                  <span className="text-[11px] text-muted-foreground text-center leading-tight">
                    2-Year Warranty
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-secondary/30">
                  <RotateCcw size={18} className="text-gold" />
                  <span className="text-[11px] text-muted-foreground text-center leading-tight">
                    30-Day Returns
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tabbed Content Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <Tabs defaultValue="features" className="w-full">
          <TabsList className="w-full sm:w-auto bg-secondary/50 border border-border/50 p-1 rounded-xl h-auto flex-wrap">
            <TabsTrigger
              value="features"
              className="rounded-lg px-6 py-2.5 text-sm font-medium data-[state=active]:bg-gold data-[state=active]:text-background data-[state=active]:shadow-md transition-all"
            >
              Features
            </TabsTrigger>
            <TabsTrigger
              value="specs"
              className="rounded-lg px-6 py-2.5 text-sm font-medium data-[state=active]:bg-gold data-[state=active]:text-background data-[state=active]:shadow-md transition-all"
            >
              Specifications
            </TabsTrigger>
            <TabsTrigger
              value="reviews"
              className="rounded-lg px-6 py-2.5 text-sm font-medium data-[state=active]:bg-gold data-[state=active]:text-background data-[state=active]:shadow-md transition-all"
            >
              Reviews (127)
            </TabsTrigger>
          </TabsList>

          <div className="mt-8">
            <AnimatePresence mode="wait">
              <TabsContent value="features" className="mt-0">
                <FeaturesTab />
              </TabsContent>
              <TabsContent value="specs" className="mt-0">
                <SpecsTab />
              </TabsContent>
              <TabsContent value="reviews" className="mt-0">
                <ReviewsTab />
              </TabsContent>
            </AnimatePresence>
          </div>
        </Tabs>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gold/15 flex items-center justify-center">
                <span className="text-gold font-bold text-xs">A</span>
              </div>
              <span className="text-sm font-semibold">
                <span className="text-gold">Aether</span>
                <span className="text-foreground/60 font-light ml-1">Audio</span>
              </span>
            </div>
            <div className="flex items-center gap-6 text-xs text-muted-foreground">
              <a href="#" className="hover:text-gold transition-colors">Privacy</a>
              <a href="#" className="hover:text-gold transition-colors">Terms</a>
              <a href="#" className="hover:text-gold transition-colors">Contact</a>
              <span>© 2026 Aether Audio. All rights reserved.</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
