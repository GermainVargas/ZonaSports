import { Button } from "./ui/button";

export default function HeroSection() {
  const scrollToProducts = () => {
    const element = document.getElementById("productos");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToContact = () => {
    const element = document.getElementById("contacto");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="inicio" className="relative h-96 md:h-screen">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')",
        }}
      ></div>
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>

      <div className="relative container mx-auto px-4 h-full flex items-center">
        <div className="text-white max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Viste tu{" "}
            <span className="text-brand-orange">Pasión</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200">
            Los mejores productos deportivos para atletas de élite
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <Button
              onClick={scrollToProducts}
              className="bg-brand-orange text-white px-8 py-3 rounded-lg font-semibold hover:bg-brand-orange-light transition-colors"
              data-testid="button-ver-productos"
            >
              Ver Productos
            </Button>
            <Button
              variant="outline"
              onClick={scrollToContact}
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-brand-black transition-colors"
              data-testid="button-conoce-mas"
            >
              Conoce Más
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
