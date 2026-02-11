# 📋 Sistema de Inventario de APIs - FGN
## Primera Visita Diego Darío Pérez Galindo  
# catalogoServicios

<p align="center">

  <img src="https://nestjs.com/img/logo-small.svg
  > **Una solución moderna para gestionar y documentar el inventario de APIs de la Fiscalía General de la Nación**

[![NestJS](https://img.shields.io/badge/Built%20with-NestJS-red.svg)](https://nestjs.com/)
[![TypeScript](https://img.shields.io/badge/Language-TypeScript-blue.svg)](https://www.typescriptlang.org/)
[![JWT](https://img.shields.io/badge/Auth-JWT-green.svg)](https://jwt.io/)
[![LDAP](https://img.shields.io/badge/Auth-LDAP-orange.svg)](https://ldap.com/)

## 🎯 Descripción del Proyecto

Este sistema fue diseñado para centralizar y gestionar el inventario completo de APIs de la Fiscalía General de la Nación (FGN). Proporciona una plataforma segura y robusta que permite a los equipos de desarrollo y arquitectura mantener un control detallado de todos los servicios y endpoints disponibles en la organización.

### ✨ Características Principales

- 🔐 **Autenticación LDAP/Active Directory** - Integración con el sistema de autenticación corporativo
- 🎫 **Tokens JWT** - Manejo seguro de sesiones con tokens de larga duración
- 📖 **Documentación Swagger** - API completamente documentada y probable en tiempo real
- 🏢 **Integración Oracle** - Conexión nativa con bases de datos Oracle corporativas
- 🛡️ **Seguridad Empresarial** - Cumple con los estándares de seguridad de la FGN
- 🌐 **API RESTful** - Arquitectura moderna y escalable

## 🚀 Inicio Rápido

### Prerrequisitos

Asegúrate de tener instalado:
- **Node.js** (versión 18 o superior)
- **pnpm** (gestor de paquetes recomendado)
- **Acceso a la red corporativa** (para LDAP)

### Instalación

1. **Clona el repositorio**
   ```bash
   git clone [repository-url]
   cd catalogoservicios
   ```

2. **Instala las dependencias**
   ```bash
   pnpm install
   ```

3. **Configura las variables de entorno**
   ```bash
   cp .env.example .env
   # Edita el archivo .env con la configuración correspondiente
   ```

4. **Inicia el servidor de desarrollo**
   ```bash
   pnpm run start:dev
   ```

5. **¡Listo!** 🎉
   - **API**: http://localhost:3000
   - **Documentación Swagger**: http://localhost:3000/docs

## 🔑 Autenticación

### Cómo usar la API

1. **Obtén tu token JWT**
   ```bash
   POST /auth/login
   {
     "username": "tu.usuario",
     "password": "tu.contraseña"
   }
   ```

2. **Usa el token en Swagger**
   - Ve a http://localhost:3000/docs
   - Haz clic en el botón "🔒 Authorize"
   - Pega tu token JWT
   - ¡Ya puedes probar todos los endpoints!

3. **O úsalo con curl/Postman**
   ```bash
   curl -H "Authorization: Bearer tu-jwt-token" \
        http://localhost:3000/spoa
   ```

## 🛠️ Scripts Disponibles

```bash
# Desarrollo
pnpm run start:dev        # Inicia con recarga automática
pnpm run start:debug      # Inicia en modo debug

# Producción
pnpm run build           # Compila el proyecto
pnpm run start:prod      # Inicia en modo producción

# Calidad de código
pnpm run lint            # Analiza el código
pnpm run format          # Formatea el código

# Testing
pnpm run test            # Tests unitarios
pnpm run test:e2e        # Tests end-to-end
pnpm run test:cov        # Tests con cobertura
```

## 🏗️ Arquitectura

```
src/
├── auth/                # 🔐 Módulo de autenticación
│   ├── strategies/      # Estrategias Passport (LDAP, JWT)
│   ├── guards/          # Guards de protección
│   └── dto/             # DTOs de autenticación
├── spoa/                # 📊 Módulo principal SPOA
├── common/              # 🔧 Utilidades compartidas
└── main.ts             # 🚀 Punto de entrada
```

## 🤝 Equipo de Desarrollo

Este proyecto es desarrollado y mantenido por el equipo de Desarrollo de la FGN, con el objetivo de modernizar y centralizar la gestión de APIs corporativas.

### Contribuir al Proyecto

1. Crea una rama para tu feature: `git checkout -b feature/nueva-funcionalidad`
2. Realiza tus cambios siguiendo las convenciones del proyecto
3. Ejecuta las pruebas: `pnpm run test`
4. Envía un pull request con una descripción detallada

## 📝 Notas Técnicas

- **Framework**: NestJS 11.x con TypeScript
- **Base de datos**: Oracle con TypeORM
- **Autenticación**: Passport.js con estrategias LDAP y JWT
- **Documentación**: OpenAPI 3.0 (Swagger)
- **Validación**: class-validator y class-transformer

## 🔒 Seguridad

- Todas las rutas están protegidas con JWT
- Integración con Active Directory corporativo
- Validación de entrada en todos los endpoints
- Headers de seguridad configurados
- Logs de auditoría automáticos

## 📞 Soporte

Para soporte técnico o consultas sobre el proyecto:
- **Issues**: Utiliza el sistema de issues de Git para reportar problemas
- **Documentación**: La documentación completa está disponible en `/docs`

---

*Desarrollado con 💚 para la Fiscalía General de la Nación*
