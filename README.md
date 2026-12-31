# app : KI-Chatbot für WonderWorld

Eine Full-Stack-Webanwendung für den Kundenservice eines fiktiven Freizeitparks. Der Chatbot beantwortet Fragen zu Eintrittspreisen, Öffnungszeiten, Attraktionen, Hotels und weiteren Parkangeboten anhand einer lokalen Wissensbasis.

## Funktionen

- Chat-Oberfläche mit Nachrichtenverlauf, Markdown-Darstellung und automatischem Scrollen
- Tippindikator, akustische Benachrichtigungen und Fehleranzeige
- Kontextbezogene Folgefragen über eine eindeutige Konversations-ID
- KI-Antworten über OpenRouter mit parkspezifischen Systemanweisungen
- Eingabevalidierung im Frontend und Backend (maximal 1.000 Zeichen)

## Screenshots

| Tippindikator während der Anfrage | Kontextbezogene Hotelpreisauskunft |
| --- | --- |
| ![Tippindikator](docs/screenshots/typing.webp) | ![Hotelpreise im Chat](docs/screenshots/hotel-chat.webp) |

## Technologie-Stack

| Bereich | Technologien |
| --- | --- |
| Frontend | React, TypeScript, Vite, Tailwind CSS, Axios, React Hook Form, React Markdown |
| Backend | Bun, Express, TypeScript, Zod |
| KI | OpenAI SDK mit OpenRouter (`openrouter/free`), Responses API |
| Entwicklung | Bun Workspaces, Concurrently, Prettier, Husky, lint-staged, Oxlint |

## Installation und Start

Voraussetzungen: [Bun](https://bun.sh/) und ein gültiger OpenRouter-API-Schlüssel.

Im Projektordner `app`:

```bash
bun install
```

Die Datei `packages/server/.env.example` als `packages/server/.env` kopieren und den eigenen Schlüssel eintragen:

```dotenv
OPENAI_API_KEY=dein_openrouter_api_key
```

Die Variable heißt im Code `OPENAI_API_KEY`, obwohl der Dienst OpenRouter verwendet. Die `.env` nicht veröffentlichen oder in Git einchecken.

```bash
bun run dev
```

Der Befehl startet Frontend und Backend gleichzeitig.

- Frontend: http://localhost:5173
- Backend: http://localhost:3000

## Projektstruktur

```text
app/
├── index.ts                    # Gemeinsamer Entwicklungsstart
├── package.json                # Bun-Workspaces
├── packages/
│   ├── client/
│   │   └── src/components/ui/chat/
│   │       ├── ChatBot.tsx
│   │       ├── ChatInput.tsx
│   │       ├── ChatMessages.tsx
│   │       └── Typingindicator.tsx
│   └── server/
│       ├── controllers/        # Validierung und Anfrageverarbeitung
│       ├── services/           # KI-Anbindung
│       ├── repositories/        # Konversationsspeicher
│       ├── prompts/             # Systemprompt und Parkinformationen
│       ├── routes.ts
│       └── .env.example
└── docs/screenshots/            # Screenshots für dieses README
```

## Funktionsweise

1. Das Frontend sendet `prompt` und `conversationId` per `POST /api/chat` an das Backend (über den Vite-Proxy).
2. Der Controller validiert die Anfrage mit Zod und lädt den bisherigen Gesprächsverlauf.
3. Der Chat-Service kombiniert den Systemprompt `chatbot.txt` mit der Wissensbasis `WonderWorld.md` und übermittelt die Nachrichten an OpenRouter.
4. Die Antwort wird als JSON (`message`) zurückgegeben und im Chat dargestellt. Der Gesprächsverlauf wird serverseitig in einer Map gehalten.

## Aktueller Umfang

Das Projekt ist ein Prototyp. Der Gesprächsverlauf ist nicht dauerhaft gespeichert und geht beim Serverneustart verloren. Die Parkinformationen sind statisch; Live-Wartezeiten, echte Buchungen und aktuelle Verfügbarkeiten sind nicht angebunden. KI-Antworten können unvollständig sein oder Fehler beinhalten. 