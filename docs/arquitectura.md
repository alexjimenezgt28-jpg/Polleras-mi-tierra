# Diagramas de arquitectura

## Arquitectura de alto nivel (original)

Versión de arranque: una sola aplicación Next.js que mostraba el catálogo y guardaba las solicitudes, con base de datos y correo como pasos posteriores. La imagen siguiente es el diagrama de alto nivel enviado al profesor al inicio del semestre; el diagrama Mermaid que aparece después es su representación editable.

![Diagrama de arquitectura de alto nivel original](./arquitectura-alto-nivel-original.png)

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

La imagen `arquitectura-alto-nivel-original.png` corresponde al diagrama enviado al profesor al inicio del semestre y se conserva sin retoques como evidencia del punto de partida. El diagrama Mermaid de arriba la representa de forma editable. La diferencia principal con la versión final es que esta agrega acciones de servidor, integración de correo, control de acceso del equipo, notificaciones, consentimiento y modo ejemplo.

## Modelo de datos (ER)

Entidades del contrato Prisma 8 (`src/prisma/contract.prisma`). Las claves son `PK` (primaria), `FK` (foránea) y `UK` (única).

```mermaid
erDiagram
    USUARIO ||--o{ RESERVA : "registra"
    POLLERA ||--o{ RESERVA : "se alquila en"
    POLLERA ||--o{ BLOQUEO_POLLERA : "se bloquea"
    RESERVA ||--o| BLOQUEO_POLLERA : "aparta la fecha"
    POLLERA ||--o{ POLLERA_ACCESORIO : "ofrece"
    ACCESORIO ||--o{ POLLERA_ACCESORIO : "combina con"
    RESERVA ||--o{ CORREO_ENVIO : "genera"
    RESERVA |o--o{ CONSENTIMIENTO : "se respalda con"

    USUARIO {
        string id PK
        string nombre
        string telefono UK
        string correo UK
        string rol
        boolean activo
        datetime creadoEn
    }

    POLLERA {
        string id PK
        string nombre
        string talla
        string color
        string descripcion
        string tecnica
        string estilo
        decimal precio
        decimal precioCombo
        string imagenUrl
        boolean activa
        datetime creadoEn
    }

    ACCESORIO {
        string id PK
        string nombre
        string tipo
        decimal precio
        boolean activo
    }

    POLLERA_ACCESORIO {
        string id PK
        string polleraId FK
        string accesorioId FK
    }

    RESERVA {
        string id PK
        string clienteNombre
        string clienteTelefono
        string clienteCorreo
        date fechaReserva
        string estado
        string modalidad
        string metodoPago
        decimal depositoMonto
        datetime depositoConfirmadoEn
        string notas
        datetime creadoEn
        datetime actualizadoEn
        string polleraId FK
        string usuarioId FK
    }

    BLOQUEO_POLLERA {
        string id PK
        date fecha
        datetime creadoEn
        string polleraId FK
        string reservaId FK
    }

    CORREO_ENVIO {
        string id PK
        string tipo
        string destinatario
        string asunto
        string estado
        string error
        datetime creadoEn
        string reservaId FK
    }

    CONSENTIMIENTO {
        string id PK
        string grupoId
        string origen
        string documento
        string version
        string hash
        string correo
        string reservaId
        string ip
        string userAgent
        datetime aceptadoEn
        datetime creadoEn
    }
```

Notas:

- `BLOQUEO_POLLERA.reservaId` es único: una fecha apartada pertenece a una sola reserva.
- `CONSENTIMIENTO.reservaId` no es una foránea del contrato: enlaza de forma lógica la evidencia con la reserva y se agrupa por `grupoId`.
- Los accesorios ya existen en el modelo (`ACCESORIO`, `POLLERA_ACCESORIO`). El Look Builder usa por ahora el catálogo de `lib/look.ts`; cuando se carguen accesorios reales, `calcularLook` puede leer de esas tablas sin cambiar la interfaz.
- Las fechas se guardan como `date` para reservas y bloqueos, y como `datetime` para las marcas de auditoría.
