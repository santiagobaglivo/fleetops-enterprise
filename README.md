# FleetOps Enterprise

Prototipo SaaS B2B premium para operaciones de flota, ciclo de vida de conductores, finanzas e inteligencia operativa.

Construido con Next.js 14 (App Router), TailwindCSS, shadcn/ui, Framer Motion, lucide-react y Recharts. Prototipo 100% frontend — sin backend, sin APIs, sin base de datos.

## Inicio rápido

```bash
npm install
npm run dev
```

Abrí <http://localhost:3000>.

## Módulos

| Módulo | Destacados |
| --- | --- |
| Centro de control | KPIs en vivo, mapa de flota, insights IA, feed de actividad, acciones rápidas |
| Flota | Dashboard, vehículos (tabla + grid + detalle), mapa en vivo, salud, mantenimiento, análisis de fallas |
| Conductores | Dashboard, listado, detalle con timeline, financiero, incidencias |
| Fidelización | Catálogo de recompensas, ranking, engagement automático, promociones, academia de capacitación |
| Operación | Centro operativo, kanban de tickets, protocolos, workflow de escalamiento |
| Finanzas | Dashboard, cobranzas con cascada de recordatorios, proyecciones con ML |
| Comercial | Comunicaciones, analítica de campañas, wizard de onboarding multi-step con KYC |
| Administración | Dashboard ejecutivo, usuarios y roles, biblioteca de reportes, registro de auditoría |

## Stack técnico

- **Framework**: Next.js 14 (App Router, RSC)
- **Estilos**: TailwindCSS 3 + variables CSS (tema light/dark)
- **Componentes**: shadcn/ui (button, card, dialog, sheet, dropdown, tabs, etc.)
- **Charts**: Recharts (area, bar, line, donut, radial, sparkline, heatmap)
- **Animaciones**: Framer Motion
- **Íconos**: lucide-react
- **Theming**: next-themes
- **Toasts**: sonner

## Estructura de carpetas

```
app/
  (app)/                ← shell con sidebar + topbar + breadcrumbs
    page.tsx            ← Centro de control
    fleet/...           ← Módulo de flota
    drivers/...
    loyalty/...
    operations/...
    finance/...
    commercial/...
    admin/...
components/
  ui/                   ← primitivos shadcn
  layout/               ← sidebar, topbar, paleta de comandos
  shared/               ← page header, stat card, empty state, mapa
  charts/               ← wrappers de charts
lib/
  mock/                 ← mock data realista de todas las entidades
  utils.ts
```

## Atajos de teclado

- `⌘K` / `Ctrl+K` — abrir paleta de comandos (búsqueda y navegación rápida)
