# Bitakora

Prototipo construido con Next.js (App Router), pensado para escalar.

## Stack

- **Framework**: Next.js 16 + TypeScript
- **UI**: Tailwind CSS + [shadcn](https://ui.shadcn.com) + [ReactBits](https://reactbits.dev) (instalado vía `npx shadcn add @react-bits/<Componente>`)
- **Animación / transiciones**: GSAP + [next-transition-router](https://github.com/ismamz/next-transition-router)
- **Almacenamiento**: Cloudflare R2 (S3-compatible, vía `@aws-sdk/client-s3`)

## Estructura

```
src/
  app/                # rutas (App Router)
  components/
    ui/                # componentes shadcn
    transition/        # provider de transición de página (GSAP)
  lib/                 # utilidades y clientes (R2, etc.)
  config/              # configuración estática del sitio
```

## Desarrollo

```bash
npm run dev
```

## Agregar componentes de ReactBits

```bash
npx shadcn@latest add "@react-bits/<Componente>-TS-TW"
```

## Cloudflare R2

Copia `.env.example` a `.env.local` y completa las credenciales:

```
R2_ACCOUNT_ID=
R2_ACCESS_KEY_ID=
R2_SECRET_ACCESS_KEY=
R2_BUCKET_NAME=
```

Helpers disponibles en `src/lib/r2-storage.ts` (`uploadObject`, `deleteObject`, `getSignedDownloadUrl`).
