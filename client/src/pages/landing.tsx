import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import ProductCard from "@/components/product-card";
import { ShoppingCart, Users, TrendingUp, Shield, Search, Package, Star } from "lucide-react";

export default function Landing() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Fetch categories
  const { data: categories = [] } = useQuery({
    queryKey: ["/api/categories"],
    retry: false,
  });

  // Fetch products
  const { data: products = [], isLoading: productsLoading } = useQuery({
    queryKey: ["/api/products", searchQuery, selectedCategory],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (searchQuery) params.append('search', searchQuery);
      if (selectedCategory && selectedCategory !== 'all') params.append('categoryId', selectedCategory);
      
      const url = `/api/products${params.toString() ? `?${params.toString()}` : ''}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error(`${response.status}: ${response.statusText}`);
      return response.json();
    },
    retry: false,
  });

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'hsl(var(--surface))' }}>
      {/* Header */}
      <header className="bg-white shadow-material-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <ShoppingCart className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-medium text-gray-900">FoodVendor Pro</span>
            </div>
            <Button 
              onClick={() => window.location.href = '/api/login'}
              className="bg-primary hover:bg-primary-dark text-white"
              data-testid="button-login"
            >
              Sign In
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Enterprise B2B Grocery Marketplace
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Streamline your restaurant's procurement with our comprehensive platform. 
            Connect with trusted vendors, manage inventory, and optimize your supply chain.
          </p>
          <Button 
            size="lg"
            onClick={() => window.location.href = '/api/login'}
            className="bg-primary hover:bg-primary-dark text-white px-8 py-3"
            data-testid="button-get-started"
          >
            Get Started Today
          </Button>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Package className="w-6 h-6 text-primary" />
            </div>
            <div className="text-2xl font-bold text-gray-900" data-testid="text-stat-products">{products.length}+</div>
            <div className="text-sm text-gray-500">Products Available</div>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-secondary" />
            </div>
            <div className="text-2xl font-bold text-gray-900" data-testid="text-stat-vendors">4+</div>
            <div className="text-sm text-gray-500">Trusted Vendors</div>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Star className="w-6 h-6 text-green-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900" data-testid="text-stat-fresh">{products.filter((p: any) => p.isFresh).length}+</div>
            <div className="text-sm text-gray-500">Fresh Items</div>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-6 h-6 text-accent" />
            </div>
            <div className="text-2xl font-bold text-gray-900" data-testid="text-stat-categories">{categories.length}+</div>
            <div className="text-sm text-gray-500">Categories</div>
          </div>
        </div>

        {/* Products Showcase */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4" data-testid="text-products-title">
              Featured Products
            </h2>
            <p className="text-lg text-gray-600" data-testid="text-products-description">
              Browse our premium selection from trusted vendors
            </p>
          </div>

          {/* Search and Filter */}
          <div className="mb-8">
            <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  type="search"
                  placeholder="Search products..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  data-testid="input-search"
                />
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full sm:w-48" data-testid="select-category">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {Array.isArray(categories) && categories.map((category: any) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Products Grid */}
          {productsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="space-y-4">
                  <div className="h-48 w-full rounded-lg bg-gray-200 animate-pulse"></div>
                  <div className="h-4 w-3/4 bg-gray-200 animate-pulse rounded"></div>
                  <div className="h-4 w-1/2 bg-gray-200 animate-pulse rounded"></div>
                  <div className="h-8 w-full bg-gray-200 animate-pulse rounded"></div>
                </div>
              ))}
            </div>
          ) : products && products.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" data-testid="grid-products">
              {products.slice(0, 8).map((product: any) => (
                <div key={product.id} className="relative group">
                  <ProductCard product={product} />
                  {/* Login overlay for cart functionality */}
                  <div 
                    className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors cursor-pointer rounded-lg flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100"
                    onClick={() => window.location.href = '/api/login'}
                  >
                    <div className="bg-white shadow-lg rounded-lg px-4 py-2 text-sm text-gray-700 font-medium">
                      Login to add to cart
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12" data-testid="empty-state-products">
              <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
              <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
            </div>
          )}

          {/* View All Products CTA */}
          {products && products.length > 8 && (
            <div className="mt-12 text-center">
              <Button 
                size="lg"
                onClick={() => window.location.href = '/api/login'}
                className="bg-primary hover:bg-primary-dark text-white"
                data-testid="button-view-all"
              >
                View All {products.length} Products
              </Button>
            </div>
          )}
        </div>

        {/* CTA Section */}
        <div className="bg-white rounded-lg shadow-material-2 p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Transform Your Procurement?
          </h2>
          <p className="text-gray-600 mb-6">
            Join thousands of restaurants already using FoodVendor Pro to streamline their operations.
          </p>
          <Button 
            size="lg"
            onClick={() => window.location.href = '/api/login'}
            className="bg-primary hover:bg-primary-dark text-white px-8 py-3"
            data-testid="button-start-free-trial"
          >
            Start Free Trial
          </Button>
        </div>
      </main>
    </div>
  );
}
