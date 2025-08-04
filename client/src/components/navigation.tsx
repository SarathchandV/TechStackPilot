import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Search, Bell, User } from "lucide-react";

interface NavigationProps {
  cartItemCount: number;
  onCartClick: () => void;
}

export default function Navigation({ cartItemCount, onCartClick }: NavigationProps) {
  const { user } = useAuth();

  return (
    <header className="bg-white shadow-material-1 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <ShoppingCart className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-medium text-gray-900" data-testid="text-brand-name">FoodVendor Pro</span>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-lg mx-8 hidden md:block">
            <div className="relative">
              <Input
                type="search"
                placeholder="Search products, vendors, categories..."
                className="pl-10"
                data-testid="input-global-search"
              />
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            </div>
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            {/* Cart */}
            <Button 
              variant="ghost" 
              size="sm" 
              className="relative p-2"
              onClick={onCartClick}
              data-testid="button-cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartItemCount > 0 && (
                <Badge 
                  className="absolute -top-1 -right-1 bg-accent text-white text-xs h-5 w-5 flex items-center justify-center rounded-full p-0"
                  data-testid="badge-cart-count"
                >
                  {cartItemCount}
                </Badge>
              )}
            </Button>

            {/* Notifications */}
            <Button variant="ghost" size="sm" className="relative p-2" data-testid="button-notifications">
              <Bell className="w-5 h-5" />
              <div className="absolute -top-1 -right-1 bg-red-500 w-3 h-3 rounded-full"></div>
            </Button>

            {/* User Profile */}
            <div className="flex items-center space-x-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-gray-900" data-testid="text-user-name">
                  {user && typeof user === 'object' && 'firstName' in user && 'lastName' in user && user.firstName && user.lastName 
                    ? `${user.firstName} ${user.lastName}` 
                    : user && typeof user === 'object' && 'email' in user && user.email || 'User'
                  }
                </p>
                <p className="text-xs text-gray-500" data-testid="text-user-role">
                  {user && typeof user === 'object' && 'role' in user && user.role === 'restaurant_owner' ? 'Restaurant Owner' : 
                   user && typeof user === 'object' && 'role' in user && user.role === 'vendor' ? 'Vendor' : 
                   user && typeof user === 'object' && 'role' in user && user.role === 'admin' ? 'Admin' : 'User'}
                </p>
              </div>
              {user && typeof user === 'object' && 'profileImageUrl' in user && user.profileImageUrl ? (
                <img 
                  src={user.profileImageUrl as string} 
                  alt="User Profile" 
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-primary"
                  data-testid="img-user-avatar"
                />
              ) : (
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-gray-600" />
                </div>
              )}
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => window.location.href = '/api/logout'}
                data-testid="button-logout"
              >
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}