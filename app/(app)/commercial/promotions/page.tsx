"use client";

import Link from "next/link";
import { Tag, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/empty-state";

export default function CommercialPromotionsPage() {
  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Campañas comerciales"
        description="Gestión visual de campañas promocionales y de beneficios, con segmentación."
      />

      <Card>
        <CardContent className="p-0">
          <EmptyState
            icon={Tag}
            title="Las promociones se gestionan en el módulo de Fidelización"
            description="La creación de campañas, segmentación de beneficiarios y flujos promocionales están unificados con nuestro sistema de fidelización."
            action={
              <Button asChild>
                <Link href="/loyalty/promotions">
                  Ir a Promociones <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            }
            className="border-none rounded-none py-24"
          />
        </CardContent>
      </Card>
    </div>
  );
}
