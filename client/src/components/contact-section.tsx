import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { InsertContact } from "@shared/schema";
import { Loader2, MapPin, Phone, Clock, Mail } from "lucide-react";

export default function ContactSection() {
  const { toast } = useToast();
  const [formData, setFormData] = useState<InsertContact>({
    name: "",
    email: "",
    subject: "Consulta General",
    message: "",
  });

  const contactMutation = useMutation({
    mutationFn: async (data: InsertContact) => {
      const res = await apiRequest("POST", "/api/contact", data);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/contacts"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/analytics"] });
      setFormData({
        name: "",
        email: "",
        subject: "Consulta General",
        message: "",
      });
      toast({
        title: "¡Mensaje enviado!",
        description: "Nos pondremos en contacto contigo pronto.",
      });
    },
    onError: () => {
      toast({
        title: "Error al enviar mensaje",
        description: "Por favor, intenta nuevamente.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    contactMutation.mutate(formData);
  };

  return (
    <section id="contacto" className="py-16 bg-brand-black text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Mantente en <span className="text-brand-orange">Contacto</span>
            </h2>
            <p className="text-gray-300">
              Suscríbete a nuestro newsletter para ofertas exclusivas y nuevos productos
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h3 className="text-xl font-bold mb-6">Envíanos un Mensaje</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="block text-sm font-medium mb-2">
                    Nombre
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-brand-gray border border-gray-600 rounded-lg focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none transition-colors text-white placeholder-gray-400"
                    placeholder="Tu nombre completo"
                    data-testid="input-contact-name"
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-brand-gray border border-gray-600 rounded-lg focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none transition-colors text-white placeholder-gray-400"
                    placeholder="tu@email.com"
                    data-testid="input-contact-email"
                  />
                </div>
                <div>
                  <Label htmlFor="subject" className="block text-sm font-medium mb-2">
                    Asunto
                  </Label>
                  <Select
                    value={formData.subject}
                    onValueChange={(value) => setFormData({ ...formData, subject: value })}
                  >
                    <SelectTrigger 
                      className="w-full px-4 py-3 bg-brand-gray border border-gray-600 rounded-lg focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none transition-colors text-white"
                      data-testid="select-contact-subject"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Consulta General">Consulta General</SelectItem>
                      <SelectItem value="Disponibilidad de Producto">Disponibilidad de Producto</SelectItem>
                      <SelectItem value="Devoluciones">Devoluciones</SelectItem>
                      <SelectItem value="Soporte Técnico">Soporte Técnico</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="message" className="block text-sm font-medium mb-2">
                    Mensaje
                  </Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={4}
                    className="w-full px-4 py-3 bg-brand-gray border border-gray-600 rounded-lg focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none transition-colors text-white placeholder-gray-400 resize-none"
                    placeholder="Escribe tu mensaje aquí..."
                    data-testid="textarea-contact-message"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={contactMutation.isPending}
                  className="w-full bg-brand-orange text-white px-6 py-3 rounded-lg font-semibold hover:bg-brand-orange-light transition-colors"
                  data-testid="button-send-message"
                >
                  {contactMutation.isPending && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  Enviar Mensaje
                </Button>
              </form>
            </div>

            {/* Store Info */}
            <div>
              <h3 className="text-xl font-bold mb-6">Información de la Tienda</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-brand-orange p-3 rounded-lg">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Ubicación</h4>
                    <p className="text-gray-300">
                      Av. Deportiva 123<br />
                      Ciudad Deportiva, CD 12345
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-brand-orange p-3 rounded-lg">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Teléfono</h4>
                    <p className="text-gray-300">+1 (555) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-brand-orange p-3 rounded-lg">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Horarios</h4>
                    <p className="text-gray-300">
                      Lunes - Viernes: 9:00 AM - 8:00 PM<br />
                      Sábados: 9:00 AM - 6:00 PM<br />
                      Domingos: 10:00 AM - 4:00 PM
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-brand-orange p-3 rounded-lg">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Email</h4>
                    <p className="text-gray-300">info@sportzone.com</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-8">
                <h4 className="font-semibold mb-4">Síguenos</h4>
                <div className="flex space-x-4">
                  <a
                    href="#"
                    className="bg-brand-gray p-3 rounded-lg hover:bg-brand-orange transition-colors"
                    data-testid="social-facebook"
                  >
                    <i className="fab fa-facebook-f text-white"></i>
                  </a>
                  <a
                    href="#"
                    className="bg-brand-gray p-3 rounded-lg hover:bg-brand-orange transition-colors"
                    data-testid="social-instagram"
                  >
                    <i className="fab fa-instagram text-white"></i>
                  </a>
                  <a
                    href="#"
                    className="bg-brand-gray p-3 rounded-lg hover:bg-brand-orange transition-colors"
                    data-testid="social-twitter"
                  >
                    <i className="fab fa-twitter text-white"></i>
                  </a>
                  <a
                    href="#"
                    className="bg-brand-gray p-3 rounded-lg hover:bg-brand-orange transition-colors"
                    data-testid="social-youtube"
                  >
                    <i className="fab fa-youtube text-white"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
