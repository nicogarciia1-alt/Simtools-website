import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductGrid from "@/components/ProductGrid";
import { getFeaturedProducts, getTrendingProducts, getNewProducts } from "@/data/products";

const Index = () => {
  const featured = getFeaturedProducts();
  const trending = getTrendingProducts();
  const newProducts = getNewProducts();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="border-b border-border">
        <div className="container py-20 md:py-28 space-y-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs text-muted-foreground">
            <Zap className="h-3 w-3 text-primary" />
            Digital tools for competitive sim racers
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground tracking-tight max-w-3xl mx-auto leading-[1.1]">
            Marketplace for<br />
            <span className="text-primary">Simracing Tools</span>
          </h1>
          <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto">
            Discover spreadsheets, calculators, and templates to improve your racing. Built by sim racers, for sim racers.
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <Button size="lg" asChild>
              <Link to="/browse">
                Browse Tools
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/sell">Sell Your Sheet</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured */}
      <div className="container space-y-16 py-16">
        <ProductGrid
          products={featured}
          title="Featured Tools"
          subtitle="Hand-picked tools trusted by the community"
        />

        <ProductGrid
          products={trending}
          title="Trending"
          subtitle="Popular this week"
        />

        <ProductGrid
          products={newProducts}
          title="New Arrivals"
          subtitle="Recently added to the marketplace"
        />
      </div>

      <Footer />
    </div>
  );
};

export default Index;
