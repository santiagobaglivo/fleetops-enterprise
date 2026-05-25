"use client";

import {
  GraduationCap,
  Award,
  Users,
  Plus,
  Play,
  CheckCircle2,
  Star,
  Filter,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const COURSES_ES = [
  {
    id: "COR-001",
    name: "Excelencia en manejo defensivo",
    duration: "4h",
    level: "Intermedio",
    enrolled: 312,
    completed: 218,
    rating: 4.8,
    instructor: "Carlos Méndez",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&h=400&fit=crop",
  },
  {
    id: "COR-002",
    name: "Maestría en atención al cliente",
    duration: "2h",
    level: "Básico",
    enrolled: 487,
    completed: 412,
    rating: 4.9,
    instructor: "Laura Santos",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&h=400&fit=crop",
  },
  {
    id: "COR-003",
    name: "Técnicas de eficiencia de combustible",
    duration: "3h",
    level: "Intermedio",
    enrolled: 234,
    completed: 167,
    rating: 4.7,
    instructor: "Roberto Vega",
    image: "https://images.unsplash.com/photo-1571987502227-9231b837d92a?w=600&h=400&fit=crop",
  },
  {
    id: "COR-004",
    name: "Capacitación en respuesta ante emergencias",
    duration: "5h",
    level: "Avanzado",
    enrolled: 156,
    completed: 89,
    rating: 4.9,
    instructor: "Dra. Patricia Ruiz",
    image: "https://images.unsplash.com/photo-1574359411659-15573a27fd0c?w=600&h=400&fit=crop",
  },
  {
    id: "COR-005",
    name: "Mantenimiento básico del vehículo",
    duration: "3h",
    level: "Básico",
    enrolled: 398,
    completed: 318,
    rating: 4.6,
    instructor: "Miguel Torres",
    image: "https://images.unsplash.com/photo-1632823471565-1ecdf6d5e7b3?w=600&h=400&fit=crop",
  },
  {
    id: "COR-006",
    name: "Estándares de seguridad digital",
    duration: "2h",
    level: "Básico",
    enrolled: 521,
    completed: 487,
    rating: 4.8,
    instructor: "Ana Beltrán",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=400&fit=crop",
  },
];

const LEVEL_VARIANT: Record<string, "success" | "warning" | "destructive"> = {
  Básico: "success",
  Intermedio: "warning",
  Avanzado: "destructive",
};

export default function TrainingPage() {
  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Academia de capacitación"
        description="Plataforma e-learning · cursos, certificaciones y seguimiento de habilidades."
        actions={
          <>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4" /> Filtrar
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4" /> Crear curso
            </Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Cursos activos"
          value="24"
          subtext="6 agregados este trimestre"
          icon={GraduationCap}
          tone="primary"
        />
        <StatCard
          label="Inscripciones totales"
          value="2.108"
          trend={{ value: 18.4 }}
          icon={Users}
          tone="info"
          delay={0.05}
        />
        <StatCard
          label="Tasa de finalización"
          value="78%"
          subtext="Tiempo promedio: 2,4h"
          trend={{ value: 4.2 }}
          icon={CheckCircle2}
          tone="success"
          delay={0.1}
        />
        <StatCard
          label="Certificados emitidos"
          value="487"
          subtext="Este trimestre"
          trend={{ value: 12.1 }}
          icon={Award}
          tone="warning"
          delay={0.15}
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Catálogo de cursos</CardTitle>
          <CardDescription>Todos los módulos de capacitación disponibles</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {COURSES_ES.map((c) => (
              <Card
                key={c.id}
                className="overflow-hidden group hover:shadow-elevated transition-all cursor-pointer"
              >
                <div className="relative aspect-[16/10] bg-muted overflow-hidden">
                  <img
                    src={c.image}
                    alt={c.name}
                    className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3">
                    <Badge variant={LEVEL_VARIANT[c.level]} className="text-[10px]">
                      {c.level}
                    </Badge>
                  </div>
                  <div className="absolute top-3 right-3 rounded-md bg-background/80 backdrop-blur px-2 py-1 text-xs font-medium">
                    {c.duration}
                  </div>
                  <button className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-glow group-hover:scale-110 transition-transform">
                    <Play className="h-4 w-4 fill-current" />
                  </button>
                </div>
                <CardContent className="p-4 space-y-3">
                  <div>
                    <h3 className="text-sm font-semibold leading-snug">{c.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{c.instructor}</p>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Users className="h-3 w-3" /> {c.enrolled}
                    </span>
                    <span className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-warning text-warning" /> {c.rating}
                    </span>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-muted-foreground">Finalización</span>
                      <span className="font-medium">
                        {Math.round((c.completed / c.enrolled) * 100)}%
                      </span>
                    </div>
                    <Progress
                      value={(c.completed / c.enrolled) * 100}
                      className="h-1.5"
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
