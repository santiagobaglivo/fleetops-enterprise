"use client";

import * as React from "react";
import {
  UserPlus,
  CheckCircle2,
  Clock,
  Upload,
  Camera,
  FileText,
  ShieldCheck,
  Truck,
  PenTool,
  GraduationCap,
  ArrowRight,
  ArrowLeft,
  Plus,
  Users,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { BarChart } from "@/components/charts/bar-chart";
import { cn } from "@/lib/utils";

const STEPS_ES = [
  { id: 1, name: "Información personal", description: "Datos básicos y contacto", status: "complete" },
  { id: 2, name: "Carga documental", description: "DNI, licencia, papeles del vehículo", status: "complete" },
  { id: 3, name: "Verificación KYC", description: "Proceso de verificación de identidad", status: "active" },
  { id: 4, name: "Asignación de vehículo", description: "Asignar vehículo disponible al conductor", status: "pending" },
  { id: 5, name: "Firma de contrato", description: "Firma digital del acuerdo de alquiler", status: "pending" },
  { id: 6, name: "Capacitación", description: "Capacitación obligatoria de onboarding", status: "pending" },
];

const PIPELINE_ES = [
  { name: "Info personal", count: 18 },
  { name: "Documentos", count: 14 },
  { name: "KYC", count: 11 },
  { name: "Asignación", count: 8 },
  { name: "Contrato", count: 6 },
  { name: "Capacitación", count: 4 },
];

const STEP_ICONS = [UserPlus, Upload, ShieldCheck, Truck, PenTool, GraduationCap];

export default function OnboardingPage() {
  const [activeStep, setActiveStep] = React.useState(3);

  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Onboarding de conductores"
        description="Wizard multi-step · KYC, documentación y digitalización de contratos."
        actions={
          <Button size="sm">
            <Plus className="h-4 w-4" /> Iniciar onboarding
          </Button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="En pipeline"
          value="61"
          subtext="En todas las etapas"
          icon={UserPlus}
          tone="primary"
        />
        <StatCard
          label="Completados (mes)"
          value="67"
          subtext="vs 54 el mes pasado"
          trend={{ value: 24 }}
          icon={CheckCircle2}
          tone="success"
          delay={0.05}
        />
        <StatCard
          label="Tiempo promedio"
          value="4,2 días"
          trend={{ value: -18, positive: true }}
          icon={Clock}
          tone="info"
          delay={0.1}
        />
        <StatCard
          label="Tasa de abandono"
          value="12%"
          subtext="En etapa KYC"
          trend={{ value: -3.2, positive: true }}
          icon={Users}
          tone="warning"
          delay={0.15}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Wizard activo · Nuevo conductor</CardTitle>
            <CardDescription>
              Postulante: <span className="font-medium text-foreground">Mateo Silva</span> · Inicio 23 mayo 2025
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="relative">
              <div className="flex justify-between mb-2">
                {STEPS_ES.map((step, idx) => {
                  const Icon = STEP_ICONS[idx];
                  const isComplete = idx < activeStep;
                  const isActive = idx === activeStep - 1;
                  return (
                    <div key={step.id} className="flex flex-col items-center flex-1">
                      <div
                        className={cn(
                          "flex h-10 w-10 items-center justify-center rounded-full border-2 z-10 bg-card transition-colors",
                          isComplete
                            ? "border-success bg-success text-success-foreground"
                            : isActive
                              ? "border-primary bg-primary text-primary-foreground shadow-glow"
                              : "border-border text-muted-foreground"
                        )}
                      >
                        {isComplete ? <CheckCircle2 className="h-5 w-5" /> : <Icon className="h-4 w-4" />}
                      </div>
                      <span
                        className={cn(
                          "mt-2 text-[10px] uppercase tracking-wider text-center",
                          isActive ? "text-foreground font-semibold" : "text-muted-foreground"
                        )}
                      >
                        {step.name}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="absolute top-5 left-0 right-0 h-0.5 bg-border -z-0">
                <div
                  className="h-full bg-success transition-all"
                  style={{
                    width: `${((activeStep - 1) / (STEPS_ES.length - 1)) * 100}%`,
                  }}
                />
              </div>
            </div>

            <Card className="bg-muted/30 border-dashed">
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <ShieldCheck className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Verificación KYC</h3>
                    <p className="text-sm text-muted-foreground">
                      Verificación de identidad mediante escaneo biométrico y análisis documental.
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Nombre legal completo</Label>
                    <Input defaultValue="Mateo Alejandro Silva Ramírez" />
                  </div>
                  <div className="space-y-2">
                    <Label>DNI</Label>
                    <Input defaultValue="35.821.443" />
                  </div>
                  <div className="space-y-2">
                    <Label>Fecha de nacimiento</Label>
                    <Input type="date" defaultValue="1992-08-14" />
                  </div>
                  <div className="space-y-2">
                    <Label>Número de licencia</Label>
                    <Input defaultValue="ARG-DL-2847910" />
                  </div>
                </div>

                <div className="mt-6 space-y-2">
                  <Label>Verificación biométrica</Label>
                  <div className="grid gap-3 md:grid-cols-3">
                    {[
                      { label: "DNI frente", icon: FileText, done: true },
                      { label: "DNI dorso", icon: FileText, done: true },
                      { label: "Selfie", icon: Camera, done: false },
                    ].map((i) => (
                      <div
                        key={i.label}
                        className={cn(
                          "rounded-lg border-2 border-dashed p-4 text-center cursor-pointer transition-colors",
                          i.done
                            ? "border-success/30 bg-success/5"
                            : "border-border hover:border-primary/50 hover:bg-primary/5"
                        )}
                      >
                        <div
                          className={cn(
                            "mx-auto flex h-10 w-10 items-center justify-center rounded-lg mb-2",
                            i.done ? "bg-success/15 text-success" : "bg-muted text-muted-foreground"
                          )}
                        >
                          {i.done ? <CheckCircle2 className="h-5 w-5" /> : <i.icon className="h-5 w-5" />}
                        </div>
                        <p className="text-sm font-medium">{i.label}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {i.done ? "Verificado" : "Click para capturar"}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex items-center justify-between">
              <Button
                variant="outline"
                disabled={activeStep === 1}
                onClick={() => setActiveStep((s) => Math.max(1, s - 1))}
              >
                <ArrowLeft className="h-4 w-4" /> Anterior
              </Button>
              <Badge variant="muted">Paso {activeStep} de {STEPS_ES.length}</Badge>
              <Button onClick={() => setActiveStep((s) => Math.min(STEPS_ES.length, s + 1))}>
                Continuar <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Distribución del pipeline</CardTitle>
            <CardDescription>Conductores por etapa</CardDescription>
          </CardHeader>
          <CardContent>
            <BarChart
              data={PIPELINE_ES}
              series={[{ key: "count", color: "hsl(var(--primary))" }]}
              layout="vertical"
              height={280}
              radius={4}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
