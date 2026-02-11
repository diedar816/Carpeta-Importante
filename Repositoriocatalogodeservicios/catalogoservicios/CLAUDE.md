# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a NestJS TypeScript API project called "fgn-api-docs" - a system for API inventory management for FGN (Sistema para el inventario de APIs de las FGN). The project uses Oracle database connectivity and includes Swagger documentation.

## Key Dependencies

- **Framework**: NestJS 11.x with TypeScript
- **Database**: Oracle via `oracledb` driver and TypeORM
- **Documentation**: Swagger/OpenAPI via `@nestjs/swagger`
- **HTTP Client**: Axios via `@nestjs/axios`
- **Validation**: class-validator and class-transformer
- **Health Checks**: @nestjs/terminus

## Development Commands

**Package Manager**: This project uses `pnpm`

```bash
# Install dependencies
pnpm install

# Development server with watch mode
pnpm run start:dev

# Production build
pnpm run build
pnpm run start:prod

# Debug mode
pnpm run start:debug

# Code formatting and linting
pnpm run format
pnpm run lint

# Testing
pnpm run test           # Unit tests
pnpm run test:watch     # Watch mode
pnpm run test:cov       # With coverage
pnpm run test:e2e       # End-to-end tests
pnpm run test:debug     # Debug mode
```

## Application Architecture

### Main Application Structure
- **Entry Point**: `src/main.ts` - Configures Swagger documentation at `/docs` endpoint
- **Root Module**: `src/app.module.ts` - Imports ConfigModule globally and SpoaModule
- **Port Configuration**: Uses PORT environment variable or defaults to 3000

### Module Structure
- **SPOA Module** (`src/spoa/`): Currently contains empty controller and service - likely the main business logic module for the FGN API inventory system

### Configuration
- **Environment**: Uses `@nestjs/config` with global configuration
- **TypeScript**: Targets ES2023 with decorators enabled and relaxed strict checks
- **ESLint**: Modern flat config with TypeScript, Prettier integration, and relaxed rules for `any` types
- **Jest**: Configured for unit tests in `src/` directory with coverage reporting

### Swagger Documentation
- Available at `/docs` endpoint when server is running
- Title: "Sistema para el inventario de APIs de las FGN"
- Configured with persistent authorization

## Authentication System

The API implements LDAP authentication with JWT tokens:

### Environment Variables Required
```bash
# LDAP Configuration
LDAP_URL=ldap://10.107.16.12
LDAP_BASE_DN=DC=susi,DC=pruebas
LDAP_USERNAME=usrpruebas@susi.pruebas
LDAP_PASSWORD=Fiscalia2022

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=24h
```

### Authentication Flow
1. **Login**: POST `/auth/login` with username/password → Returns JWT token
2. **Protected Routes**: All SPOA endpoints require JWT Bearer token
3. **Swagger Auth**: Use "Authorize" button in Swagger UI with Bearer token

### Authentication Architecture
- **LDAP Strategy**: Validates credentials against Active Directory
- **JWT Strategy**: Validates bearer tokens for protected routes
- **Guards**: `JwtAuthGuard` protects routes, `LdapAuthGuard` for login
- **Auth Module**: Centralized authentication with Passport.js integration

## Development Notes

- All SPOA endpoints require JWT authentication
- Uses Oracle database (ensure proper connection configuration)
- Swagger docs are automatically available at `http://localhost:3000/docs`
- Authentication is integrated into Swagger with persistent authorization