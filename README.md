# 🍔 BOYCOTT — Smash Burgers Landing Page

Landing page editorial de alto impacto diseñada para **BOYCOTT Smash Burgers** (Miraflores, Lima). Construida con **Next.js 16**, **React 19**, **Tailwind CSS v4** y coreografía avanzada de scroll con **GSAP + ScrollTrigger**.

🔗 **Demo en vivo:** [https://boycott-smash-burger.vercel.app/](https://boycott-smash-burger.vercel.app/)

---

## 📸 Vista Previa

![BOYCOTT Smash Burgers Preview](./public/images/preview.png)

---

## ✨ Características Principales

* **Hero Cinematográfico con Parallax Dual:** Desplazamiento diferencial entre el fondo multimedia (`0.5x`) y el bloque tipográfico (`1.4x`), incluyendo detección matemática de colisión que empuja la barra de navegación fija al alcanzar un umbral de `20px`.
* **El Ritual (Coreografía Escalonada):** Revelado enmascarado (`clip-path`) sincronizado con el scroll y cuadrícula asimétrica de 3 pasos con entrada curva de numeración (`01`, `02`, `03`) y apertura tipo persiana.
* **Mazo Interactivo de 7 Cartas 3D (`MenuDeckSection`):**
  * **Escritorio (`>= 768px`):** Mazo fijado (`pin: true`) que se despliega en arco ovalado, voltea cada tarjeta en `180deg` (`backface-visibility: hidden`) de izquierda a derecha y responde con elevación en *hover*.
  * **Móvil (`< 768px`):** Adaptación editorial a listado vertical de alto contraste para lectura cómoda en pantallas táctiles.
* **Máscara Tipográfica con Zoom Infinito (`VideoMaskSection`):** Recorte vectorial SVG que escala continuamente a través de las letras hasta revelar el producto, rotando `-90deg` en dispositivos móviles para aprovechar la altura vertical.
* **Métricas Animadas & Carrusel Cruzado:** Contadores dinámicos desde `0` con telón interactivo en *hover*, seguidos de una doble fila de testimonios desplazándose en direcciones opuestas (listado vertical en móvil).
* **Cierre Editorial & Footer en Ola:** Tipografía superpuesta (`TENÉS HAMBRE. LO SABEMOS.`), mockup de smartphone inclinado y footer monumental con revelado escalonado letra por letra.

---

## ⚡ Optimización de Rendimiento y Multimedia

* **Componente `ResponsiveMedia` con `useSyncExternalStore`:** Evita renderizados en cascada y errores de hidratación SSR. En escritorio reproduce loops `.mp4` optimizados (`H.264`, sin pista de audio, `faststart`), mientras que en móviles renderiza fotografías verticales recortadas (`9:16` y `4:5`) mediante `next/image` para ahorrar datos móviles y mantener los 60 FPS.
* **Tipografía Nativa (`next/font`):** Carga optimizada sin *layout shift* de **Anton** (títulos display) y **Plus Jakarta Sans** (cuerpo y UI).

---

## 🛠️ Stack Tecnológico

* **Framework:** Next.js 16.5 (App Router + Turbopack)
* **UI & Estado:** React 19.3 + TypeScript 5
* **Estilos:** Tailwind CSS v4.3 (`@tailwindcss/turbopack`)
* **Animaciones:** GSAP 3.15 (`ScrollTrigger` + `gsap.matchMedia()`)
* **Despliegue:** Vercel

---

## 📂 Estructura del Proyecto

```text
├── app/
│   ├── globals.css          # Variables de marca (@theme) y utilidades 3D/clip-path
│   ├── icon.tsx             # Favicon dinámico generado con next/og
│   ├── layout.tsx           # Configuración de fuentes (Anton & Plus Jakarta Sans)
│   └── page.tsx             # Ensamblaje principal de secciones
├── components/
│   ├── sections/            # Secciones modulares con GSAP context
│   │   ├── HeroSection.tsx
│   │   ├── RitualSection.tsx
│   │   ├── MenuDeckSection.tsx
│   │   ├── VideoMaskSection.tsx
│   │   ├── StatsBarSection.tsx
│   │   ├── ReviewsSection.tsx
│   │   ├── LocationCtaSection.tsx
│   │   └── FooterSection.tsx
│   └── ui/                  # Componentes reutilizables
│       ├── Button.tsx
│       └── ResponsiveMedia.tsx
├── data/
│   └── landingData.ts       # Datos tipados del menú y reseñas
└── public/
    ├── images/              # Imágenes verticales optimizadas para móvil y preview
    └── videos/              # Loops MP4 comprimidos para escritorio
```

---

## 🚀 Instalación y Uso Local

1. **Clona el repositorio:**
   ```bash
   git clone https://github.com
   cd boycott-smash-burger
   ```

2. **Instala las dependencias:**
   ```bash
   npm install
   ```

3. **Inicia el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

4. Abre [http://localhost:3000](http://localhost:3000) en tu navegador.
