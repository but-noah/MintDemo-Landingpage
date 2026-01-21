# Product Requirements Document (PRD)

# Agency AI Platform MVP

**Version:** 1.0  
**Datum:** Januar 2026  
**Status:** Draft for Development  
**Zielgruppe:** Claude Code + Development Team

---

## Inhaltsverzeichnis

1. [Executive Summary](#1-executive-summary)
2. [Produktvision \& Ziele](#2-produktvision--ziele)
3. [User Personas](#3-user-personas)
4. [User Stories \& Acceptance Criteria](#4-user-stories--acceptance-criteria)
5. [Funktionale Anforderungen](#5-funktionale-anforderungen)
6. [Nicht-funktionale Anforderungen](#6-nicht-funktionale-anforderungen)
7. [Technische Architektur](#7-technische-architektur)
8. [Datenmodell](#8-datenmodell)
9. [API-Spezifikationen](#9-api-spezifikationen)
10. [UI/UX Anforderungen](#10-uiux-anforderungen)
11. [Sicherheit \& Compliance](#11-sicherheit--compliance)
12. [MVP-Phasen \& Timeline](#12-mvp-phasen--timeline)
13. [Erfolgskriterien](#13-erfolgskriterien)
14. [Appendix](#14-appendix)

---

## 1\. Executive Summary

### 1.1 Produktbeschreibung

Die **Agency AI Platform** ist eine White-Label SaaS-Lösung, die Web- und Marketing-Agenturen ermöglicht, AI Chat Agents an ihre Kunden zu verkaufen – ohne technisches Know-how, ohne eigene Entwicklung.

### 1.2 Core Value Proposition

> "URL eingeben → AI Agent in 60 Sekunden → Live-Demo auf Kunden-Website → Deal abschließen"

### 1.3 Unique Selling Points (USPs)

| # | USP | Beschreibung |
|---|-----|--------------|
| 1 | \*\*URL → Agent in 60 Sek\*\* | Automatisches Website-Scraping, Content-Extraction, Embedding-Generierung |
| 2 | \*\*Live-Preview\*\* | Widget-Vorschau auf der echten Kunden-Website |
| 3 | \*\*Shareable Demo Link\*\* | Direkt teilbarer Link für Sales-Gespräche |
| 4 | \*\*White-Label Client Portal\*\* | Eigenes Branding, Client-Login, Chat-Historie |
| 5 | \*\*Integriertes Billing\*\* | Setup-Fees + Maintenance-Fees über Stripe |

### 1.4 Zielmarkt

* **Primär:** US-Region
* **Sekundär:** EU/UK (nach Product-Market Fit)

### 1.5 Business-Ziele (12 Monate)

| Metrik | Ziel |
|--------|------|
| MRR | €50.000 |
| Zahlende Kunden | 250+ |
| Churn Rate | < 3% monatlich |
| LTV:CAC Ratio | > 10:1 |

---

## 2\. Produktvision \& Ziele

### 2.1 Vision Statement

*"Die einfachste Plattform für Agenturen, um AI Chat Agents zu monetarisieren – vom ersten Demo bis zur monatlichen Abrechnung in unter 5 Minuten."*

### 2.2 MVP-Ziele

1. **Schnelligkeit:** Agent-Erstellung in < 90 Sekunden
2. **Einfachheit:** Kein Code, keine AI-Kenntnisse erforderlich
3. **Monetarisierung:** End-to-End Billing-Workflow integriert
4. **Professionalität:** White-Label-fähig für Agency-Branding

### 2.3 Nicht-Ziele (explizit ausgeschlossen für MVP)

* ❌ Voice Agents
* ❌ Lead Capture Forms im Widget
* ❌ CRM-Integrationen (HubSpot, Salesforce, etc.)
* ❌ Human Handoff / Live Chat
* ❌ Multi-Language Widget UI
* ❌ Advanced Analytics / AI Insights
* ❌ Custom Flows / Decision Trees
* ❌ Team Management / Roles
* ❌ API für Agencies

---

## 3\. User Personas

### 3.1 Persona 1: Agency Owner "Max"

| Attribut | Details |
|----------|---------|
| \*\*Rolle\*\* | Inhaber einer Web-Agentur |
| \*\*Unternehmen\*\* | 5 Mitarbeiter, €400K Jahresumsatz |
| \*\*Services\*\* | WordPress-Websites, Webdesign |
| \*\*Pain Points\*\* | Sinkende Margins, AI-Druck von Kunden, keine Dev-Ressourcen |
| \*\*Ziel\*\* | Neues Revenue-Stream mit AI, ohne neue Skills zu lernen |
| \*\*Tech-Level\*\* | Mittel (kann Code lesen, aber nicht schreiben) |
| \*\*Budget\*\* | €200-500/mo für neue Tools |

**Jobs to be Done:**

* Neuen Service anbieten ohne große Investition
* Bestehende Kunden upsellen
* Sich von Konkurrenz abheben

### 3.2 Persona 2: Client "Lisa"

| Attribut | Details |
|----------|---------|
| \*\*Rolle\*\* | Marketing-Managerin bei KMU |
| \*\*Unternehmen\*\* | E-Commerce, 20 Mitarbeiter |
| \*\*Pain Points\*\* | Support-Anfragen, 24/7-Erreichbarkeit |
| \*\*Ziel\*\* | Kunden besser betreuen, Support-Team entlasten |
| \*\*Tech-Level\*\* | Niedrig (Copy-Paste ist Maximum) |

**Jobs to be Done:**

* Support-Anfragen automatisch beantworten
* Kunden nach Feierabend helfen
* Widget auf Website einbinden (nur Copy-Paste)

---

## 4\. User Stories \& Acceptance Criteria

### 4.1 Epic 1: Agent Erstellung

#### US-1.1: URL-basierte Agent-Erstellung

**Als** Agency Owner  
**möchte ich** durch Eingabe einer URL einen AI Agent erstellen  
**damit** ich schnell eine Demo für meinen Kunden vorbereiten kann.

**Acceptance Criteria:**

```gherkin
GIVEN ich bin eingeloggt im Agency Dashboard
WHEN ich eine gültige URL eingebe und "Create Agent" klicke
THEN wird die Website gescraped (Progress-Anzeige)
AND der Content wird extrahiert und als Knowledge Base gespeichert
AND Embeddings werden generiert
AND der Agent ist in < 90 Sekunden einsatzbereit
AND ich sehe eine Erfolgsmeldung mit Link zur Agent-Konfiguration
```

**Edge Cases:**

* URL nicht erreichbar → Fehlermeldung + Manual-Upload Option
* Website hat Scraping-Protection → Hinweis + Sitemap-Option
* Sehr große Website (>100 Seiten) → Limit auf 50 Seiten + Hinweis

---

#### US-1.2: Agent-Konfiguration

**Als** Agency Owner  
**möchte ich** den Agent konfigurieren können  
**damit** er zur Marke meines Kunden passt.

**Acceptance Criteria:**

```gherkin
GIVEN ein Agent wurde erstellt
WHEN ich die Konfigurationsseite öffne
THEN kann ich folgende Felder bearbeiten:
  - Agent Name (Text, max 50 Zeichen)
  - Welcome Message (Text, max 200 Zeichen)
  - System Prompt / Personality (Textarea, max 2000 Zeichen)
  - AI Model (Dropdown: GPT-4o Mini, Claude Sonnet)
  - Widget Primary Color (Color Picker)
  - Widget Position (Dropdown: Bottom Right, Bottom Left)
  - Fallback Message (Text für "Ich weiß es nicht")
AND alle Änderungen werden sofort gespeichert
AND ich kann die Änderungen im Preview sehen
```

---

### 4.2 Epic 2: Live-Preview \& Demo

#### US-2.1: Widget-Preview im Dashboard

**Als** Agency Owner  
**möchte ich** das Widget im Dashboard testen können  
**damit** ich die Konfiguration überprüfen kann.

**Acceptance Criteria:**

```gherkin
GIVEN ich bin auf der Agent-Detail-Seite
WHEN ich den "Preview" Tab öffne
THEN sehe ich ein funktionales Chat-Widget
AND ich kann Test-Nachrichten senden
AND ich erhalte echte AI-Antworten basierend auf der Knowledge Base
AND das Widget zeigt die konfigurierten Styles
```

---

#### US-2.2: Shareable Demo Link

**Als** Agency Owner  
**möchte ich** einen teilbaren Demo-Link generieren können  
**damit** ich meinem Kunden die Demo schicken kann.

**Acceptance Criteria:**

```gherkin
GIVEN ein Agent ist konfiguriert
WHEN ich auf "Generate Demo Link" klicke
THEN wird eine unique URL generiert (Format: demo.platform.com/{agent-uuid})
AND die URL ist sofort aktiv und öffentlich zugänglich
AND die Demo-Seite zeigt:
  - Den Agent-Namen
  - Das Chat-Widget (funktional)
  - "Powered by {Agency Name}" Branding
  - Optional: Screenshot der Client-Website als Hintergrund
AND ich kann die URL kopieren
```

---

### 4.3 Epic 3: Client Management

#### US-3.1: Client anlegen

**Als** Agency Owner  
**möchte ich** Clients anlegen und Agents zuweisen können  
**damit** ich mein Portfolio organisieren kann.

**Acceptance Criteria:**

```gherkin
GIVEN ich bin im Agency Dashboard
WHEN ich einen neuen Client anlege
THEN muss ich folgende Daten eingeben:
  - Company Name (required)
  - Contact Name (required)
  - Email (required, valid format)
AND ich kann einen oder mehrere Agents zuweisen
AND der Client erscheint in meiner Client-Liste
```

---

#### US-3.2: Client Portal Access

**Als** Client (Lisa)  
**möchte ich** mich in ein eigenes Portal einloggen können  
**damit** ich meine Chat-Historie sehen kann.

**Acceptance Criteria:**

```gherkin
GIVEN ich habe Login-Daten von meiner Agency erhalten
WHEN ich mich einlogge
THEN sehe ich ein White-Label Portal mit Agency-Branding
AND ich sehe meine zugewiesenen Agents
AND ich kann die Chat-Historie der letzten 30 Tage sehen
AND ich sehe meine Usage-Statistiken (Messages diesen Monat)
AND ich finde den Widget Embed Code zum Kopieren
```

---

### 4.4 Epic 4: Chat Widget

#### US-4.1: Widget Embedding

**Als** Client  
**möchte ich** das Widget auf meiner Website einbinden können  
**damit** meine Besucher es nutzen können.

**Acceptance Criteria:**

```gherkin
GIVEN ich bin im Client Portal
WHEN ich zum "Embed" Bereich navigiere
THEN sehe ich einen Script-Tag zum Kopieren
  Format: <script src="https://widget.platform.com/v1/{agent-id}.js"></script>
AND die Anleitung erklärt wo das Script eingefügt werden muss
AND nach dem Einbinden erscheint das Widget auf meiner Website
AND das Widget zeigt den korrekten Welcome Message
```

---

#### US-4.2: Chat-Interaktion

**Als** Website-Besucher  
**möchte ich** mit dem Chat-Widget kommunizieren können  
**damit** ich Antworten auf meine Fragen bekomme.

**Acceptance Criteria:**

```gherkin
GIVEN das Widget ist auf einer Website eingebunden
WHEN ich auf den Chat-Bubble klicke
THEN öffnet sich das Chat-Fenster
AND ich sehe den Welcome Message
AND ich kann eine Nachricht eingeben und absenden
AND ich sehe einen Typing-Indicator während der AI antwortet
AND ich erhalte eine Antwort basierend auf der Knowledge Base
AND die Konversation bleibt erhalten wenn ich die Seite neu lade
  (Session-Persistenz via LocalStorage)
```

---

### 4.5 Epic 5: Billing

#### US-5.1: Agency Subscription

**Als** Agency Owner  
**möchte ich** mein Abonnement verwalten können  
**damit** ich die Plattform nutzen kann.

**Acceptance Criteria:**

```gherkin
GIVEN ich registriere mich neu
WHEN ich einen Plan auswähle (Launch/Grow/Scale)
THEN werde ich zu Stripe Checkout weitergeleitet
AND nach erfolgreicher Zahlung bin ich subscribed
AND mein Plan-Limit wird durchgesetzt:
  - Launch: 5 Agents, 5K Mini + 1K Sonnet Messages
  - Grow: 20 Agents, 25K Mini + 5K Sonnet Messages
  - Scale: Unlimited Agents, 100K Mini + 20K Sonnet Messages
AND ich kann jederzeit upgraden/downgraden
```

---

#### US-5.2: Client Billing Setup

**Als** Agency Owner  
**möchte ich** Setup- und Maintenance-Fees für Clients definieren können  
**damit** ich meine Services monetarisieren kann.

**Acceptance Criteria:**

```gherkin
GIVEN ich habe einen Client angelegt
WHEN ich die Billing-Einstellungen öffne
THEN kann ich definieren:
  - Setup Fee (einmalig, €-Betrag, min 0)
  - Maintenance Fee (monatlich, €-Betrag, min 0)
AND ich kann einen Stripe Payment Link generieren
AND der Link enthält beide Beträge (Setup + erste Maintenance)
AND nach erfolgreicher Zahlung:
  - Der Agent wird aktiviert
  - Der Client erhält Zugang zum Portal
  - Die Platform nimmt 1.5% Transaction Fee
```

---

## 5\. Funktionale Anforderungen

### 5.1 Agency Dashboard

#### F-1: Authentication

| ID | Requirement | Priority |
|----|-------------|----------|
| F-1.1 | Email/Password Registration | Must |
| F-1.2 | Email Verification | Must |
| F-1.3 | Password Reset | Must |
| F-1.4 | Session Management (JWT, 7 days expiry) | Must |
| F-1.5 | OAuth (Google) | Nice-to-Have |

#### F-2: Agent Management

| ID | Requirement | Priority |
|----|-------------|----------|
| F-2.1 | URL-basierte Agent-Erstellung | Must |
| F-2.2 | Manual Content Upload (Fallback) | Should |
| F-2.3 | Agent-Konfiguration (Name, Prompt, Colors) | Must |
| F-2.4 | Agent-Liste mit Status (Active/Paused) | Must |
| F-2.5 | Agent löschen (Soft Delete) | Must |
| F-2.6 | Agent pausieren/aktivieren | Must |
| F-2.7 | Knowledge Base neu scrapen | Should |

#### F-3: Preview \& Demo

| ID | Requirement | Priority |
|----|-------------|----------|
| F-3.1 | In-Dashboard Widget Preview | Must |
| F-3.2 | Shareable Demo Link Generation | Must |
| F-3.3 | Demo Page mit funktionalem Widget | Must |
| F-3.4 | Client-Website Screenshot als Hintergrund | Nice-to-Have |

#### F-4: Client Management

| ID | Requirement | Priority |
|----|-------------|----------|
| F-4.1 | Client CRUD (Create, Read, Update, Delete) | Must |
| F-4.2 | Agent-Client Zuordnung | Must |
| F-4.3 | Client-Liste mit Filter/Search | Should |

#### F-5: Billing Management

| ID | Requirement | Priority |
|----|-------------|----------|
| F-5.1 | Stripe Subscription (Launch/Grow/Scale) | Must |
| F-5.2 | Plan-Limits durchsetzen | Must |
| F-5.3 | Usage-Anzeige (Messages verbraucht/verfügbar) | Must |
| F-5.4 | Payment Link Generation für Clients | Must |
| F-5.5 | Transaction Fee Tracking (1.5%) | Must |
| F-5.6 | Manual "Mark as Paid" Option | Should |
| F-5.7 | Overage Warning bei 80% Usage | Should |

#### F-6: Settings

| ID | Requirement | Priority |
|----|-------------|----------|
| F-6.1 | Agency Profile (Name, Logo, Website) | Must |
| F-6.2 | White-Label Settings (Colors, Logo für Client Portal) | Must |
| F-6.3 | Default Widget Styling | Should |
| F-6.4 | API Key anzeigen (read-only) | Nice-to-Have |

### 5.2 Client Portal

| ID | Requirement | Priority |
|----|-------------|----------|
| F-7.1 | Client Login (Email/Password) | Must |
| F-7.2 | White-Label Branding (Agency Logo/Colors) | Must |
| F-7.3 | Agent-Übersicht (zugewiesene Agents) | Must |
| F-7.4 | Chat-Historie View (letzte 30 Tage) | Must |
| F-7.5 | Usage-Statistiken | Must |
| F-7.6 | Widget Embed Code (Copy-to-Clipboard) | Must |
| F-7.7 | Password Reset | Must |

### 5.3 Chat Widget

| ID | Requirement | Priority |
|----|-------------|----------|
| F-8.1 | Embed via Script Tag | Must |
| F-8.2 | Chat Bubble (minimized state) | Must |
| F-8.3 | Chat Window (expanded state) | Must |
| F-8.4 | Message Input mit Submit | Must |
| F-8.5 | Message Display (User + AI bubbles) | Must |
| F-8.6 | Typing Indicator | Must |
| F-8.7 | Session Persistence (LocalStorage) | Must |
| F-8.8 | Responsive Design (Mobile) | Must |
| F-8.9 | Customizable Primary Color | Must |
| F-8.10 | Position (Bottom Right/Left) | Must |
| F-8.11 | Welcome Message | Must |
| F-8.12 | Streaming Responses | Should |
| F-8.13 | Error Handling (Graceful Degradation) | Must |

### 5.4 AI/RAG Backend

| ID | Requirement | Priority |
|----|-------------|----------|
| F-9.1 | Website Scraping Pipeline | Must |
| F-9.2 | Content Extraction \& Cleaning | Must |
| F-9.3 | Text Chunking (Semantic) | Must |
| F-9.4 | Embedding Generation | Must |
| F-9.5 | Vector Storage (per Agent) | Must |
| F-9.6 | RAG Query Pipeline | Must |
| F-9.7 | Context Window Management | Must |
| F-9.8 | Model Switching (Mini/Sonnet) | Must |
| F-9.9 | Fallback Response bei keinem Match | Must |
| F-9.10 | Conversation History (5 letzte Messages) | Must |

---

## 6\. Nicht-funktionale Anforderungen

### 6.1 Performance

| ID | Requirement | Target |
|----|-------------|--------|
| NFR-1.1 | Agent-Erstellung (inkl. Scraping) | < 90 Sekunden |
| NFR-1.2 | Chat Response Time (TTFB) | < 2 Sekunden |
| NFR-1.3 | Widget Load Time | < 500ms |
| NFR-1.4 | Dashboard Page Load | < 3 Sekunden |
| NFR-1.5 | API Response Time (p95) | < 500ms |

### 6.2 Skalierbarkeit

| ID | Requirement | Target |
|----|-------------|--------|
| NFR-2.1 | Concurrent Chat Sessions | 1.000+ |
| NFR-2.2 | Total Agents | 10.000+ |
| NFR-2.3 | Messages per Day | 100.000+ |
| NFR-2.4 | Horizontal Scaling | Auto-Scale fähig |

### 6.3 Verfügbarkeit

| ID | Requirement | Target |
|----|-------------|--------|
| NFR-3.1 | Uptime SLA | 99.5% |
| NFR-3.2 | Planned Maintenance Window | < 1h/Monat |
| NFR-3.3 | RTO (Recovery Time Objective) | < 4 Stunden |
| NFR-3.4 | RPO (Recovery Point Objective) | < 1 Stunde |

### 6.4 Sicherheit

| ID | Requirement |
|----|-------------|
| NFR-4.1 | HTTPS everywhere (TLS 1.3) |
| NFR-4.2 | Password Hashing (bcrypt, cost 12) |
| NFR-4.3 | JWT mit RS256 Signatur |
| NFR-4.4 | Rate Limiting (100 req/min pro IP) |
| NFR-4.5 | Input Validation \& Sanitization |
| NFR-4.6 | SQL Injection Prevention (Parameterized Queries) |
| NFR-4.7 | XSS Prevention (Content Security Policy) |
| NFR-4.8 | CORS Configuration (Whitelist) |

### 6.5 Compliance

| ID | Requirement |
|----|-------------|
| NFR-5.1 | DSGVO-Konformität |
| NFR-5.2 | Data Processing Agreement (DPA) verfügbar |
| NFR-5.3 | Cookie Consent im Widget |
| NFR-5.4 | Data Retention Policy (90 Tage Chat-Historie) |
| NFR-5.5 | Right to Deletion implementiert |

---

## 7\. Technische Architektur

### 7.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                           FRONTEND                                  │
├─────────────────────┬─────────────────────┬─────────────────────────┤
│  Agency Dashboard   │   Client Portal     │     Chat Widget         │
│  (Next.js 15)       │   (Next.js 15)      │     (Preact)            │
│  - React            │   - React           │     - Standalone        │
│  - Tailwind CSS     │   - Tailwind CSS    │     - < 30KB gzipped    │
│  - React Query      │   - React Query     │     - Vanilla TS        │
└─────────┬───────────┴─────────┬───────────┴───────────┬─────────────┘
          │                     │                       │
          ▼                     ▼                       ▼
┌─────────────────────────────────────────────────────────────────────┐
│                        API GATEWAY (Railway Deployment)                         │
│                    Rate Limiting, SSL Termination                   │
└─────────────────────────────────┬───────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────────┐
│                       BACKEND API (FastAPI)                         │
├─────────────────────────────────────────────────────────────────────┤
│  Modules:                                                           │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐  │
│  │   Auth   │ │  Agents  │ │  Clients │ │ Billing  │ │   Chat   │  │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘ └──────────┘  │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐                            │
│  │ Scraping │ │   RAG    │ │ Analytics│                            │
│  └──────────┘ └──────────┘ └──────────┘                            │
└───────┬───────────┬───────────┬───────────┬───────────┬─────────────┘
        │           │           │           │           │
        ▼           ▼           ▼           ▼           ▼
┌───────────┐ ┌───────────┐ ┌───────────┐ ┌───────────┐ ┌───────────┐
│PostgreSQL │ │  Qdrant   │ │   Redis   │ │  Railway  │ │  Stripe   │
│ (Railway) │ │(VectorDB) │ │  (Cache)  │ │  Buckets  │ │ (Billing) │
│           │ │           │ │           │ │ (Storage) │ │           │
│ - Users   │ │-Embeddings│ │ - Sessions│ │           │ │ - Subs    │
│ - Agents  │ │ - per     │ │ - Rate    │ │ - Assets  │ │ - Links   │
│ - Clients │ │   Agent   │ │   Limits  │ │ - KB docs │ │ - Webhooks│
│ - Messages│ │           │ │ - Queue   │ │           │ │           │
└───────────┘ └───────────┘ └───────────┘ └───────────┘ └───────────┘
                    │
                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                      EXTERNAL AI SERVICES                           │
├────────────────────────────┬────────────────────────────────────────┤
│  OpenAI API                │  Anthropic API                         │
│  - GPT-4o Mini (Default)   │  - Claude Sonnet 4 (Premium)           │
│  - text-embedding-3-small  │  - Claude Haiku 3.5 (Fallback          │
└────────────────────────────┴────────────────────────────────────────┘
```

### 7.2 Technology Stack

| Layer | Technology | Reasoning |
|-------|------------|-----------|
| \*\*Frontend (Dashboard)\*\* | Next.js 15, React 19, TypeScript | SSR, App Router, Industry Standard |
| \*\*Frontend (Widget)\*\* | Preact + TypeScript | Minimal Bundle Size (< 30KB) |
| \*\*Styling\*\* | shadcn + Tailwind CSS | Rapid Development, Consistent Design |
| \*\*State Management\*\* | TanStack Query (React Query) | Server State, Caching |
| \*\*Backend\*\* | FastAPI (Python 3.11+) | Async, Type Hints, OpenAPI |
| \*\*Database\*\* | PostgreSQL (via Railway) | Relational, JSON Support |
| \*\*Vector DB\*\* | Qdrant (Self-hosted via Railway) | Open Source, Performant |
| \*\*Cache\*\* | Redis (via Railway) | Sessions, Rate Limiting |
| \*\*Object Storage\*\* | Railway Bucket | S3-compatible, Cheap |
| \*\*Auth\*\* | Clerk oder Custom JWT | Managed vs. Self-built |
| \*\*Payments\*\* | Stripe | Industry Standard |
| \*\*Hosting (Backend)\*\* | Railway | Easy Deploy, Auto-Scale |
| \*\*Hosting (Frontend)\*\* | Vercel | Edge, SSR |
| \*\*Scraping\*\* | Firecrawl | Best of Breed |
| \*\*Embeddings\*\* | OpenAI text-embedding-3-small | Cost-effective |
| \*\*LLM (Default)\*\* | GPT-4o Mini | Cheapest, Fast |
| \*\*LLM (Premium)\*\* | Claude Sonnet 4 | Better Quality |
| \*\*LLM (Fallback)\*\* | Claude Haiku 3.5 | Cheap, Fast, Good |

### 7.3 Infrastructure Diagram (Deployment)

```
┌─────────────────────────────────────────────────────────────────┐
│                         VERCEL                                  │
│  ┌──────────────────┐  ┌──────────────────┐                     │
│  │ agency.platform  │  │ portal.platform  │                     │
│  │     (Next.js)    │  │    (Next.js)     │                     │
│  └────────┬─────────┘  └────────┬─────────┘                     │
└───────────┼──────────────────────┼──────────────────────────────┘
            │                      │
            ▼                      ▼
┌─────────────────────────────────────────────────────────────────┐
│                       CLOUDFLARE                                │
│  ┌──────────────────┐  ┌──────────────────┐                     │
│  │  widget.platform │  │  demo.platform   │                     │
│  │   (Static CDN)   │  │   (Static CDN)   │                     │
│  └──────────────────┘  └──────────────────┘  	                  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
            │
            ▼
┌─────────────────────────────────────────────────────────────────────┐
│                        RAILWAY                                      │
│  ┌──────────────────┐  ┌──────────────────┐   ┌──────────────────┐  │
│  │   FastAPI App    │  │  Background Jobs │   │     Bucket       │  │
│  │  (2 vCPU, 4GB)   │  │   (1 vCPU, 2GB)  │   │    (Storage)     │  │
│  └────────┬─────────┘  └────────┬─────────┘   └────────┬─────────┘  │
│           │                     │                      │            │
│  ┌────────▼─────────────────────▼────────┐             │            │
│  │          Internal Network             │─────────────┘            │
│  └───────────────────────────────────────┘                          │
│								      │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐                 │
│  │   Database   │ │    Qdrant    │ │    Cache     │                 │ 
│  │ (PostgreSQL) │ │   (Vector)   │ │   (Redis)    │                 │
│  └──────────────┘ └──────────────┘ └──────────────┘                 │
└─────────────────────────────────────────────────────────────────────┘

```

---

## 8\. Datenmodell

### 8.1 Entity Relationship Diagram

```
┌─────────────────┐       ┌─────────────────┐       ┌─────────────────┐
│     Agency      │       │      Agent      │       │     Client      │
├─────────────────┤       ├─────────────────┤       ├─────────────────┤
│ id (PK)         │       │ id (PK)         │       │ id (PK)         │
│ email           │       │ agency\_id (FK)  │───────│ agency\_id (FK)  │
│ password\_hash   │       │ client\_id (FK)  │───────│ company\_name    │
│ name            │       │ name            │       │ contact\_name    │
│ company\_name    │       │ url             │       │ email           │
│ logo\_url        │       │ Status          │       │ password\_hash   │
│ primary\_color   │       │ config (json)   │       │ status          │
│ plan            │       │ welcome\_message │       │ created\_at      │
│ stripe\_customer │       │ system\_prompt   │       │ updated\_at      │
│ created\_at      │       │ model           │       └─────────────────┘
│ updated\_at      │       │ widget\_color    │               │
└─────────────────┘       │ widget\_position │               │
        │                 │ demo\_link\_id    │               │
        │                 │ created\_at
		          │ updated\_at      │
        │                 └─────────────────┘               │
        │                         │                         │
        │                         │                         │
        ▼                         ▼                         │
┌─────────────────┐       ┌─────────────────┐               │
│  Subscription   │       │  Conversation   │               │
├─────────────────┤       ├─────────────────┤               │
│ id (PK)         │       │ id (PK)         │               │
│ agency\_id (FK)  │       │ agent\_id (FK)   │               │
│ stripe\_sub\_id   │       │ session\_id      │               │
│ plan            │       │ visitor\_id      │               │
│ status          │       │ started\_at      │               │
│ current\_period  │       │ ended\_at        │               │
│ created\_at      │       └─────────────────┘               │
└─────────────────┘               │                         │
                                  ▼                         │
                          ┌─────────────────┐               │
                          │    Message      │               │
                          ├─────────────────┤               │
                          │ id (PK)         │               │
                          │ conversation\_id │               │
                          │ role            │               │
                          │ content         │               │
                          │ tokens\_used     │               │
                          │ model           │               │
                          │ created\_at      │               │
                          └─────────────────┘               │
                                                            │
┌─────────────────┐       ┌─────────────────┐               │
│  KnowledgeBase  │       │  ClientBilling  │◄──────────────┘
├─────────────────┤       ├─────────────────┤
│ id (PK)         │       │ id (PK)         │
│ agent\_id (FK)   │       │ client\_id (FK)  │
│ source\_url      │       │ setup\_fee       │
│ content         │       │ maintenance\_fee │
│ chunk\_count     │       │ stripe\_link\_id  │
│ status          │       │ payment\_status  │
│ created\_at      │       │ paid\_at         │
│ updated\_at      │       │ created\_at      │
└─────────────────┘       └─────────────────┘

┌─────────────────┐       ┌─────────────────┐
│  UsageTracking  │       │   DemoLink      │
├─────────────────┤       ├─────────────────┤
│ id (PK)         │       │ id (PK)         │
│ agency\_id (FK)  │       │ agent\_id (FK)   │
│ agent\_id (FK)   │       │ uuid            │
│ period\_start    │       │ expires\_at      │
│ mini\_messages   │       │ views           │
│ sonnet\_messages │       │ created\_at      │
│ created\_at      │       └─────────────────┘
└─────────────────┘
```

### 8.2 Database Schema (PostgreSQL)

```sql
-- Enums
CREATE TYPE plan\_type AS ENUM ('launch', 'grow', 'scale');
CREATE TYPE agent\_status AS ENUM ('active', 'paused', 'deleted');
CREATE TYPE client\_status AS ENUM ('pending', 'active', 'suspended');
CREATE TYPE model\_type AS ENUM ('gpt-4o-mini', 'claude-sonnet-4');
CREATE TYPE widget\_position AS ENUM ('bottom-right', 'bottom-left');
CREATE TYPE message\_role AS ENUM ('user', 'assistant', 'system');
CREATE TYPE payment\_status AS ENUM ('pending', 'paid', 'failed', 'refunded');

-- Agencies (Platform Users)
CREATE TABLE agencies (
    id UUID PRIMARY KEY DEFAULT gen\_random\_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password\_hash VARCHAR(255) NOT NULL,
    name VARCHAR(100) NOT NULL,
    company\_name VARCHAR(100),
    logo\_url TEXT,
    primary\_color VARCHAR(7) DEFAULT '#3B82F6',
    plan plan\_type DEFAULT 'launch',
    stripe\_customer\_id VARCHAR(100),
    email\_verified\_at TIMESTAMPTZ,
    created\_at TIMESTAMPTZ DEFAULT NOW(),
    updated\_at TIMESTAMPTZ DEFAULT NOW()
);

-- Subscriptions
CREATE TABLE subscriptions (
    id UUID PRIMARY KEY DEFAULT gen\_random\_uuid(),
    agency\_id UUID REFERENCES agencies(id) ON DELETE CASCADE,
    stripe\_subscription\_id VARCHAR(100) UNIQUE,
    plan plan\_type NOT NULL,
    status VARCHAR(50) NOT NULL,
    current\_period\_start TIMESTAMPTZ,
    current\_period\_end TIMESTAMPTZ,
    created\_at TIMESTAMPTZ DEFAULT NOW(),
    updated\_at TIMESTAMPTZ DEFAULT NOW()
);

-- Clients (Agency's Customers)
CREATE TABLE clients (
    id UUID PRIMARY KEY DEFAULT gen\_random\_uuid(),
    agency\_id UUID REFERENCES agencies(id) ON DELETE CASCADE,
    company\_name VARCHAR(100) NOT NULL,
    contact\_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    password\_hash VARCHAR(255),
    status client\_status DEFAULT 'pending',
    created\_at TIMESTAMPTZ DEFAULT NOW(),
    updated\_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(agency\_id, email)
);

-- Agents
CREATE TABLE agents (
    id UUID PRIMARY KEY DEFAULT gen\_random\_uuid(),
    agency\_id UUID REFERENCES agencies(id) ON DELETE CASCADE,
    client\_id UUID REFERENCES clients(id) ON DELETE SET NULL,
    name VARCHAR(100) NOT NULL,
    url TEXT,
    status agent\_status DEFAULT 'active',
    config TEXT / JSONB
    welcome\_message VARCHAR(500) DEFAULT 'Hallo! Wie kann ich Ihnen helfen?',
    system\_prompt TEXT,
    model model\_type DEFAULT 'gpt-4o-mini',
    widget\_color VARCHAR(7) DEFAULT '#3B82F6',
    widget\_position widget\_position DEFAULT 'bottom-right',
    fallback\_message VARCHAR(500) DEFAULT 'Das kann ich leider nicht beantworten.',
    created\_at TIMESTAMPTZ DEFAULT NOW(),
    updated\_at TIMESTAMPTZ DEFAULT NOW()
);

-- Knowledge Bases
CREATE TABLE knowledge\_bases (
    id UUID PRIMARY KEY DEFAULT gen\_random\_uuid(),
    agent\_id UUID REFERENCES agents(id) ON DELETE CASCADE,
    source\_url TEXT,
    content\_hash VARCHAR(64),
    chunk\_count INTEGER DEFAULT 0,
    status VARCHAR(50) DEFAULT 'processing',
    error\_message TEXT,
    created\_at TIMESTAMPTZ DEFAULT NOW(),
    updated\_at TIMESTAMPTZ DEFAULT NOW()
);

-- Demo Links
CREATE TABLE demo\_links (
    id UUID PRIMARY KEY DEFAULT gen\_random\_uuid(),
    agent\_id UUID REFERENCES agents(id) ON DELETE CASCADE,
    uuid VARCHAR(36) UNIQUE NOT NULL,
    expires\_at TIMESTAMPTZ,
    views INTEGER DEFAULT 0,
    created\_at TIMESTAMPTZ DEFAULT NOW()
);

-- Conversations
CREATE TABLE conversations (
    id UUID PRIMARY KEY DEFAULT gen\_random\_uuid(),
    agent\_id UUID REFERENCES agents(id) ON DELETE CASCADE,
    session\_id VARCHAR(100) NOT NULL,
    visitor\_id VARCHAR(100),
    metadata JSONB DEFAULT '{}',
    started\_at TIMESTAMPTZ DEFAULT NOW(),
    ended\_at TIMESTAMPTZ
);

-- Messages
CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT gen\_random\_uuid(),
    conversation\_id UUID REFERENCES conversations(id) ON DELETE CASCADE,
    role message\_role NOT NULL,
    content TEXT NOT NULL,
    tokens\_input INTEGER DEFAULT 0,
    tokens\_output INTEGER DEFAULT 0,
    model model\_type,
    latency\_ms INTEGER,
    created\_at TIMESTAMPTZ DEFAULT NOW()
);

-- Client Billing
CREATE TABLE client\_billings (
    id UUID PRIMARY KEY DEFAULT gen\_random\_uuid(),
    client\_id UUID REFERENCES clients(id) ON DELETE CASCADE,
    setup\_fee DECIMAL(10,2) DEFAULT 0,
    maintenance\_fee DECIMAL(10,2) DEFAULT 0,
    stripe\_payment\_link\_id VARCHAR(100),
    stripe\_payment\_link\_url TEXT,
    payment\_status payment\_status DEFAULT 'pending',
    paid\_at TIMESTAMPTZ,
    platform\_fee\_amount DECIMAL(10,2),
    created\_at TIMESTAMPTZ DEFAULT NOW(),
    updated\_at TIMESTAMPTZ DEFAULT NOW()
);

-- Usage Tracking
CREATE TABLE usage\_tracking (
    id UUID PRIMARY KEY DEFAULT gen\_random\_uuid(),
    agency\_id UUID REFERENCES agencies(id) ON DELETE CASCADE,
    agent\_id UUID REFERENCES agents(id) ON DELETE CASCADE,
    period\_start DATE NOT NULL,
    period\_end DATE NOT NULL,
    mini\_messages INTEGER DEFAULT 0,
    sonnet\_messages INTEGER DEFAULT 0,
    created\_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(agency\_id, period\_start, period\_end)
);

-- Indexes
CREATE INDEX idx\_agents\_agency ON agents(agency\_id);
CREATE INDEX idx\_agents\_client ON agents(client\_id);
CREATE INDEX idx\_clients\_agency ON clients(agency\_id);
CREATE INDEX idx\_conversations\_agent ON conversations(agent\_id);
CREATE INDEX idx\_conversations\_session ON conversations(session\_id);
CREATE INDEX idx\_messages\_conversation ON messages(conversation\_id);
CREATE INDEX idx\_usage\_agency\_period ON usage\_tracking(agency\_id, period\_start);
CREATE INDEX idx\_demo\_links\_uuid ON demo\_links(uuid);
```

### 8.3 Vector Database Schema (Qdrant)

```yaml
Collection: agent\_embeddings

Schema:
  vectors:
    size: 1536  # text-embedding-3-small dimension
    distance: Cosine
  
  payload:
    agent\_id: string (indexed)
    chunk\_index: integer
    content: string
    source\_url: string
    metadata: object
      - title: string
      - section: string
      - word\_count: integer

Indexes:
  - agent\_id (keyword index for filtering)

Example Document:
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "vector": \[0.023, -0.012, ...],  # 1536 dimensions
  "payload": {
    "agent\_id": "123e4567-e89b-12d3-a456-426614174000",
    "chunk\_index": 0,
    "content": "Unsere Öffnungszeiten sind Montag bis Freitag...",
    "source\_url": "https://example.com/kontakt",
    "metadata": {
      "title": "Kontakt",
      "section": "Öffnungszeiten",
      "word\_count": 45
    }
  }
}
```

---

## 9\. API-Spezifikationen

### 9.1 API Overview

* **Base URL:** `https://api.platform.com/v1`
* **Authentication:** Bearer Token (JWT)
* **Content-Type:** `application/json`
* **Rate Limiting:** 100 requests/minute per API key

### 9.2 Authentication Endpoints

#### POST /auth/register

Registriert eine neue Agency.

```yaml
Request:
  Body:
    email: string (required, email format)
    password: string (required, min 8 chars)
    name: string (required)
    company\_name: string (optional)

Response 201:
  {
    "id": "uuid",
    "email": "max@agency.de",
    "name": "Max Mustermann",
    "token": "eyJhbG..."
  }

Errors:
  400: Invalid input
  409: Email already exists
```

#### POST /auth/login

Login für Agencies.

```yaml
Request:
  Body:
    email: string (required)
    password: string (required)

Response 200:
  {
    "token": "eyJhbG...",
    "agency": {
      "id": "uuid",
      "email": "max@agency.de",
      "plan": "launch"
    }
  }

Errors:
  401: Invalid credentials
```

### 9.3 Agent Endpoints

#### POST /agents

Erstellt einen neuen Agent.

```yaml
Request:
  Headers:
    Authorization: Bearer {token}
  Body:
    url: string (required, valid URL)
    name: string (optional, auto-generated from URL if empty)

Response 202:
  {
    "id": "uuid",
    "name": "Example Company",
    "status": "processing",
    "job\_id": "scraping-job-uuid"
  }

Errors:
  400: Invalid URL
  402: Agent limit reached (plan limit)
  429: Rate limit exceeded
```

#### GET /agents/{id}

Gibt Agent-Details zurück.

```yaml
Response 200:
  {
    "id": "uuid",
    "name": "Example Company",
    "url": "https://example.com",
    "status": "active",
    "welcome\_message": "Hallo!",
    "system\_prompt": "Du bist ein...",
    "model": "gpt-4o-mini",
    "widget\_color": "#3B82F6",
    "widget\_position": "bottom-right",
    "knowledge\_base": {
      "status": "ready",
      "chunk\_count": 45,
      "last\_updated": "2026-01-15T10:00:00Z"
    },
    "demo\_link": "https://demo.platform.com/abc123",
    "created\_at": "2026-01-10T08:00:00Z"
  }
```

#### PATCH /agents/{id}

Aktualisiert Agent-Konfiguration.

```yaml
Request:
  Body (all optional):
    name: string
    welcome\_message: string (max 500)
    system\_prompt: string (max 2000)
    model: "gpt-4o-mini" | "claude-sonnet-4"
    widget\_color: string (hex color)
    widget\_position: "bottom-right" | "bottom-left"
    fallback\_message: string (max 500)

Response 200:
  {
    "id": "uuid",
    "name": "Updated Name",
    ...
  }
```

#### POST /agents/{id}/rescrape

Scraped die Website neu.

```yaml
Response 202:
  {
    "job\_id": "scraping-job-uuid",
    "status": "processing"
  }
```

#### POST /agents/{id}/demo-link

Generiert einen Demo-Link.

```yaml
Request:
  Body (optional):
    expires\_in\_days: integer (default: 30)

Response 201:
  {
    "url": "https://demo.platform.com/abc123",
    "expires\_at": "2026-02-15T00:00:00Z"
  }
```

### 9.4 Chat Endpoint

#### POST /chat

Sendet eine Nachricht an einen Agent.

```yaml
Request:
  Headers:
    X-Agent-ID: {agent-uuid} (required)
    X-Session-ID: {session-uuid} (required, client-generated)
  Body:
    message: string (required, max 2000)
    visitor\_id: string (optional)

Response 200 (Streaming):
  Content-Type: text/event-stream
  
  data: {"type": "start"}
  data: {"type": "token", "content": "Die"}
  data: {"type": "token", "content": " Öffnungszeiten"}
  data: {"type": "token", "content": " sind..."}
  data: {"type": "done", "message\_id": "uuid", "tokens\_used": 150}

Response 200 (Non-Streaming):
  {
    "message\_id": "uuid",
    "content": "Die Öffnungszeiten sind Montag bis Freitag...",
    "tokens\_used": 150,
    "model": "gpt-4o-mini"
  }

Errors:
  400: Invalid message
  404: Agent not found
  429: Rate limit / Usage limit exceeded
```

### 9.5 Client Endpoints

#### POST /clients

Erstellt einen neuen Client.

```yaml
Request:
  Body:
    company\_name: string (required)
    contact\_name: string (required)
    email: string (required)
    agent\_ids: array<uuid> (optional)

Response 201:
  {
    "id": "uuid",
    "company\_name": "Kunde GmbH",
    "email": "lisa@kunde.de",
    "status": "pending"
  }
```

#### POST /clients/{id}/billing

Konfiguriert Billing für Client.

```yaml
Request:
  Body:
    setup\_fee: number (min 0)
    maintenance\_fee: number (min 0)

Response 201:
  {
    "payment\_link": "https://checkout.stripe.com/...",
    "setup\_fee": 500,
    "maintenance\_fee": 200,
    "platform\_fee": 10.50  # 1.5% of 700
  }
```

### 9.6 Billing Endpoints

#### GET /billing/usage

Gibt aktuelle Usage zurück.

```yaml
Response 200:
  {
    "plan": "launch",
    "period": {
      "start": "2026-01-01",
      "end": "2026-01-31"
    },
    "limits": {
      "agents": 5,
      "mini\_messages": 5000,
      "sonnet\_messages": 1000
    },
    "used": {
      "agents": 3,
      "mini\_messages": 2500,
      "sonnet\_messages": 300
    },
    "percentage": {
      "agents": 60,
      "mini\_messages": 50,
      "sonnet\_messages": 30
    }
  }
```

#### POST /billing/checkout

Erstellt Stripe Checkout Session.

```yaml
Request:
  Body:
    plan: "launch" | "grow" | "scale"
    interval: "monthly" | "yearly"

Response 200:
  {
    "checkout\_url": "https://checkout.stripe.com/..."
  }
```

### 9.7 Webhook Endpoints

#### POST /webhooks/stripe

Verarbeitet Stripe Webhooks.

```yaml
Events handled:
  - customer.subscription.created
  - customer.subscription.updated
  - customer.subscription.deleted
  - checkout.session.completed
  - payment\_intent.succeeded
  - payment\_intent.payment\_failed
```

---

## 10\. UI/UX Anforderungen

### 10.1 Design Principles

1. **Simplicity First:** Minimale Clicks bis zum Ziel
2. **Progressive Disclosure:** Komplexität nur wenn nötig
3. **Instant Feedback:** Jede Aktion hat sofortige Response
4. **Mobile-Responsive:** Dashboard und Portal funktionieren auf allen Geräten

### 10.2 Agency Dashboard Wireframes

```
┌─────────────────────────────────────────────────────────────────┐
│  \[Logo]  Dashboard  Agents  Clients  Billing  Settings  \[Avatar]│
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Welcome back, Max! 👋                                          │
│                                                                 │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐               │
│  │ 3 Agents    │ │ 5 Clients   │ │ 2.5K Msgs   │               │
│  │ Active      │ │ Total       │ │ This Month  │               │
│  └─────────────┘ └─────────────┘ └─────────────┘               │
│                                                                 │
│  Quick Actions                                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  🚀 Create New Agent                                     │   │
│  │  Enter URL: \[\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_] \[Create Agent]    │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  Recent Agents                                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ 🤖 Example Corp   │ Active │ 450 msgs │ \[Edit] \[Demo]   │   │
│  │ 🤖 Kunde GmbH     │ Active │ 230 msgs │ \[Edit] \[Demo]   │   │
│  │ 🤖 Test Agent     │ Paused │ 0 msgs   │ \[Edit] \[Demo]   │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### 10.3 Agent Configuration Page

```
┌─────────────────────────────────────────────────────────────────┐
│  ← Back to Agents                                               │
│                                                                 │
│  Example Corp Agent                                             │
│                                                                 │
│  \[General] \[Appearance] \[Preview] \[Embed] \[Analytics]          │
│  ──────────────────────────────────────────────────────        │
│                                                                 │
│  Agent Name                                                     │
│  \[Example Corp Support\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_]                  │
│                                                                 │
│  Welcome Message                                                │
│  \[Hallo! Wie kann ich Ihnen heute helfen?\_\_\_\_]                 │
│                                                                 │
│  AI Model                                                       │
│  \[▼ GPT-4o Mini (Recommended)\_\_\_\_\_\_\_\_\_]                        │
│                                                                 │
│  System Prompt                                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Du bist ein freundlicher Support-Agent für Example      │   │
│  │ Corp. Beantworte Fragen basierend auf den verfügbaren  │   │
│  │ Informationen. Wenn du etwas nicht weißt, sage es      │   │
│  │ ehrlich und biete an, den Kunden an einen Menschen     │   │
│  │ weiterzuleiten.                                         │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  \[Save Changes]                                                 │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### 10.4 Chat Widget Design

```
Minimized State (Bubble):
┌────────┐
│  💬    │  ← Customizable color
│        │  ← Fixed size: 60x60px
└────────┘

Expanded State:
┌──────────────────────────────┐
│ Example Corp       \[─]       │ ← Header with agent name
├──────────────────────────────┤
│                              │
│ ┌────────────────────────┐   │
│ │ Hallo! Wie kann ich    │   │ ← AI message (left aligned)
│ │ Ihnen heute helfen?    │   │
│ └────────────────────────┘   │
│                              │
│        ┌─────────────────┐   │
│        │ Was sind eure   │   │ ← User message (right aligned)
│        │ Öffnungszeiten? │   │
│        └─────────────────┘   │
│                              │
│ ┌────────────────────────┐   │
│ │ ●●●                    │   │ ← Typing indicator
│ └────────────────────────┘   │
│                              │
├──────────────────────────────┤
│ \[Type a message...    ] \[➤]  │ ← Input field
└──────────────────────────────┘
  Powered by {{ Agency Name }}        ← Footer branding
```

### 10.5 Color System

```css
/\* Primary Colors \*/
--primary-50: #EFF6FF;
--primary-100: #DBEAFE;
--primary-500: #3B82F6;  /\* Main brand color \*/
--primary-600: #2563EB;
--primary-700: #1D4ED8;

/\* Neutral Colors \*/
--gray-50: #F9FAFB;
--gray-100: #F3F4F6;
--gray-200: #E5E7EB;
--gray-500: #6B7280;
--gray-700: #374151;
--gray-900: #111827;

/\* Semantic Colors \*/
--success: #10B981;
--warning: #F59E0B;
--error: #EF4444;
--info: #3B82F6;
```

### 10.6 Typography

```css
/\* Font Family \*/
font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;

/\* Font Sizes \*/
--text-xs: 0.75rem;    /\* 12px \*/
--text-sm: 0.875rem;   /\* 14px \*/
--text-base: 1rem;     /\* 16px \*/
--text-lg: 1.125rem;   /\* 18px \*/
--text-xl: 1.25rem;    /\* 20px \*/
--text-2xl: 1.5rem;    /\* 24px \*/
--text-3xl: 1.875rem;  /\* 30px \*/

/\* Font Weights \*/
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
```

---

## 11\. Sicherheit \& Compliance

### 11.1 Authentication \& Authorization

| Requirement | Implementation |
|-------------|----------------|
| Password Storage | bcrypt (cost factor 12) |
| Password Policy | Min 8 chars, 1 uppercase, 1 number |
| JWT Signing | RS256 with key rotation |
| Token Expiry | Access: 15 min, Refresh: 7 days |
| Session Management | Redis-backed, single active session |
| CSRF Protection | SameSite cookies + CSRF token |

### 11.2 Data Protection

| Requirement | Implementation |
|-------------|----------------|
| Encryption at Rest | AES-256 (Supabase default) |
| Encryption in Transit | TLS 1.3 |
| PII Handling | Minimale Speicherung, Pseudonymisierung |
| Data Retention | Chat: 90 Tage, Logs: 30 Tage |
| Right to Deletion | Automated process within 30 days |
| Data Export | JSON export on request |

### 11.3 API Security

```yaml
Rate Limiting:
  - Anonymous: 20 req/min
  - Authenticated: 100 req/min
  - Chat endpoint: 20 req/min per session

Input Validation:
  - All inputs validated via Pydantic
  - SQL injection: Parameterized queries only
  - XSS: Output encoding + CSP headers

CORS Policy:
  - Allowed origins: Explicit whitelist
  - Credentials: Only for own domains
  - Widget: Requires agent-specific token
```

### 11.4 DSGVO Compliance Checklist

* \[ ] Privacy Policy verfügbar
* \[ ] Cookie Consent im Widget
* \[ ] DPA Template verfügbar
* \[ ] Data Processing Records
* \[ ] Right to Access implementiert
* \[ ] Right to Deletion implementiert
* \[ ] Data Portability (Export)
* \[ ] Breach Notification Process
* \[ ] Sub-Processor Liste

---

## 12\. MVP-Phasen \& Timeline

### 12.1 Development Phases

```
Sprint 1: Foundation
├── Project Setup
│   ├── Repository Structure
│   ├── CI/CD Pipeline
│   ├── Development Environment
│   └── Database Schema
├── Authentication
│   ├── Agency Registration
│   ├── Login/Logout
│   ├── Password Reset
│   └── JWT Implementation
└── Basic Dashboard Shell

Sprint 2: Core Agent Features
├── Agent Creation
│   ├── URL Input Form
│   ├── Scraping Pipeline
│   ├── Content Extraction
│   └── Embedding Generation
├── Agent Configuration
│   └── All configurable fields
└── Agent List View

Sprint 3: RAG \& Chat Backend
├── Vector Storage Setup
├── RAG Query Pipeline
├── Chat API Endpoint
├── Conversation Storage
└── Usage Tracking

Sprint 4: Chat Widget
├── Widget Development
│   ├── Preact Component
│   ├── Styling System
│   └── Message Flow
├── Embed Script
└── Session Persistence

Sprint 5: Client Portal
├── Client CRUD
├── Client Login
├── Chat History View
├── Usage Display
└── Embed Code Section

Sprint 6: Billing
├── Stripe Integration
│   ├── Subscription Checkout
│   ├── Webhook Handling
│   └── Plan Enforcement
├── Payment Links
└── Transaction Fee Tracking

Sprint 7: Demo \& Preview
├── In-Dashboard Preview
├── Demo Link Generation
├── Demo Page
└── Screenshot Integration (optional)

Sprint 8: Polish \& Launch Prep
├── Bug Fixes
├── Performance Optimization
├── Error Handling
├── Logging \& Monitoring
└── Documentation
```

### 12.2 Milestones

| Milestone | Target Date | Deliverables |
|-----------|-------------|--------------|
| M1: Foundation | Week 2 | Auth working, DB setup, CI/CD |
| M2: Agent MVP | Week 4 | URL → Agent flow complete |
| M3: Chat MVP | Week 6 | Widget embeddable, Chat works |
| M4: Portal MVP | Week 7 | Client login, Chat history |
| M5: Billing MVP | Week 8 | Subscriptions, Payment links |
| M6: Launch Ready | Week 10 | All features, tested, documented |

---

## 13\. Erfolgskriterien

### 13.1 MVP Success Criteria

#### Funktional

* \[ ] URL → Agent in < 90 Sekunden
* \[ ] Widget lädt in < 500ms
* \[ ] Chat Response TTFB < 2 Sekunden
* \[ ] Widget funktioniert auf 95% getesteter Websites
* \[ ] Scraping Success Rate > 80%
* \[ ] Demo Link funktioniert ohne Login

#### Business

* \[ ] 5 Design Partner nutzen aktiv
* \[ ] Mindestens 1 Partner würde bezahlen
* \[ ] Core Flow (URL → Demo → Sale) < 5 Minuten
* \[ ] NPS > 30 bei Design Partnern

#### Technical

* \[ ] 99.5% Uptime während Soft Launch
* \[ ] Keine kritischen Security Issues
* \[ ] API Response p95 < 500ms
* \[ ] Zero data loss incidents

### 13.2 KPIs nach Launch

| KPI | Month 3 Target | Month 6 Target | Month 12 Target |
|-----|----------------|----------------|-----------------|
| MRR | €3.000 | €10.000 | €50.000 |
| Paying Customers | 30 | 80 | 250 |
| Trial-to-Paid | 15% | 18% | 20% |
| Monthly Churn | < 5% | < 4% | < 3% |
| CAC | €150 | €120 | €100 |
| NPS | 30+ | 40+ | 50+ |

---

## 14\. Appendix

### 14.1 Glossary

| Term | Definition |
|------|------------|
| \*\*Agency\*\* | Platform-Nutzer, der Agents erstellt und verwaltet |
| \*\*Client\*\* | Kunde der Agency, nutzt den AI Agent |
| \*\*Agent\*\* | Konfigurierter AI Chatbot für eine Website |
| \*\*Knowledge Base\*\* | Gesammelte, embeddingte Website-Inhalte |
| \*\*RAG\*\* | Retrieval-Augmented Generation |
| \*\*Embedding\*\* | Vektor-Repräsentation von Text |
| \*\*Widget\*\* | Einbettbares Chat-Interface |
| \*\*Demo Link\*\* | Öffentlich zugänglicher Test-Link |

### 14.2 Pricing Constants

```python
# Plan Limits
PLAN\_LIMITS = {
    "launch": {
        "agents": 5,
        "mini\_messages": 5000,
        "sonnet\_messages": 1000,
        "price\_monthly": 79,
        "price\_yearly": 790,  # 2 months free
    },
    "grow": {
        "agents": 20,
        "mini\_messages": 25000,
        "sonnet\_messages": 5000,
        "price\_monthly": 199,
        "price\_yearly": 1990,
    },
    "scale": {
        "agents": -1,  # Unlimited
        "mini\_messages": 100000,
        "sonnet\_messages": 20000,
        "price\_monthly": 499,
        "price\_yearly": 4990,
    }
}

# Overage Pricing (per message)
OVERAGE\_PRICING = {
    "launch": {"mini": 0.015, "sonnet": 0.04},
    "grow": {"mini": 0.012, "sonnet": 0.035},
    "scale": {"mini": 0.01, "sonnet": 0.03},
}

# Platform Fees
PLATFORM\_FEES = {
    "setup\_maintenance": 0.015,  # 1.5%
    "usage\_recharge": 0.02,      # 2%
}
```

### 14.3 LLM Cost Constants

```python
# Cost per message (in EUR)
LLM\_COSTS = {
    "gpt-4o-mini": 0.000179,      # €0.00018/msg
    "gpt-4o": 0.00299,            # €0.003/msg
    "claude-haiku-3.5": 0.001104, # €0.001/msg
    "claude-sonnet-4": 0.00414,   # €0.004/msg
    "claude-opus-4.5": 0.0069,    # €0.007/msg
}

# Embedding cost
EMBEDDING\_COST\_PER\_1K\_TOKENS = 0.00002  # $0.02/1M = $0.00002/1K

# Assumptions
AVG\_INPUT\_TOKENS = 500
AVG\_OUTPUT\_TOKENS = 200
AVG\_EMBEDDING\_TOKENS\_PER\_PAGE = 1500
```

### 14.4 Environment Variables Template

```bash
# Application
APP\_ENV=development|staging|production
APP\_URL=https://platform.com
API\_URL=https://api.platform.com

# Database
DATABASE\_URL=postgresql://user:pass@host:5432/db
REDIS\_URL=redis://host:6379

# Vector DB
QDRANT\_URL=http://host:6333
QDRANT\_API\_KEY=xxx

# Auth
JWT\_PRIVATE\_KEY=xxx
JWT\_PUBLIC\_KEY=xxx
JWT\_EXPIRY\_MINUTES=15

# Stripe
STRIPE\_SECRET\_KEY=sk\_xxx
STRIPE\_WEBHOOK\_SECRET=whsec\_xxx
STRIPE\_PRICE\_LAUNCH\_MONTHLY=price\_xxx
STRIPE\_PRICE\_GROW\_MONTHLY=price\_xxx
STRIPE\_PRICE\_SCALE\_MONTHLY=price\_xxx

# AI APIs
OPENAI\_API\_KEY=sk-xxx
ANTHROPIC\_API\_KEY=sk-ant-xxx

# Scraping
FIRECRAWL\_API\_KEY=xxx

# Storage
R2\_ACCESS\_KEY=xxx
R2\_SECRET\_KEY=xxx
R2\_BUCKET=platform-assets
R2\_ENDPOINT=https://xxx.r2.cloudflarestorage.com

# Monitoring
SENTRY\_DSN=https://xxx@sentry.io/xxx

# Email
RESEND\_API\_KEY=re\_xxx
EMAIL\_FROM=noreply@platform.com
```

### 14.5 API Response Codes

| Code | Meaning | When to use |
|------|---------|-------------|
| 200 | OK | Successful GET, PATCH |
| 201 | Created | Successful POST |
| 202 | Accepted | Async job started |
| 204 | No Content | Successful DELETE |
| 400 | Bad Request | Invalid input |
| 401 | Unauthorized | Missing/invalid token |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource doesn't exist |
| 409 | Conflict | Duplicate resource |
| 422 | Unprocessable | Validation failed |
| 429 | Too Many Requests | Rate limit hit |
| 500 | Server Error | Unexpected error |
| 503 | Service Unavailable | Maintenance mode |

### 14.6 Testing Strategy

```yaml
Unit Tests:
  Coverage Target: 80%
  Tools: pytest (Python), Jest (TypeScript)
  Focus:
    - RAG pipeline logic
    - Billing calculations
    - Plan limit enforcement

Integration Tests:
  Tools: pytest + httpx
  Focus:
    - API endpoint flows
    - Stripe webhook handling
    - Database transactions

E2E Tests:
  Tools: Playwright
  Coverage:
    - Agency registration → Agent creation → Demo
    - Client login → Chat history view
    - Subscription upgrade flow

Load Tests:
  Tools: k6
  Scenarios:
    - 100 concurrent chat sessions
    - 50 concurrent agent creations
    - 1000 req/min API calls
```

---

## Document History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | Jan 2026 | Claude | Initial PRD creation |

---

**Dieses PRD ist optimiert für die Verwendung mit Claude Code zur MVP-Entwicklung.**

Bei Fragen oder Unklarheiten: Referenziere die entsprechende Section-Nummer (z.B. "Siehe Section 5.1 F-2.1").
