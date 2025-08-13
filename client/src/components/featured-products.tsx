import { useQuery } from "@tanstack/react-query";
import { Product } from "@shared/schema";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Skeleton } from "./ui/skeleton";

export default function FeaturedProducts() {
  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  if (isLoading) {
    return (
      <section id="productos" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-black mb-4">
              Productos Destacados
            </h2>
            <p className="text-gray-600">Los más vendidos y nuevos lanzamientos</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden">
                <Skeleton className="w-full h-64" />
                <div className="p-6">
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-full mb-3" />
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-8 w-20" />
                    <Skeleton className="h-10 w-20" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="productos" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-black mb-4">
            Productos Destacados
          </h2>
          <p className="text-gray-600">Los más vendidos y nuevos lanzamientos</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.slice(0, 8).map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-xl transition-shadow duration-300"
              data-testid={`product-card-${product.id}`}
            >
              <div className="relative">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  {product.isNew && (
                    <Badge className="bg-brand-orange text-white mb-2">
                      NUEVO
                    </Badge>
                  )}
                  {product.isOnSale && (
                    <Badge variant="destructive">OFERTA</Badge>
                  )}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg text-brand-black mb-2" data-testid={`product-name-${product.id}`}>
                  {product.name}
                </h3>
                <p className="text-gray-600 text-sm mb-3" data-testid={`product-description-${product.id}`}>
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-brand-orange" data-testid={`product-price-${product.id}`}>
                      ${product.price}
                    </span>
                    {product.isOnSale && product.originalPrice && (
                      <span className="text-gray-400 line-through text-sm">
                        ${product.originalPrice}
                      </span>
                    )}
                  </div>
                  <Button
                    className="bg-brand-black text-white hover:bg-brand-gray transition-colors text-sm font-semibold"
                    data-testid={`button-buy-${product.id}`}
                  >
                    Comprar
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {products.length > 8 && (
          <div className="text-center mt-12">
            <Button
              className="bg-brand-orange text-white px-8 py-3 rounded-lg font-semibold hover:bg-brand-orange-light transition-colors"
              data-testid="button-ver-todos"
            >
              Ver Todos los Productos
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
