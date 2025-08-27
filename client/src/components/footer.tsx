import { useQuery } from "@tanstack/react-query";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { useState } from "react";
import { Eye, Send } from "lucide-react";

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");

  const { data: analytics } = useQuery<{ totalVisits: number }>({
    queryKey: ["/api/analytics/visits"],
  });

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Newsletter functionality would be implemented here
    setNewsletterEmail("");
  };

  return (
    <footer className="bg-brand-gray text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <i className="fas fa-running text-brand-orange text-2xl"></i>
              <span className="text-white font-bold text-xl">VAGO SPORTS</span>
            </div>
            <p className="text-gray-300 mb-4">
              Tu tienda deportiva de confianza con los mejores productos para atletas de todos los niveles.
            </p>
            <div className="flex items-center text-sm text-gray-400">
              <Eye className="w-4 h-4 mr-2" />
              <span data-testid="footer-visit-counter">
                {analytics?.totalVisits?.toLocaleString() || "0"}
              </span>{" "}
              visitantes este mes
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Productos</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="hover:text-brand-orange transition-colors" data-testid="footer-link-tenis">
                  Tenis
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-orange transition-colors" data-testid="footer-link-ropa">
                  Ropa Deportiva
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-orange transition-colors" data-testid="footer-link-accesorios">
                  Accesorios
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-orange transition-colors" data-testid="footer-link-bolsas">
                  Bolsas
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Soporte</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="hover:text-brand-orange transition-colors" data-testid="footer-link-ayuda">
                  Ayuda
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-orange transition-colors" data-testid="footer-link-devoluciones">
                  Devoluciones
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-orange transition-colors" data-testid="footer-link-envios">
                  Envíos
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-orange transition-colors" data-testid="footer-link-garantias">
                  Garantías
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Newsletter</h4>
            <p className="text-gray-300 mb-4 text-sm">
              Recibe ofertas exclusivas y novedades
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex">
              <Input
                type="email"
                placeholder="Tu email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="flex-1 px-3 py-2 bg-brand-black border border-gray-600 rounded-l-lg focus:border-brand-orange outline-none text-white text-sm"
                data-testid="input-newsletter"
              />
              <Button
                type="submit"
                className="bg-brand-orange px-4 py-2 rounded-r-lg hover:bg-brand-orange-light transition-colors"
                data-testid="button-newsletter"
              >
                <Send className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-300 text-sm">
            &copy; 2024 VAGO SPORT. Todos los derechos reservados.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a
              href="#"
              className="text-gray-300 hover:text-brand-orange transition-colors text-sm"
              data-testid="footer-link-terminos"
            >
              Términos
            </a>
            <a
              href="#"
              className="text-gray-300 hover:text-brand-orange transition-colors text-sm"
              data-testid="footer-link-privacidad"
            >
              Privacidad
            </a>
            <a
              href="#"
              className="text-gray-300 hover:text-brand-orange transition-colors text-sm"
              data-testid="footer-link-cookies"
            >
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
