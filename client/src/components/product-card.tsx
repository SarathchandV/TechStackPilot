import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, Heart, Package } from "lucide-react";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: string;
    unit: string;
    imageUrl?: string;
    rating: string;
    isFresh: boolean;
    isPremium: boolean;
    vendor: {
      name: string;
    } | null;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const addToCartMutation = useMutation({
    mutationFn: async (productData: { productId: string; quantity: number }) => {
      await apiRequest("POST", "/api/cart", productData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      toast({
        title: "Added to cart",
        description: `${product.name} has been added to your cart.`,
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to add item to cart. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleAddToCart = () => {
    addToCartMutation.mutate({
      productId: product.id,
      quantity: 1,
    });
  };

  const getRatingStars = (rating: string) => {
    const numRating = parseFloat(rating);
    const fullStars = Math.floor(numRating);
    const hasHalfStar = numRating % 1 !== 0;
    
    return (
      <div className="flex items-center">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < fullStars
                ? 'text-yellow-400 fill-current'
                : i === fullStars && hasHalfStar
                ? 'text-yellow-400 fill-current'
                : 'text-gray-300'
            }`}
          />
        ))}
        <span className="text-sm text-gray-500 ml-1" data-testid={`text-rating-${product.id}`}>
          ({rating})
        </span>
      </div>
    );
  };

  return (
    <Card className="group cursor-pointer shadow-material-1 hover:shadow-material-2 transition-shadow" data-testid={`card-product-${product.id}`}>
      <div className="bg-gray-50 rounded-t-lg overflow-hidden relative">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-200"
            data-testid={`img-product-${product.id}`}
          />
        ) : (
          <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
            <Package className="w-12 h-12 text-gray-400" />
          </div>
        )}
        
        <div className="absolute top-3 left-3">
          {product.isFresh && (
            <Badge className="bg-secondary text-white text-xs px-2 py-1">Fresh</Badge>
          )}
          {product.isPremium && (
            <Badge className="bg-red-600 text-white text-xs px-2 py-1 ml-1">Premium</Badge>
          )}
        </div>
        
        <div className="absolute top-3 right-3">
          <Button variant="ghost" size="sm" className="w-8 h-8 bg-white rounded-full shadow-material-1 p-0" data-testid={`button-favorite-${product.id}`}>
            <Heart className="w-4 h-4 text-gray-400" />
          </Button>
        </div>
      </div>
      
      <CardContent className="p-4 space-y-2">
        <h3 className="font-medium text-gray-900" data-testid={`text-product-name-${product.id}`}>
          {product.name}
        </h3>
        <p className="text-sm text-gray-500" data-testid={`text-vendor-name-${product.id}`}>
          {product.vendor?.name || 'Unknown Vendor'}
        </p>
        
        <div className="flex items-center space-x-2">
          {getRatingStars(product.rating)}
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-gray-900" data-testid={`text-price-${product.id}`}>
              ${product.price}
            </span>
            <span className="text-sm text-gray-500" data-testid={`text-unit-${product.id}`}>
              /{product.unit}
            </span>
          </div>
          <Button
            size="sm"
            className="bg-primary hover:bg-primary-dark text-white"
            onClick={handleAddToCart}
            disabled={addToCartMutation.isPending}
            data-testid={`button-add-cart-${product.id}`}
          >
            {addToCartMutation.isPending ? "Adding..." : "Add to Cart"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}