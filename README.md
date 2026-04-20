# 🌐 CEUAMI - Gestión Académica & Administrativa

[![Next.js](https://img.shields.io/badge/Next.js-15+-black.svg)](https://nextjs.org/)
[![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748.svg)](https://www.prisma.io/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4+-38B2AC.svg)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**CEUAMI** es una plataforma web moderna diseñada para la gestión académica y administrativa. Construida sobre el ecosistema de Next.js, ofrece una interfaz fluida, segura y altamente escalable para el manejo de usuarios, registros y procesos institucionales.

---

## 🎯 Características Principales

- 🔐 **Autenticación Robusta**: Implementación de Next-Auth con soporte para roles y sesiones seguras.
- 🗄️ **Base de Datos Tipada**: Uso de Prisma ORM para consultas seguras y migraciones eficientes.
- 🎨 **Diseño Responsivo**: Interfaz construida con Tailwind CSS y componentes de Radix UI (Shadcn/ui).
- ⚡ **Rendimiento Optimizada**: Aprovechamiento de Server Components y Server Actions para una experiencia de usuario rápida.
- 📊 **Panel de Administración**: Gestión intuitiva de datos con validación de formularios mediante Zod y React Hook Form.

---

## 🚀 Tecnologías Utilizadas

- **Frontend**: Next.js 15, React 19, Framer Motion.
- **Backend**: Next.js API Routes, Server Actions.
- **Base de Datos**: MySQL / PostgreSQL (vía Prisma).
- **Estilos**: Tailwind CSS, Shadcn/ui, Lucide Icons.
- **Seguridad**: NextAuth, Bcryptjs.

---

## 🛠️ Instalación y Configuración

### 1. Clonar el repositorio
```bash
git clone https://github.com/Pozos-Castillo-Yael-Elihu/CEUAMI.git
cd CEUAMI
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar variables de entorno
Copia el archivo de ejemplo y configura tu base de datos y secretos:
```bash
cp .env.example .env
```
Edita `.env` con tus credenciales.

### 4. Preparar la Base de Datos
Genera el cliente de Prisma y aplica las migraciones:
```bash
npx prisma generate
npx prisma db push
```

### 5. Ejecutar en modo desarrollo
```bash
npm run dev
```

---

## 👨‍💻 Autor

**Yael Elihu Pozos Castillo (YoyobubuXD)**
- 🐱 GitHub: [@Pozos-Castillo-Yael-Elihu](https://github.com/Pozos-Castillo-Yael-Elihu)
