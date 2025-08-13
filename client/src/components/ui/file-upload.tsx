import { useState, useRef } from "react";
import { Button } from "./button";
import { Upload } from "lucide-react";

interface FileUploadProps {
  onFileUpload: (files: File[]) => void;
  multiple?: boolean;
  accept?: string;
}

export default function FileUpload({
  onFileUpload,
  multiple = true,
  accept = "image/*"
}: FileUploadProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      onFileUpload(files);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      onFileUpload(files);
    }
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  return (
    <div>
      <div className="flex justify-end mb-4">
        <Button
          onClick={openFileDialog}
          className="bg-brand-orange hover:bg-brand-orange-light text-white"
          data-testid="button-upload-images"
        >
          <Upload className="w-4 h-4 mr-2" />
          Subir Imágenes
        </Button>
      </div>
      
      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          isDragOver
            ? "border-brand-orange bg-orange-50"
            : "border-gray-300 hover:border-brand-orange"
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={openFileDialog}
        data-testid="file-upload-zone"
      >
        <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
        <p className="text-gray-500 mb-2">
          Arrastra y suelta imágenes aquí o haz clic para seleccionar
        </p>
        <p className="text-sm text-gray-400">
          Formatos soportados: JPG, PNG, GIF (máx. 5MB)
        </p>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={handleFileSelect}
        className="hidden"
        data-testid="file-input"
      />
    </div>
  );
}
