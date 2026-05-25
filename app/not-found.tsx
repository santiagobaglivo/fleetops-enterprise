import Link from "next/link";
import { Truck, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-mesh px-6">
      <div className="text-center max-w-md">
        <div className="relative inline-block">
          <div className="absolute inset-0 rounded-2xl bg-primary/20 blur-2xl" />
          <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-info shadow-glow">
            <Truck className="h-10 w-10 text-white" />
          </div>
        </div>
        <h1 className="mt-6 text-6xl font-bold text-gradient">404</h1>
        <h2 className="mt-2 text-xl font-semibold">Página no encontrada</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          La página que estás buscando fue movida o todavía no existe.
        </p>
        <Button asChild className="mt-6">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" /> Volver al Centro de control
          </Link>
        </Button>
      </div>
    </div>
  );
}
