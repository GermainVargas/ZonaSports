import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Product, Contact, GalleryImage, InsertProduct } from "@shared/schema";
import { Loader2, Plus, Edit, Trash2, Upload, Eye, Mail, Package, LogOut } from "lucide-react";
import { Link } from "wouter";
import FileUpload from "@/components/ui/file-upload";

export default function AdminPage() {
  const { user, logoutMutation } = useAuth();
  const { toast } = useToast();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isProductDialogOpen, setIsProductDialogOpen] = useState(false);
  const [productForm, setProductForm] = useState<InsertProduct>({
    name: "",
    description: "",
    price: "",
    category: "",
    imageUrl: "",
    isNew: false,
    isOnSale: false,
    originalPrice: "",
  });

  // Queries
  const { data: analytics, isLoading: analyticsLoading } = useQuery<{
    totalProducts: number;
    totalVisits: number;
    todayVisits: number;
    emailCount: number;
  }>({
    queryKey: ["/api/admin/analytics"],
  });

  const { data: products = [], isLoading: productsLoading } = useQuery<Product[]>({
    queryKey: ["/api/admin/products"],
  });

  const { data: contacts = [], isLoading: contactsLoading } = useQuery<Contact[]>({
    queryKey: ["/api/admin/contacts"],
  });

  const { data: galleryImages = [], isLoading: galleryLoading } = useQuery<GalleryImage[]>({
    queryKey: ["/api/gallery"],
  });

  // Mutations
  const createProductMutation = useMutation({
    mutationFn: async (data: InsertProduct) => {
      const res = await apiRequest("POST", "/api/admin/products", data);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/products"] });
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/analytics"] });
      setIsProductDialogOpen(false);
      resetProductForm();
      toast({
        title: "Producto creado",
        description: "El producto ha sido creado exitosamente",
      });
    },
  });

  const updateProductMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertProduct> }) => {
      const res = await apiRequest("PUT", `/api/admin/products/${id}`, data);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/products"] });
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      setIsProductDialogOpen(false);
      setSelectedProduct(null);
      resetProductForm();
      toast({
        title: "Producto actualizado",
        description: "El producto ha sido actualizado exitosamente",
      });
    },
  });

  const deleteProductMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/admin/products/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/products"] });
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/analytics"] });
      toast({
        title: "Producto eliminado",
        description: "El producto ha sido eliminado exitosamente",
      });
    },
  });

  const uploadImageMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("image", file);
      const res = await fetch("/api/admin/gallery", {
        method: "POST",
        body: formData,
        credentials: "include",
      });
      if (!res.ok) throw new Error("Upload failed");
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/gallery"] });
      toast({
        title: "Imagen subida",
        description: "La imagen ha sido subida exitosamente",
      });
    },
  });

  const deleteImageMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/admin/gallery/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/gallery"] });
      toast({
        title: "Imagen eliminada",
        description: "La imagen ha sido eliminada exitosamente",
      });
    },
  });

  const resetProductForm = () => {
    setProductForm({
      name: "",
      description: "",
      price: "",
      category: "",
      imageUrl: "",
      isNew: false,
      isOnSale: false,
      originalPrice: "",
    });
  };

  const handleEditProduct = (product: Product) => {
    setSelectedProduct(product);
    setProductForm({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      imageUrl: product.imageUrl,
      isNew: product.isNew,
      isOnSale: product.isOnSale,
      originalPrice: product.originalPrice || "",
    });
    setIsProductDialogOpen(true);
  };

  const handleSaveProduct = () => {
    if (selectedProduct) {
      updateProductMutation.mutate({ id: selectedProduct.id, data: productForm });
    } else {
      createProductMutation.mutate(productForm);
    }
  };

  const handleFileUpload = (files: File[]) => {
    files.forEach(file => {
      uploadImageMutation.mutate(file);
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-brand-black text-white p-4">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2 hover:text-brand-orange transition-colors">
              <i className="fas fa-running text-2xl"></i>
              <span className="font-bold text-xl">SportZone</span>
            </Link>
            <span className="text-gray-300">|</span>
            <h1 className="text-xl font-bold">Panel de Administración</h1>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm">Bienvenido, {user?.username}</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => logoutMutation.mutate()}
              className="border-white text-white hover:bg-white hover:text-brand-black"
              data-testid="button-logout"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Cerrar Sesión
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto p-6">
        {/* Stats Cards */}
        {analyticsLoading ? (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
            {[...Array(4)].map((_, i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <div className="animate-pulse">
                    <div className="h-4 bg-gray-300 rounded w-20 mb-2"></div>
                    <div className="h-8 bg-gray-300 rounded w-16"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Productos</p>
                    <p className="text-3xl font-bold text-brand-orange" data-testid="text-total-products">
                      {analytics?.totalProducts || 0}
                    </p>
                  </div>
                  <Package className="h-8 w-8 text-brand-orange opacity-70" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Visitas Totales</p>
                    <p className="text-3xl font-bold text-gray-700" data-testid="text-total-visits">
                      {analytics?.totalVisits || 0}
                    </p>
                  </div>
                  <Eye className="h-8 w-8 text-gray-700 opacity-70" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Visitas Hoy</p>
                    <p className="text-3xl font-bold text-blue-600" data-testid="text-today-visits">
                      {analytics?.todayVisits || 0}
                    </p>
                  </div>
                  <Eye className="h-8 w-8 text-blue-600 opacity-70" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Emails</p>
                    <p className="text-3xl font-bold text-green-600" data-testid="text-email-count">
                      {analytics?.emailCount || 0}
                    </p>
                  </div>
                  <Mail className="h-8 w-8 text-green-600 opacity-70" />
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Main Content */}
        <Tabs defaultValue="products" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="products" data-testid="tab-products">Productos</TabsTrigger>
            <TabsTrigger value="gallery" data-testid="tab-gallery">Galería</TabsTrigger>
            <TabsTrigger value="emails" data-testid="tab-emails">Emails</TabsTrigger>
          </TabsList>

          {/* Products Tab */}
          <TabsContent value="products">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Gestión de Productos</CardTitle>
                  <Dialog open={isProductDialogOpen} onOpenChange={setIsProductDialogOpen}>
                    <DialogTrigger asChild>
                      <Button 
                        className="bg-brand-orange hover:bg-brand-orange-light text-white"
                        onClick={() => {
                          setSelectedProduct(null);
                          resetProductForm();
                        }}
                        data-testid="button-new-product"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Nuevo Producto
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                      <DialogHeader>
                        <DialogTitle>
                          {selectedProduct ? "Editar Producto" : "Nuevo Producto"}
                        </DialogTitle>
                        <DialogDescription>
                          {selectedProduct ? "Edita los detalles del producto" : "Agrega un nuevo producto al catálogo"}
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="name">Nombre</Label>
                          <Input
                            id="name"
                            data-testid="input-product-name"
                            value={productForm.name}
                            onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="description">Descripción</Label>
                          <Textarea
                            id="description"
                            data-testid="input-product-description"
                            value={productForm.description}
                            onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="price">Precio</Label>
                          <Input
                            id="price"
                            data-testid="input-product-price"
                            type="number"
                            step="0.01"
                            value={productForm.price}
                            onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="category">Categoría</Label>
                          <Select 
                            value={productForm.category} 
                            onValueChange={(value) => setProductForm({ ...productForm, category: value })}
                          >
                            <SelectTrigger data-testid="select-product-category">
                              <SelectValue placeholder="Selecciona una categoría" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Tenis">Tenis</SelectItem>
                              <SelectItem value="Ropa">Ropa</SelectItem>
                              <SelectItem value="Accesorios">Accesorios</SelectItem>
                              <SelectItem value="Bolsas">Bolsas</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="imageUrl">URL de Imagen</Label>
                          <Input
                            id="imageUrl"
                            data-testid="input-product-image-url"
                            value={productForm.imageUrl}
                            onChange={(e) => setProductForm({ ...productForm, imageUrl: e.target.value })}
                          />
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch
                            id="isNew"
                            data-testid="switch-product-is-new"
                            checked={productForm.isNew}
                            onCheckedChange={(checked) => setProductForm({ ...productForm, isNew: checked })}
                          />
                          <Label htmlFor="isNew">Producto Nuevo</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch
                            id="isOnSale"
                            data-testid="switch-product-is-on-sale"
                            checked={productForm.isOnSale}
                            onCheckedChange={(checked) => setProductForm({ ...productForm, isOnSale: checked })}
                          />
                          <Label htmlFor="isOnSale">En Oferta</Label>
                        </div>
                        {productForm.isOnSale && (
                          <div>
                            <Label htmlFor="originalPrice">Precio Original</Label>
                            <Input
                              id="originalPrice"
                              data-testid="input-product-original-price"
                              type="number"
                              step="0.01"
                              value={productForm.originalPrice || ""}
                              onChange={(e) => setProductForm({ ...productForm, originalPrice: e.target.value })}
                            />
                          </div>
                        )}
                        <Button
                          onClick={handleSaveProduct}
                          className="w-full bg-brand-orange hover:bg-brand-orange-light text-white"
                          disabled={createProductMutation.isPending || updateProductMutation.isPending}
                          data-testid="button-save-product"
                        >
                          {(createProductMutation.isPending || updateProductMutation.isPending) && (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          )}
                          {selectedProduct ? "Actualizar" : "Crear"} Producto
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                {productsLoading ? (
                  <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="animate-pulse">
                        <div className="h-16 bg-gray-200 rounded"></div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Producto</TableHead>
                        <TableHead>Categoría</TableHead>
                        <TableHead>Precio</TableHead>
                        <TableHead>Estado</TableHead>
                        <TableHead>Acciones</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {products.map((product) => (
                        <TableRow key={product.id}>
                          <TableCell>
                            <div className="flex items-center space-x-3">
                              <img
                                src={product.imageUrl}
                                alt={product.name}
                                className="w-12 h-12 rounded object-cover"
                              />
                              <span className="font-medium" data-testid={`text-product-name-${product.id}`}>
                                {product.name}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell data-testid={`text-product-category-${product.id}`}>
                            {product.category}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <span className="font-semibold text-brand-orange" data-testid={`text-product-price-${product.id}`}>
                                ${product.price}
                              </span>
                              {product.isOnSale && product.originalPrice && (
                                <span className="text-gray-400 line-through text-sm">
                                  ${product.originalPrice}
                                </span>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex space-x-1">
                              {product.isNew && (
                                <Badge className="bg-brand-orange text-white">NUEVO</Badge>
                              )}
                              {product.isOnSale && (
                                <Badge variant="destructive">OFERTA</Badge>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex space-x-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleEditProduct(product)}
                                data-testid={`button-edit-product-${product.id}`}
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => deleteProductMutation.mutate(product.id)}
                                className="text-red-600 hover:text-red-800"
                                data-testid={`button-delete-product-${product.id}`}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Gallery Tab */}
          <TabsContent value="gallery">
            <Card>
              <CardHeader>
                <CardTitle>Gestión de Galería</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <FileUpload onFileUpload={handleFileUpload} />
                  
                  {galleryLoading ? (
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                      {[...Array(6)].map((_, i) => (
                        <div key={i} className="animate-pulse">
                          <div className="h-24 bg-gray-200 rounded-lg"></div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                      {galleryImages.map((image) => (
                        <div key={image.id} className="relative group">
                          <img
                            src={image.url}
                            alt={image.filename}
                            className="w-full h-24 object-cover rounded-lg"
                          />
                          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all rounded-lg flex items-center justify-center">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => deleteImageMutation.mutate(image.id)}
                              className="text-white opacity-0 group-hover:opacity-100 transition-opacity"
                              data-testid={`button-delete-image-${image.id}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Emails Tab */}
          <TabsContent value="emails">
            <Card>
              <CardHeader>
                <CardTitle>Emails Recibidos</CardTitle>
              </CardHeader>
              <CardContent>
                {contactsLoading ? (
                  <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="animate-pulse">
                        <div className="h-20 bg-gray-200 rounded"></div>
                      </div>
                    ))}
                  </div>
                ) : contacts.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    No hay emails recibidos aún
                  </div>
                ) : (
                  <div className="space-y-4">
                    {contacts.map((contact) => (
                      <div key={contact.id} className="border rounded-lg p-4 hover:bg-gray-50">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <p className="font-medium text-gray-900" data-testid={`text-contact-name-${contact.id}`}>
                              {contact.name}
                            </p>
                            <p className="text-sm text-gray-600" data-testid={`text-contact-email-${contact.id}`}>
                              {contact.email}
                            </p>
                          </div>
                          <span className="text-xs text-gray-400">
                            {new Date(contact.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-gray-700 mb-1" data-testid={`text-contact-subject-${contact.id}`}>
                          {contact.subject}
                        </p>
                        <p className="text-sm text-gray-600" data-testid={`text-contact-message-${contact.id}`}>
                          {contact.message}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
