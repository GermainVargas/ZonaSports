import { useState } from "react";
import { Link } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { useQuery } from "@tanstack/react-query";
import { Button } from "./ui/button";
import { Menu, X, Eye } from "lucide-react";

export default function Navbar() {
  const { user } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { data: analytics } = useQuery<{ totalVisits: number }>({
    queryKey: ["/api/analytics/visits"],
  });

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="bg-brand-black shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <i className="fas fa-running text-brand-orange text-2xl"></i>
            <span className="text-white font-bold text-xl">VAGO SPORTS</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("inicio")}
              className="text-white hover:text-brand-orange transition-colors"
              data-testid="nav-inicio"
            >
              Inicio
            </button>
            <button
              onClick={() => scrollToSection("productos")}
              className="text-white hover:text-brand-orange transition-colors"
              data-testid="nav-productos"
            >
              Productos
            </button>
            <button
              onClick={() => scrollToSection("contacto")}
              className="text-white hover:text-brand-orange transition-colors"
              data-testid="nav-contacto"
            >
              Contacto
            </button>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center text-white text-sm">
              <Eye className="w-4 h-4 mr-1" />
              <span data-testid="visit-counter">
                {analytics?.totalVisits?.toLocaleString() || "0"}
              </span>{" "}
              visitas
            </div>

            {user?.isAdmin ? (
              <Link href="/admin">
                <Button
                  size="sm"
                  className="bg-brand-orange hover:bg-brand-orange-light text-white"
                  data-testid="button-admin"
                >
                  Admin
                </Button>
              </Link>
            ) : (
              <Link href="/auth">
                <Button
                  size="sm"
                  className="bg-brand-orange hover:bg-brand-orange-light text-white"
                  data-testid="button-login"
                >
                  Iniciar Sesión
                </Button>
              </Link>
            )}

            {/* Mobile menu button */}
            <button
              className="text-white md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-700">
            <nav className="flex flex-col space-y-2">
              <button
                onClick={() => scrollToSection("inicio")}
                className="text-white hover:text-brand-orange transition-colors py-2 text-left"
                data-testid="mobile-nav-inicio"
              >
                Inicio
              </button>
              <button
                onClick={() => scrollToSection("productos")}
                className="text-white hover:text-brand-orange transition-colors py-2 text-left"
                data-testid="mobile-nav-productos"
              >
                Productos
              </button>
              <button
                onClick={() => scrollToSection("contacto")}
                className="text-white hover:text-brand-orange transition-colors py-2 text-left"
                data-testid="mobile-nav-contacto"
              >
                Contacto
              </button>
              <div className="flex items-center text-white text-sm py-2">
                <Eye className="w-4 h-4 mr-1" />
                <span>{analytics?.totalVisits?.toLocaleString() || "0"}</span>{" "}
                visitas
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
