# Diagramas de arquitectura

## Arquitectura de alto nivel (original)

Versión de arranque: una sola aplicación Next.js que mostraba el catálogo y guardaba las solicitudes, con base de datos y correo como pasos posteriores.

```mermaid
flowchart LR
    U[Clienta] --> W[App Next.js]
    E[Equipo] --> W
    W --> C[Catalogo y solicitudes]
    C --> D[(Datos)]
```

## Arquitectura de alto nivel (final)

Versión implementada. Se separan presentación, acciones, dominio, persistencia e integraciones. Existe un modo ejemplo cuando no hay base de datos.

```mermaid
flowchart TB
    subgraph Cliente
        U[Clienta]
        E[Equipo]
    end

    subgraph Aplicacion["Aplicacion Next.js 16"]
        P[Paginas App Router]
        A[Server Actions]
        R[API /api/confirmar-correo]
        L[Logica de negocio lib]
    end

    subgraph Datos
        O[Prisma 8]
        DB[(PostgreSQL)]
        MEM[Modo ejemplo en memoria]
    end

    subgraph Correo
        RES[Resend]
        MJ[Mailjet]
    end

    U --> P
    E --> P
    P --> A
    P --> R
    A --> L
    R --> L
    L --> O
    L --> MEM
    O --> DB
    L --> RES
    L --> MJ
```

## Flujo de una reserva

```mermaid
sequenceDiagram
    participant C as Clienta
    participant P as Pagina
    participant S as Server Action
    participant L as lib/reservas
    participant DB as Base de datos
    participant M as Correo

    C->>P: Envia solicitud
    P->>S: solicitarReserva
    S->>L: crearReserva
    L->>L: Valida pollera y anticipacion
    L->>DB: Guarda reserva PENDIENTE
    L-->>S: Reserva creada
    S->>M: Avisa a clienta y equipo
    S-->>P: Mensaje de resultado
    P-->>C: Confirmacion

    Note over L,DB: La fecha se aparta solo cuando el equipo confirma el deposito.
```

## Flujo de desarrollo con IA

```mermaid
flowchart LR
    H[Persona directora] -->|define objetivo| AG[Agentes de IA]
    AG --> AN[Analisis]
    AG --> BE[Backend]
    AG --> FE[Frontend]
    AG --> QA[Pruebas]
    AG --> DOC[Documentacion]
    AN --> G[Git: branches y commits]
    BE --> G
    FE --> G
    QA --> G
    DOC --> G
    G --> V{lint, tipos, pruebas}
    V -->|ok| H
    V -->|falla| AG
```

## Nota sobre la versión original

Si la arquitectura enviada al profesor al inicio del semestre tenía otro detalle, reemplaza el primer diagrama por esa versión y deja el segundo como arquitectura final. La diferencia principal es que la versión final agrega acciones de servidor, integración de correo, control de acceso del equipo y modo ejemplo.
