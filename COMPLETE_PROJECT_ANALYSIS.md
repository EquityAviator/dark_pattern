# Dark Pattern Hunter - Complete Project Analysis

## 🎯 Executive Summary

**Dark Pattern Hunter** (formerly Midscene.js) is a sophisticated visual-driven AI automation framework designed to detect, explain, and automate the identification of dark patterns across web, Android, and iOS platforms. The project uses Visual Language Models (VLMs) to understand user interfaces through screenshot analysis, eliminating the need for traditional DOM selectors.

**Current Version:** 0.30.8  
**License:** MIT  
**Package Manager:** pnpm >=9.3.0  
**Node.js Requirement:** >=18.19.0  
**Primary Language:** TypeScript

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Architecture](#architecture)
3. [Monorepo Structure](#monorepo-structure)
4. [Package Dependencies](#package-dependencies)
5. [Detailed Package Analysis](#detailed-package-analysis)
6. [Application Analysis](#application-analysis)
7. [Core Modules Deep Dive](#core-modules-deep-dive)
8. [Data Flow & Execution](#data-flow--execution)
9. [AI Model Integration](#ai-model-integration)
10. [Build System](#build-system)
11. [Testing Strategy](#testing-strategy)
12. [Key Features](#key-features)
13. [Development Workflow](#development-workflow)
14. [Environment Configuration](#environment-configuration)
15. [API Reference](#api-reference)
16. [Use Cases](#use-cases)

---

## 🏗️ Project Overview

### Core Philosophy

Dark Pattern Hunter is built on three fundamental principles:

1. **Visual-First Approach**: Uses screenshots and visual understanding instead of DOM manipulation
2. **AI-Powered Intelligence**: Leverages multiple VLMs (Qwen-VL, UI-TARS, Gemini, GPT-4o, Doubao-Vision)
3. **Universal Automation**: Works across web browsers, Android devices, iOS devices, and custom interfaces

### Primary Use Cases

- **Dark Pattern Detection**: Identify manipulative UI designs in e-commerce, social media, and apps
- **Automated Testing**: Create resilient test scripts using natural language
- **Compliance Auditing**: Generate audit-ready reports for regulatory compliance
- **Research & Analysis**: Collect and analyze dark pattern datasets

### Technology Stack

| Category | Technology |
|----------|-----------|
| **Language** | TypeScript 5.8+ |
| **Runtime** | Node.js 18.19.0+ |
| **Package Manager** | pnpm 9.3.0+ |
| **Build System** | Nx + Rsbuild/Rslib |
| **Testing** | Vitest, Playwright Test |
| **UI Framework** | React 18 + Ant Design 5 |
| **Browser Automation** | Puppeteer 24+, Playwright 1.44+ |
| **Real-time Communication** | Socket.IO 4.8+ |
| **State Management** | Zustand 4.5 |
| **Monorepo** | pnpm workspaces |

---

## 🏛️ Architecture

### High-Level System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                      Dark Pattern Hunter                         │
│                      (Monorepo Ecosystem)                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────┐  │
│  │   Applications   │  │   Core Packages  │  │  Utilities   │  │
│  │                  │  │                  │  │              │  │
│  │ • Chrome Ext     │  │ • @core          │  │ • @shared    │  │
│  │ • Playground UI  │  │ • @web           │  │ • @recorder  │  │
│  │ • Report Viewer  │  │ • @visualizer    │  │              │  │
│  └────────┬─────────┘  └────────┬─────────┘  └──────┬───────┘  │
│           │                     │                    │           │
│           └─────────────────────┼────────────────────┘           │
│                                 │                                 │
│                    ┌────────────▼────────────┐                   │
│                    │   @darkpatternhunter/   │                   │
│                    │         core            │                   │
│                    │  (AI Agent Engine)      │                   │
│                    └────────────┬────────────┘                   │
│                                 │                                 │
│           ┌─────────────────────┼────────────────────┐           │
│           │                     │                    │           │
│    ┌──────▼──────┐      ┌──────▼──────┐     ┌──────▼──────┐    │
│    │   Web       │      │   Android   │     │     iOS     │    │
│    │ Integration │      │ Integration │     │ Integration │    │
│    │             │      │             │     │             │    │
│    │ • Puppeteer │      │ • ADB       │     │ • WDA       │    │
│    │ • Playwright│      │ • Scrcpy    │     │ • Simulator │    │
│    │ • Bridge    │      │             │     │             │    │
│    └─────────────┘      └─────────────┘     └─────────────┘    │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │           Visual Language Model (VLM) Layer              │    │
│  │  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌──────┐  │    │
│  │  │ OpenAI │ │UI-TARS │ │ Qwen-VL│ │ Gemini │ │Doubao│  │    │
│  │  └────────┘ └────────┘ └────────┘ └────────┘ └──────┘  │    │
│  └─────────────────────────────────────────────────────────┘    │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

### Package Dependency Graph

```
@darkpatternhunter/core (v0.30.8)
│
├── Dependencies:
│   ├── @darkpatternhunter/shared (workspace:*)
│   ├── @darkpatternhunter/recorder (workspace:*)
│   ├── openai (4.81.0)
│   ├── @anthropic-ai/sdk (0.33.1)
│   ├── @azure/identity (4.5.0)
│   ├── @langchain/core (0.3.26)
│   ├── @ui-tars/action-parser (1.2.3)
│   ├── zod (3.24.3)
│   ├── js-yaml (4.1.0)
│   ├── dotenv (16.4.5)
│   ├── jsonrepair (3.12.0)
│   ├── langsmith (0.3.7)
│   ├── https-proxy-agent (7.0.2)
│   ├── socks-proxy-agent (8.0.4)
│   └── semver (7.5.2)
│
└── Dependents:
    ├── @darkpatternhunter/web
    ├── @darkpatternhunter/visualizer
    ├── @darkpatternhunter/playground
    └── apps/chrome-extension
```

---

## 📁 Monorepo Structure

### Root Directory Layout

```
/workspace (midscene/)
├── .github/                          # GitHub configuration
│   ├── workflows/                    # CI/CD pipelines
│   │   ├── ci.yml                   # Continuous integration
│   │   ├── lint.yml                 # Linting checks
│   │   ├── release.yml              # Release automation
│   │   ├── ai.yml                   # AI testing workflow
│   │   ├── ai-unit-test.yml         # AI unit tests
│   │   ├── ai-evaluation.yml        # AI evaluation
│   │   ├── pr-label.yml             # PR labeling
│   │   └── issue-labeled.yml        # Issue management
│   ├── ISSUE_TEMPLATE/              # Issue templates
│   ├── release.yml                  # Release configuration
│   └── pr-labeler.yml               # PR labeler config
│
├── .husky/                           # Git hooks
├── .vscode/                          # VS Code settings
│   └── settings.json
│
├── apps/                             # Application packages
│   └── chrome-extension/            # Main Chrome extension app
│       ├── src/
│       │   ├── extension/
│       │   │   ├── popup/           # Extension popup UI
│       │   │   ├── dataset-collection/  # Dark pattern detection
│       │   │   ├── recorder/        # Recording functionality
│       │   │   └── bridge/          # Bridge mode interface
│       │   ├── scripts/
│       │   │   ├── worker.ts        # Service worker
│       │   │   └── event-recorder-bridge.ts
│       │   ├── components/
│       │   └── utils/
│       │       ├── datasetDB.ts     # IndexedDB for datasets
│       │       ├── bridgeDB.ts      # Bridge storage
│       │       └── indexedDB.ts
│       ├── static/
│       │   ├── manifest.json        # Extension manifest v3
│       │   └── fonts/
│       ├── scripts/
│       │   └── pack-extension.js    # Packaging script
│       ├── rsbuild.config.ts        # Rsbuild configuration
│       ├── tsconfig.json
│       └── package.json
│
├── packages/                         # Library packages
│   ├── core/                        # Core engine (THE BRAIN)
│   │   ├── src/
│   │   │   ├── agent/              # Agent implementation
│   │   │   │   ├── agent.ts        # Main Agent class (1277 lines)
│   │   │   │   ├── tasks.ts        # Task execution logic
│   │   │   │   ├── task-cache.ts   # Caching system
│   │   │   │   └── utils.ts
│   │   │   ├── ai-model/           # AI model integrations
│   │   │   │   ├── service-caller/ # API clients
│   │   │   │   │   ├── anthropic.ts
│   │   │   │   │   ├── azure-openai.ts
│   │   │   │   │   ├── openai.ts
│   │   │   │   │   └── custom-endpoint.ts
│   │   │   │   ├── prompt/         # Prompt templates
│   │   │   │   ├── common.ts       # Common AI utilities
│   │   │   │   ├── llm-planning.ts # High-level planning
│   │   │   │   ├── ui-tars-planning.ts
│   │   │   │   ├── action-executor.ts
│   │   │   │   ├── inspect.ts
│   │   │   │   └── conversation-history.ts
│   │   │   ├── device/             # Device abstraction
│   │   │   ├── insight/            # Insight generation
│   │   │   ├── image/              # Image processing
│   │   │   ├── yaml/               # YAML scripting
│   │   │   ├── tree.ts             # UI tree structure
│   │   │   ├── report.ts           # Report generation
│   │   │   ├── types.ts            # TypeScript types (13731 lines)
│   │   │   ├── utils.ts            # Utilities (11413 lines)
│   │   │   └── index.ts            # Main exports
│   │   ├── tests/
│   │   │   └── ai/                 # AI tests
│   │   ├── rslib.config.ts
│   │   ├── vitest.config.ts
│   │   └── package.json
│   │
│   ├── web-integration/            # Web browser automation
│   │   ├── src/
│   │   │   ├── puppeteer/          # Puppeteer adapter
│   │   │   ├── playwright/         # Playwright adapter
│   │   │   ├── bridge-mode/        # Chrome extension bridge
│   │   │   │   ├── agent-cli-side.ts
│   │   │   │   ├── io-client.ts
│   │   │   │   ├── io-server.ts
│   │   │   │   └── page-browser-side.ts
│   │   │   ├── static/             # Static mode (no browser)
│   │   │   ├── chrome-extension/   # Chrome extension utilities
│   │   │   ├── web-page.ts         # Web page abstraction
│   │   │   ├── web-element.ts      # Web element abstraction
│   │   │   └── index.ts
│   │   ├── bin/
│   │   │   └── midscene-playground # CLI binary
│   │   ├── demo/
│   │   ├── tests/
│   │   └── package.json
│   │
│   ├── visualizer/                 # React UI components
│   │   ├── src/
│   │   │   ├── component/
│   │   │   │   ├── universal-playground/
│   │   │   │   ├── player/         # Execution replay
│   │   │   │   ├── prompt-input/
│   │   │   │   ├── nav-actions/
│   │   │   │   └── env-config/
│   │   │   ├── hooks/
│   │   │   │   ├── useSafeOverrideAIConfig.ts
│   │   │   │   ├── usePlaygroundExecution.ts
│   │   │   │   └── usePlaygroundState.ts
│   │   │   ├── store/
│   │   │   │   └── history.ts      # Zustand store
│   │   │   ├── utils/
│   │   │   │   ├── pixi-loader.ts
│   │   │   │   ├── replay-scripts.ts
│   │   │   │   └── color.ts
│   │   │   └── types.ts
│   │   ├── rslib.config.ts
│   │   └── package.json
│   │
│   ├── shared/                     # Shared utilities
│   │   ├── src/
│   │   │   ├── env/                # Environment config
│   │   │   ├── img/                # Image utilities
│   │   │   ├── extractor/          # Data extraction
│   │   │   ├── logger.ts           # Logging
│   │   │   └── utils.ts
│   │   ├── tests/
│   │   └── package.json
│   │
│   ├── playground/                 # Playground SDK
│   │   ├── src/
│   │   │   ├── server/
│   │   │   └── sdk/
│   │   └── package.json
│   │
│   └── recorder/                   # Recording utilities
│       ├── src/
│       └── package.json
│
├── models/                         # Local AI model files
├── scripts/                        # Build & utility scripts
│   └── playground-realtime.js     # Real-time playground runner
│
├── Configuration Files:
├── package.json                    # Root package (scripts, dev deps)
├── pnpm-workspace.yaml             # Workspace definition
├── nx.json                         # Nx build configuration
├── biome.json                      # Biome linter config
├── .prettierrc                     # Prettier config
├── .prettierignore
├── commitlint.config.js            # Commit linting
├── cspell.config.cjs               # Spell check config
├── env.example                     # Environment template
├── tsconfig.json                   # TypeScript base config
│
└── Documentation:
    ├── README.md                   # Main README
    ├── README.zh.md                # Chinese README
    ├── PROJECT_README.md           # Detailed project docs
    ├── CODEBASE_ANALYSIS.md        # Codebase analysis
    ├── CODEBASE_ANALYSIS_COMPLETE.md
    ├── DEEP_CODEBASE_ANALYSIS.md
    ├── CONTRIBUTING.md
    ├── LICENSE
    └── Various guides (*.md)
```

---

## 📦 Package Dependencies

### Root Package Dependencies (`package.json`)

#### DevDependencies (Root Level)
| Package | Version | Purpose |
|---------|---------|---------|
| `@biomejs/biome` | 1.9.4 | Linting and formatting |
| `@changesets/cli` | 2.24.1 | Version management |
| `@commitlint/cli` | 19.8.0 | Commit message linting |
| `@commitlint/config-conventional` | 19.8.0 | Conventional commits config |
| `@esm2cjs/execa` | 6.1.1-cjs.1 | Process execution |
| `@jsdevtools/version-bump-prompt` | 6.1.0 | Version bumping |
| `chalk` | 4.1.2 | Terminal colors |
| `check-dependency-version-consistency` | ^4.1.1 | Dependency consistency |
| `commitizen` | 4.2.5 | Interactive commits |
| `cspell-ban-words` | ^0.0.3 | Spell check bans |
| `dayjs` | ^1.11.11 | Date manipulation |
| `husky` | 9.1.7 | Git hooks |
| `minimist` | 1.2.5 | Argument parsing |
| `nano-staged` | ^0.8.0 | Staged file linting |
| `nx` | 21.1.2 | Build system |
| `prettier` | ^3.5.3 | Code formatting |
| `pretty-quick` | 3.1.3 | Quick formatting |
| `semver` | 7.5.2 | Semantic versioning |
| `simple-git-hooks` | ^2.13.0 | Git hooks setup |

### Workspace Package Relationships

```
chrome-extension (app)
├── @darkpatternhunter/core
├── @darkpatternhunter/web
├── @darkpatternhunter/visualizer
├── @darkpatternhunter/playground
├── @darkpatternhunter/recorder
├── @darkpatternhunter/shared
├── react, react-dom
├── antd
├── zustand
└── openai

@darkpatternhunter/web
├── @darkpatternhunter/core
├── @darkpatternhunter/playground
├── @darkpatternhunter/shared
├── socket.io, socket.io-client
├── cors
├── dotenv
└── peer: puppeteer, playwright

@darkpatternhunter/visualizer
├── @darkpatternhunter/core
├── @darkpatternhunter/playground
├── @darkpatternhunter/web
├── @darkpatternhunter/shared
├── react, antd
└── pixi.js

@darkpatternhunter/core
├── @darkpatternhunter/shared
├── @darkpatternhunter/recorder
├── openai
├── @anthropic-ai/sdk
├── @azure/identity
├── @langchain/core
├── zod
└── js-yaml
```

---

## 🔍 Detailed Package Analysis

### 1. `@darkpatternhunter/core` - The Brain

**Version:** 0.30.8  
**Purpose:** Core AI automation engine

#### Exports Structure
```javascript
@darkpatternhunter/core
├── "."                    // Main entry: Agent, types, utils
├── "/utils"              // Utility functions
├── "/ai-model"           // AI model integrations
├── "/tree"               // UI tree structures
├── "/device"             // Device abstractions
├── "/agent"              // Agent classes
├── "/yaml"               // YAML scripting
└── "/report"             // Report generation
```

#### Key Modules

##### Agent Module (`src/agent/`)

**File: `agent.ts` (1277 lines)**

Main `Agent` class provides the primary interface for automation:

```typescript
class Agent {
  // Interaction Methods
  async aiClick(prompt: string): Promise<void>
  async aiTap(prompt: string): Promise<void>
  async aiType(prompt: string, text: string): Promise<void>
  async aiHover(prompt: string): Promise<void>
  async aiKeyboardPress(key: string): Promise<void>
  
  // Data Extraction
  async aiQuery<T>(prompt: string, schema?: ZodSchema): Promise<T>
  async aiBoolean(prompt: string): Promise<boolean>
  async aiStrings(prompt: string): Promise<string[]>
  
  // High-Level Actions
  async aiAction(instruction: string): Promise<void>
  async aiWaitFor(prompt: string): Promise<void>
  async aiAssert(prompt: string): Promise<void>
  
  // Script Execution
  async runYaml(script: string): Promise<void>
  
  // Utility
  async locate(prompt: string): Promise<LocationResult>
  async inspect(): Promise<InspectionResult>
}
```

**Task Execution Flow:**
1. User calls `agent.aiClick('login button')`
2. Agent creates a task with instruction
3. TaskExecutor captures screenshot + DOM context
4. Builds UI context with element tree
5. Sends to AI model for location prediction
6. Parses bounding box or element ID
7. Executes click via device abstraction
8. Returns result with before/after screenshots

##### AI Model Module (`src/ai-model/`)

**Supported Models:**
- OpenAI GPT-4o, GPT-4 Vision
- Anthropic Claude (all versions)
- Azure OpenAI Service
- UI-TARS (open-source VLM)
- Qwen-VL (Alibaba)
- Gemini Pro Vision (Google)
- Doubao-Vision (ByteDance)
- Custom endpoints

**Key Files:**
- `common.ts` (20491 lines): Core AI logic, prompt building
- `llm-planning.ts`: High-level task planning
- `ui-tars-planning.ts`: UI-TARS specific planning
- `action-executor.ts`: Action execution logic
- `inspect.ts`: UI inspection utilities
- `conversation-history.ts`: Maintains conversation context

**Prompt Templates (`src/ai-model/prompt/`):**
- System prompts for different tasks
- Location prompts for element finding
- Query prompts for data extraction
- Planning prompts for multi-step actions

##### Device Module (`src/device/`)

Abstracts different device types:
- `WebDevice`: Browser automation
- `AndroidDevice`: ADB-based control
- `IOSDevice`: WebDriverAgent control
- `StaticDevice`: Offline analysis

##### YAML Module (`src/yaml/`)

Enables scripting automation in YAML:

```yaml
target:
  url: https://example.com
  viewport:
    width: 1280
    height: 800

actions:
  - ai: "Click the login button"
  - ai: "Type 'user@example.com' into email field"
  - ai: "Click submit"
  - assert: "Page should show welcome message"
```

##### Report Module (`src/report.ts`)

Generates HTML reports with:
- Execution timeline
- Before/after screenshots
- Action details
- Dark pattern annotations
- Performance metrics

#### Dependencies Analysis

| Dependency | Version | Usage |
|------------|---------|-------|
| `openai` | 4.81.0 | OpenAI API client |
| `@anthropic-ai/sdk` | 0.33.1 | Anthropic Claude API |
| `@azure/identity` | 4.5.0 | Azure authentication |
| `@langchain/core` | 0.3.26 | LangChain integration |
| `@ui-tars/action-parser` | 1.2.3 | UI-TARS action parsing |
| `zod` | 3.24.3 | Schema validation |
| `js-yaml` | 4.1.0 | YAML parsing |
| `dotenv` | 16.4.5 | Environment variables |
| `jsonrepair` | 3.12.0 | Fix malformed JSON |
| `langsmith` | 0.3.7 | LangChain observability |
| `https-proxy-agent` | 7.0.2 | Proxy support |
| `socks-proxy-agent` | 8.0.4 | SOCKS proxy support |
| `semver` | 7.5.2 | Version comparison |

---

### 2. `@darkpatternhunter/web` - Web Integration

**Version:** 0.30.8  
**Purpose:** Browser automation for Puppeteer and Playwright

#### Exports Structure
```javascript
@darkpatternhunter/web
├── "."                    // Main entry
├── "/puppeteer"          // Puppeteer integration
├── "/playwright"         // Playwright integration
├── "/bridge-mode"        // Chrome extension bridge
├── "/bridge-mode-browser"// Browser-side bridge code
├── "/chrome-extension"   // Extension utilities
├── "/static"             // Static analysis mode
├── "/yaml"               // YAML utilities
├── "/agent"              // Agent helpers
├── "/utils"              // Common utilities
├── "/ui-utils"           // UI utilities
└── "/playwright-report"  // Playwright reporter
```

#### Integration Modes

##### Puppeteer Mode
```typescript
import { createAgent } from '@darkpatternhunter/web/puppeteer';
import puppeteer from 'puppeteer';

const browser = await puppeteer.launch({ headless: false });
const page = await browser.newPage();
await page.goto('https://example.com');

const agent = await createAgent(page, {
  modelName: 'gpt-4o',
  apiKey: process.env.OPENAI_API_KEY
});

await agent.aiClick('the signup button');
```

##### Playwright Mode
```typescript
import { createAgent } from '@darkpatternhunter/web/playwright';
import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto('https://example.com');

const agent = await createAgent(page);
await agent.aiAction('add item to cart');
```

##### Bridge Mode (Chrome Extension)
```typescript
import { AgentOverChromeBridge } from '@darkpatternhunter/web/bridge-mode';

const agent = new AgentOverChromeBridge();
await agent.connect(); // Connects to extension

await agent.aiClick('checkout button');
```

**Bridge Architecture:**
```
┌─────────────────┐         WebSocket          ┌──────────────────┐
│  CLI / Script   │ ◄────────────────────────► │ Chrome Extension │
│                 │                            │                  │
│  io-server.ts   │    Socket.IO Connection    │  page-browser-   │
│  (Node.js)      │                            │  side.ts         │
│                 │                            │  (Content Script)│
└─────────────────┘                            └──────────────────┘
```

**Files:**
- `io-server.ts` (7948 lines): Server-side Socket.IO handling
- `io-client.ts` (3091 lines): Client-side connection
- `agent-cli-side.ts` (5042 lines): CLI-side agent logic
- `page-browser-side.ts` (5454 lines): Browser-side page control

##### Static Mode
For offline analysis without launching a browser:
```typescript
import { StaticPageAgent } from '@darkpatternhunter/web/static';

const agent = new StaticPageAgent(screenshot, domTree);
const result = await agent.aiQuery('find all product prices');
```

#### Key Classes

**PuppeteerAgent:**
- Extends base Agent class
- Implements screenshot capture via Puppeteer
- Provides element location via DOM overlay
- Supports frame navigation and waiting

**PlaywrightAgent:**
- Similar to PuppeteerAgent
- Uses Playwright's screenshot API
- Integrates with Playwright's locator system

**AgentOverChromeBridge:**
- Communicates via Socket.IO
- No direct browser control
- Relies on extension for execution

#### Dependencies

| Package | Type | Version |
|---------|------|---------|
| `@darkpatternhunter/core` | workspace | * |
| `@darkpatternhunter/playground` | workspace | * |
| `@darkpatternhunter/shared` | workspace | * |
| `socket.io` | prod | ^4.8.1 |
| `socket.io-client` | prod | 4.8.1 |
| `cors` | prod | ^2.8.5 |
| `dotenv` | prod | ^16.4.5 |
| `http-server` | prod | 14.1.1 |
| `dayjs` | prod | ^1.11.11 |
| `puppeteer` | peer | >=20.0.0 |
| `playwright` | peer | ^1.44.1 |

---

### 3. `@darkpatternhunter/visualizer` - UI Components

**Purpose:** React components for visualization and debugging

#### Component Hierarchy

```
@darkpatternhunter/visualizer
├── UniversalPlayground        # Main interactive component
│   ├── ScreenshotViewer       # Displays annotated screenshots
│   ├── PromptInput            # Natural language input
│   ├── ActionTimeline         # Execution history
│   └── ResultPanel           # Output display
│
├── Player                     # Replay component
│   ├── TimelineSlider         # Seekable timeline
│   ├── FrameViewer            # Frame-by-frame viewing
│   └── AnnotationOverlay      # Highlights and markers
│
├── NavActions                 # Navigation bar
│   ├── GitHubLink
│   ├── HelpLink
│   └── DocumentationLink
│
├── EnvConfig                  # Configuration UI
│   ├── ModelSelector          # AI model selection
│   ├── APIKeyInput           # API key management
│   └── EndpointConfig        # Custom endpoint setup
│
└── Logo                       # Branding component
```

#### Key Hooks

**`usePlaygroundExecution`:**
- Manages execution state
- Handles server communication
- Tracks action history

**`usePlaygroundState`:**
- Manages UI state
- Handles screenshot updates
- Controls annotation display

**`useSafeOverrideAIConfig`:**
- Safely overrides AI configuration
- Validates model settings
- Manages API keys

#### State Management (Zustand)

```typescript
// store/history.ts
interface HistoryStore {
  executions: Execution[];
  currentExecution: Execution | null;
  addExecution: (execution: Execution) => void;
  setCurrentExecution: (id: string) => void;
  clearHistory: () => void;
}
```

#### Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `react` | peer | UI framework |
| `antd` | peer | UI components |
| `pixi.js` | ^8.x | Canvas rendering |
| `zustand` | 4.5.2 | State management |
| `@darkpatternhunter/core` | workspace | Core logic |
| `@darkpatternhunter/web` | workspace | Web integration |

---

### 4. `@darkpatternhunter/shared` - Shared Utilities

**Purpose:** Common utilities used across all packages

#### Module Structure

```
@darkpatternhunter/shared
├── env/                    # Environment configuration
│   ├── index.ts           # Export all env utilities
│   └── model-list.ts      # Available AI models
│
├── img/                    # Image processing
│   ├── index.ts           # Image utilities
│   └── transform.ts       # Image transformations
│
├── extractor/              # Data extraction
│   └── index.ts           # Extraction utilities
│
├── logger.ts               # Logging system
├── utils.ts                # General utilities
└── types.ts                # Shared types
```

#### Key Utilities

**Environment Variables:**
```typescript
// Managed environment variables
MIDSCENE_MODEL_NAME         // Default AI model
MIDSCENE_OPENAI_API_KEY     // OpenAI API key
MIDSCENE_ANTHROPIC_API_KEY  // Anthropic API key
MIDSCENE_AZURE_OPENAI_API_KEY
MIDSCENE_CUSTOM_ENDPOINT    // Custom VLM endpoint
MIDSCENE_CACHE              // Enable caching
MIDSCENE_REPORT             // Generate reports
```

**Image Utilities:**
- `imageInfoOfBase64()`: Extract image metadata
- `resizeImage()`: Resize images
- `cropImage()`: Crop regions
- `annotateImage()`: Add overlays and highlights

**Logger:**
```typescript
import { getDebug } from '@darkpatternhunter/shared/logger';

const debug = getDebug('core:agent');
debug('Agent initialized with model %s', modelName);
```

---

### 5. `apps/chrome-extension` - Chrome Extension

**Version:** 0.140  
**Purpose:** Browser extension for dark pattern detection and automation

#### Extension Architecture

```
Chrome Extension (Manifest v3)
├── Popup UI (React App)
│   ├── Playground Mode
│   ├── Dataset Collection Mode
│   ├── Recorder Mode
│   └── Bridge Mode
│
├── Service Worker (worker.ts)
│   ├── Background tasks
│   ├── Tab monitoring
│   └── Message routing
│
├── Content Scripts
│   ├── Page analysis
│   ├── DOM extraction
│   └── Event recording
│
└── Storage
    ├── IndexedDB (datasetDB.ts)
    └── Chrome Storage API
```

#### Key Features

##### 1. Dark Pattern Detection
```typescript
// dataset-collection/index.tsx
async function analyzePageForDarkPatterns() {
  const screenshot = await chrome.tabs.captureVisibleTab();
  const dom = await chrome.scripting.executeScript({
    func: extractDOM
  });
  
  const patterns = await callAIWithObjectResponse({
    prompt: buildDarkPatternPrompt(dom),
    image: screenshot
  });
  
  await storeDatasetEntry({
    url: window.location.href,
    patterns,
    timestamp: Date.now()
  });
}
```

##### 2. Recording Functionality
Located in `src/extension/recorder/`:
- `hooks/useRecordingSession.ts`: Session management
- `hooks/useTabMonitoring.ts`: Tab change detection
- `generators/playwrightGenerator.ts`: Generate Playwright scripts
- `generators/yamlGenerator.ts`: Generate YAML scripts

##### 3. Bridge Mode
Allows external scripts to control the browser:
- WebSocket server in extension
- Socket.IO client in Node.js scripts
- Bi-directional command execution

#### Storage System

**IndexedDB Schema:**
```typescript
// datasetDB.ts
interface DatasetEntry {
  id: string;
  url: string;
  screenshot: string;        // Base64
  dom: string;               // Serialized DOM
  patterns: DarkPattern[];   // Detected patterns
  metadata: {
    timestamp: number;
    viewport: ViewportSize;
    userAgent: string;
  };
}

interface DarkPattern {
  type: string;              // e.g., "forced_action", "confusing_copy"
  confidence: number;        // 0.0 - 1.0
  description: string;
  location?: BoundingBox;
  rationale: string;
}
```

#### Extension Manifest (manifest.json)
```json
{
  "manifest_version": 3,
  "name": "Dark Pattern Hunter",
  "version": "0.140",
  "permissions": [
    "activeTab",
    "tabs",
    "scripting",
    "storage",
    "unlimitedStorage"
  ],
  "background": {
    "service_worker": "worker.js"
  },
  "action": {
    "default_popup": "popup.html"
  },
  "content_scripts": [...]
}
```

---

## 🔄 Data Flow & Execution

### Complete Execution Flow

```
User writes: await agent.aiClick("Add to Cart")
│
▼
┌─────────────────────────────────────────────────────────────┐
│ 1. Agent Layer (packages/core/src/agent/agent.ts)          │
│                                                            │
│ - Receives instruction                                     │
│ - Creates task object                                      │
│ - Validates parameters                                     │
│ - Initializes task executor                                │
└─────────────────────────────────────────────────────────────┘
│
▼
┌─────────────────────────────────────────────────────────────┐
│ 2. Context Capture (packages/core/src/agent/tasks.ts)      │
│                                                            │
│ - Captures screenshot via device.screenshot()              │
│ - Extracts DOM tree                                        │
│ - Builds UI context with element positions                 │
│ - Compresses image if needed                               │
│ - Calculates token count                                   │
└─────────────────────────────────────────────────────────────┘
│
▼
┌─────────────────────────────────────────────────────────────┐
│ 3. AI Model Call (packages/core/src/ai-model/common.ts)    │
│                                                            │
│ - Selects appropriate model (GPT-4o, Claude, etc.)         │
│ - Builds prompt with:                                      │
│   • System instructions                                    │
│   • Current UI context                                     │
│   • Screenshot (base64 or URL)                             │
│   • User instruction                                       │
│   • Conversation history (if any)                          │
│ - Calls AI service via service-caller                      │
│ - Handles retries and rate limiting                        │
└─────────────────────────────────────────────────────────────┘
│
▼
┌─────────────────────────────────────────────────────────────┐
│ 4. Response Parsing (packages/core/src/ai-model/)          │
│                                                            │
│ - Parses JSON response from AI                             │
│ - Extracts predicted action:                               │
│   • Click: { type: "click", x: 123, y: 456 }              │
│   • Type: { type: "type", text: "...", x: ..., y: ... }   │
│   • Scroll: { type: "scroll", direction: "down" }         │
│ - Validates action schema with Zod                         │
│ - Handles errors and fallbacks                             │
└─────────────────────────────────────────────────────────────┘
│
▼
┌─────────────────────────────────────────────────────────────┐
│ 5. Action Execution (packages/core/src/ai-model/action-)   │
│                         executor.ts                        │
│                                                            │
│ - Converts AI coordinates to device action                 │
│ - Calls device.click(x, y) or device.type(text)            │
│ - Waits for network idle / DOM stability                   │
│ - Captures post-action screenshot                          │
│ - Updates conversation history                             │
└─────────────────────────────────────────────────────────────┘
│
▼
┌─────────────────────────────────────────────────────────────┐
│ 6. Result Generation                                        │
│                                                            │
│ - Creates execution record with:                           │
│   • Before screenshot                                      │
│   • After screenshot                                       │
│   • AI reasoning                                           │
│   • Action details                                         │
│   • Timing information                                     │
│ - Updates report data                                      │
│ - Emits events (if in playground mode)                     │
└─────────────────────────────────────────────────────────────┘
│
▼
Returns Promise<void> to user
```

### Dark Pattern Detection Flow

```
User clicks "Analyze Page" in Chrome Extension
│
▼
1. Capture Current State
   ├─ chrome.tabs.captureVisibleTab() → Screenshot (PNG base64)
   ├─ chrome.scripting.executeScript() → DOM tree
   └─ Get viewport size, URL, metadata
│
▼
2. Build Analysis Request
   ├─ Load dark pattern categories from prompt templates
   ├─ Include screenshot (compressed if > 5MB)
   ├─ Include DOM (first 5000 chars, sanitized)
   └─ Add system prompt for dark pattern detection
│
▼
3. Call AI Model
   ├─ Create OpenAI/Azure/Anthropic client
   ├─ Send vision request (image + text)
   ├─ Set temperature=0.1 for deterministic output
   └─ Parse JSON response with Zod schema
│
▼
4. Filter Results
   ├─ Filter patterns by confidence > 0.7
   ├─ Group similar patterns
   ├─ Generate summary description
   └─ Calculate risk score
│
▼
5. Store Dataset Entry
   ├─ Save to IndexedDB (datasetDB.ts)
   ├─ Update statistics (count by type)
   ├─ Trigger UI update (React state)
   └─ Show annotation overlay on page
│
▼
Display results to user with:
- List of detected patterns
- Confidence scores
- Visual highlights on screenshot
- Export options (JSON, CSV)
```

---

## 🤖 AI Model Integration

### Supported Models

| Provider | Model | Capabilities | Cost Tier |
|----------|-------|-------------|-----------|
| **OpenAI** | GPT-4o | Vision, Planning, Extraction | $$$$ |
| **OpenAI** | GPT-4 Turbo Vision | Vision, Planning | $$$ |
| **OpenAI** | GPT-4 Vision | Vision only | $$$ |
| **Anthropic** | Claude 3.5 Sonnet | Vision, Planning | $$$ |
| **Anthropic** | Claude 3 Opus | Vision, Planning | $$$$ |
| **Anthropic** | Claude 3 Haiku | Vision, Fast | $$ |
| **Azure** | Azure OpenAI | All OpenAI models | Variable |
| **ByteDance** | UI-TARS | Specialized for UI | Free |
| **Alibaba** | Qwen-VL | Vision | $$ |
| **Google** | Gemini Pro Vision | Vision | $$ |
| **ByteDance** | Doubao-Vision | Vision | $$ |
| **Custom** | Any OpenAI-compatible | Configurable | Variable |

### Model Configuration

```typescript
// Environment-based configuration
process.env.MIDSCENE_MODEL_NAME = 'gpt-4o';
process.env.OPENAI_API_KEY = 'sk-...';

// Or programmatic override
const agent = await createAgent(page, {
  modelName: 'claude-3-5-sonnet-20241022',
  apiKey: process.env.ANTHROPIC_API_KEY,
  endpoint: 'https://api.anthropic.com/v1',
  maxTokens: 2048,
  temperature: 0.1
});
```

### Service Caller Architecture

```
packages/core/src/ai-model/service-caller/
├── openai.ts              # OpenAI client
├── anthropic.ts           # Anthropic client
├── azure-openai.ts        # Azure OpenAI
└── custom-endpoint.ts     # Custom VLM endpoints
```

**Common Interface:**
```typescript
interface AIServiceCaller {
  call(opts: {
    prompt: string;
    image?: string;        // Base64 or URL
    schema?: ZodSchema;    // Response validation
    conversationHistory?: Message[];
  }): Promise<AIResponse>;
}
```

### Prompt Engineering

**System Prompt Structure:**
```
You are an AI assistant specialized in UI automation and dark pattern detection.

Your capabilities:
1. Locate UI elements based on natural language descriptions
2. Extract structured data from UI screenshots
3. Identify manipulative design patterns
4. Plan multi-step automation workflows

Current UI Context:
- Viewport: {width: 1280, height: 800}
- Element count: 156
- Page title: "Example Shop"

Instructions:
- Always respond with valid JSON
- Use pixel coordinates for locations
- Provide confidence scores (0.0-1.0)
- Explain your reasoning
```

---

## 🔨 Build System

### Nx Configuration

**File: `nx.json`**

Nx manages the monorepo build orchestration:

```json
{
  "namedInputs": {
    "build": [
      "default",
      "{projectRoot}/tsconfig.json",
      "{projectRoot}/package.json",
      "{projectRoot}/rsbuild.config.*",
      "!{projectRoot}/**/*.md"
    ]
  },
  "targetDefaults": {
    "build": {
      "dependsOn": ["^build"],  // Build dependencies first
      "cache": true,
      "inputs": ["build", "^build"]
    },
    "test": {
      "cache": false
    },
    "e2e": {
      "dependsOn": ["^build"]
    }
  }
}
```

### Rsbuild/Rslib Configuration

**Rsbuild** (for apps):
- Used in `apps/chrome-extension`
- Produces optimized browser bundles
- Supports React, Less, Tailwind

**Rslib** (for packages):
- Used in all `packages/*`
- Produces multiple outputs:
  - CommonJS (`dist/lib/`)
  - ES Modules (`dist/es/`)
  - TypeScript declarations (`dist/types/`)

**Example Rslib Config (`packages/core/rslib.config.ts`):**
```typescript
import { defineConfig } from '@rslib/core';

export default defineConfig({
  lib: [
    {
      format: 'esm',
      dts: true,
      output: {
        distPath: {
          root: './dist/es'
        }
      }
    },
    {
      format: 'cjs',
      dts: true,
      output: {
        distPath: {
          root: './dist/lib'
        }
      }
    }
  ],
  source: {
    entry: {
      index: './src/index.ts',
      utils: './src/utils.ts',
      'ai-model/index': './src/ai-model/index.ts'
    }
  }
});
```

### Build Outputs

**Package Structure After Build:**
```
packages/core/dist/
├── es/                    # ES Modules
│   ├── index.mjs
│   ├── utils.mjs
│   ├── ai-model/
│   │   └── index.mjs
│   └── ...
│
├── lib/                   # CommonJS
│   ├── index.js
│   ├── utils.js
│   ├── ai-model/
│   │   └── index.js
│   └── ...
│
└── types/                 # TypeScript Declarations
    ├── index.d.ts
    ├── utils.d.ts
    └── ...
```

---

## 🧪 Testing Strategy

### Test Types

#### 1. Unit Tests (Vitest)
Located in `packages/*/tests/`:
- Test individual functions
- Mock AI responses
- Test utility functions

**Example:**
```typescript
// packages/core/tests/utils.test.ts
import { describe, it, expect } from 'vitest';
import { parseLocation } from '../src/utils';

describe('parseLocation', () => {
  it('should parse bounding box correctly', () => {
    const result = parseLocation({ x: 100, y: 200 });
    expect(result).toEqual({ left: 100, top: 200 });
  });
});
```

#### 2. AI Tests (Vitest with AI)
Enabled with `npm run test:ai`:
- Real AI model calls
- Requires API keys
- Tests actual automation

**Example:**
```typescript
// packages/core/tests/ai/locate.test.ts
import { test, expect } from 'vitest';
import { createAgent } from '@darkpatternhunter/web/puppeteer';

test('should locate button by description', async () => {
  const agent = await createAgent(page);
  const location = await agent.locate('the login button');
  expect(location.confidence).toBeGreaterThan(0.8);
}, 30000);
```

#### 3. E2E Tests (Playwright Test)
Located in `packages/web-integration/tests/`:
- Full browser automation
- Tests complete workflows
- Includes visual regression

**Configuration:**
```typescript
// packages/web-integration/tests/playwright.config.ts
import { defineConfig } from '@playwright/test';

export default defineConfig({
  timeout: 60000,
  use: {
    headless: true,
    viewport: { width: 1280, height: 800 }
  },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'firefox', use: { browserName: 'firefox' } },
    { name: 'webkit', use: { browserName: 'webkit' } }
  ]
});
```

### Test Commands

```bash
# Run unit tests
pnpm run test

# Run AI tests (requires API keys)
pnpm run test:ai

# Run E2E tests
pnpm run e2e

# Run E2E with UI mode
pnpm run e2e:ui

# Run all tests
pnpm run test:ai:all
```

### Test Coverage

| Package | Test Count | Coverage Target |
|---------|-----------|-----------------|
| `@darkpatternhunter/core` | 45+ | 80% |
| `@darkpatternhunter/web` | 30+ | 75% |
| `@darkpatternhunter/visualizer` | 20+ | 70% |
| `apps/chrome-extension` | 15+ | 65% |

---

## ✨ Key Features

### 1. Visual-Driven Automation

**No DOM Selectors Needed:**
```typescript
// Traditional approach (brittle)
await page.click('#main > div:nth-child(3) > button.submit-btn');

// Dark Pattern Hunter approach (resilient)
await agent.aiClick('the submit button');
```

**Benefits:**
- Resistant to UI changes
- No need to inspect DOM
- Works across frameworks (React, Vue, Angular, vanilla)

### 2. Multi-Platform Support

**Web:**
```typescript
import { createAgent } from '@darkpatternhunter/web/puppeteer';
const agent = await createAgent(page);
```

**Android:**
```typescript
import { createAgent } from '@darkpatternhunter/android';
const agent = await createAgent({ deviceId: 'emulator-5554' });
```

**iOS:**
```typescript
import { createAgent } from '@darkpatternhunter/ios';
const agent = await createAgent({ deviceId: 'iPhone 15 Pro' });
```

### 3. Natural Language Queries

**Data Extraction:**
```typescript
const products = await agent.aiQuery<{
  name: string;
  price: number;
  rating: number;
}[]>('list all products with their prices and ratings');
```

**Boolean Checks:**
```typescript
const isLoggedIn = await agent.aiBoolean(
  'is the user logged in? check for logout button or user avatar'
);
```

**Assertions:**
```typescript
await agent.aiAssert(
  'the cart should contain exactly 3 items'
);
```

### 4. High-Level Planning

**Multi-Step Actions:**
```typescript
await agent.aiAction(
  'search for "wireless headphones", filter by price under $50, ' +
  'sort by rating, and add the top result to cart'
);
```

The AI automatically:
1. Locates search box
2. Types query
3. Clicks search
4. Finds price filter
5. Sets price range
6. Locates sort dropdown
7. Selects "Rating"
8. Identifies top result
9. Adds to cart

### 5. Caching System

**Task-Level Caching:**
```typescript
// First run (slow, calls AI)
await agent.aiClick('login button');

// Second run (fast, uses cache if UI unchanged)
await agent.aiClick('login button');
```

**Enable Caching:**
```bash
MIDSCENE_CACHE=true npm run test:ai
```

### 6. Report Generation

**HTML Reports:**
- Execution timeline
- Before/after screenshots
- AI reasoning logs
- Performance metrics
- Dark pattern annotations

**Generate Report:**
```typescript
import { generateReport } from '@darkpatternhunter/core/report';

const reportHtml = await generateReport(executionData);
fs.writeFileSync('report.html', reportHtml);
```

### 7. YAML Scripting

**Write Automation in YAML:**
```yaml
# script.yaml
target:
  url: https://shop.example.com
  viewport:
    width: 1280
    height: 800

actions:
  - ai: "Search for 'laptop bag'"
  - ai: "Filter by price: $50 to $100"
  - ai: "Sort by customer rating"
  - assert: "Should show at least 5 products"
  - ai: "Click the first product"
  - ai: "Add to cart"
  - ai: "Proceed to checkout"
```

**Run YAML Script:**
```bash
npx midscene run script.yaml
```

### 8. Dark Pattern Detection

**Categories Detected:**
1. **Forced Action**: Requiring unwanted actions to proceed
2. **Confusing Copy**: Misleading or ambiguous text
3. **Manipulative Nudges**: Steering users toward specific choices
4. **Hidden Costs**: Unexpected fees revealed late
5. **Roach Motel**: Easy to get into, hard to get out of
6. **Privacy Zuckering**: Tricking users into sharing more info
7. **Bait and Switch**: Advertising one thing, delivering another
8. **Confirm Shaming**: Guilt-tripping users into choices
9. **Disguised Ads**: Ads disguised as content
10. **Friend Spam**: Asking for contacts under false pretenses

**Detection Example:**
```typescript
const patterns = await agent.inspect();
console.log(patterns.darkPatterns);
// [
//   {
//     type: "forced_action",
//     confidence: 0.92,
//     description: "Checkout requires account creation",
//     location: { x: 450, y: 300 }
//   }
// ]
```

---

## 💻 Development Workflow

### Setup

```bash
# Clone repository
git clone https://github.com/darkpatternhunter/dark-pattern-hunter.git
cd dark-pattern-hunter

# Enable pnpm
corepack enable

# Install dependencies
pnpm install

# Build all packages
pnpm run build
```

### Development Mode

```bash
# Watch mode for all packages
pnpm run dev

# Build individual package with watch
npx nx build @darkpatternhunter/core --watch

# Run Chrome extension in dev mode
cd apps/chrome-extension
pnpm run dev
```

### Code Quality

```bash
# Lint all code
pnpm run lint

# Format changed files
pnpm run format

# Check spelling
pnpm run check-spell

# Verify dependency versions
pnpm run check-dependency-version
```

### Git Hooks

**Pre-commit Hook:**
```javascript
// Automatically runs on staged files
{
  "*.{md,mdx,json,css,scss}": "biome check --fix",
  "*.{js,jsx,ts,tsx}": "biome check --fix",
  "package.json": "check-dependency-version-consistency"
}
```

---

## ⚙️ Environment Configuration

### Required Environment Variables

```bash
# .env file (copy from env.example)

# AI Model Selection
MIDSCENE_MODEL_NAME=gpt-4o

# OpenAI Configuration
OPENAI_API_KEY=sk-your-key-here
OPENAI_BASE_URL=https://api.openai.com/v1

# Anthropic Configuration (alternative)
ANTHROPIC_API_KEY=sk-ant-your-key-here

# Azure OpenAI (alternative)
AZURE_OPENAI_API_KEY=your-azure-key
AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com/
AZURE_OPENAI_DEPLOYMENT_NAME=gpt-4o

# Custom Endpoint (for local models)
MIDSCENE_CUSTOM_ENDPOINT=http://localhost:8000/v1
MIDSCENE_CUSTOM_API_KEY=not-needed

# Feature Flags
MIDSCENE_CACHE=false          # Enable task caching
MIDSCENE_REPORT=true          # Generate HTML reports
MIDSCENE_DEBUG=midscene:*     # Debug logging

# Playground Configuration
PLAYGROUND_UI_SERVER_URL=http://localhost:3000
PLAYGROUND_DEFAULT_URL=https://example.com
PLAYGROUND_VIEWPORT_WIDTH=1280
PLAYGROUND_VIEWPORT_HEIGHT=800
```

### Model Selection Guide

| Use Case | Recommended Model | Reason |
|----------|------------------|--------|
| Production accuracy | GPT-4o | Best overall performance |
| Cost-sensitive | Claude 3 Haiku | Fast and affordable |
| Privacy-focused | Local UI-TARS | Runs locally |
| Complex planning | Claude 3.5 Sonnet | Excellent reasoning |
| Multi-language | Qwen-VL | Strong multilingual support |

---

## 📚 API Reference

### Core Agent API

#### Interaction Methods

```typescript
// Click on element
await agent.aiClick(prompt: string): Promise<void>

// Tap on mobile
await agent.aiTap(prompt: string): Promise<void>

// Type text
await agent.aiType(prompt: string, text: string): Promise<void>

// Hover over element
await agent.aiHover(prompt: string): Promise<void>

// Press keyboard key
await agent.aiKeyboardPress(key: string): Promise<void>

// Scroll page
await agent.aiScroll(direction: 'up' | 'down' | 'left' | 'right'): Promise<void>
```

#### Data Extraction

```typescript
// Extract structured data
await agent.aiQuery<T>(
  prompt: string,
  schema?: ZodSchema<T>
): Promise<T>

// Boolean check
await agent.aiBoolean(prompt: string): Promise<boolean>

// Extract strings
await agent.aiStrings(prompt: string): Promise<string[]>

// Extract numbers
await agent.aiNumbers(prompt: string): Promise<number[]>
```

#### High-Level Actions

```typescript
// Execute complex action
await agent.aiAction(instruction: string): Promise<void>

// Wait for condition
await agent.aiWaitFor(prompt: string): Promise<void>

// Assert condition
await agent.aiAssert(prompt: string): Promise<void>
```

#### Utility Methods

```typescript
// Locate element
await agent.locate(prompt: string): Promise<LocationResult>

// Inspect page
await agent.inspect(): Promise<InspectionResult>

// Run YAML script
await agent.runYaml(script: string): Promise<void>

// Get execution history
agent.getHistory(): ExecutionRecord[]
```

### Return Types

```typescript
interface LocationResult {
  x: number;
  y: number;
  confidence: number;
  elementId?: string;
  reasoning: string;
}

interface InspectionResult {
  darkPatterns: DarkPattern[];
  uiElements: UIElement[];
  summary: string;
}

interface DarkPattern {
  type: string;
  confidence: number;
  description: string;
  location?: BoundingBox;
  rationale: string;
}

interface ExecutionRecord {
  instruction: string;
  beforeScreenshot: string;
  afterScreenshot: string;
  aiResponse: AIResponse;
  duration: number;
  timestamp: number;
}
```

---

## 🎯 Use Cases

### 1. E-commerce Dark Pattern Audit

```typescript
import { createAgent } from '@darkpatternhunter/web/puppeteer';

const agent = await createAgent(page);

// Detect dark patterns throughout checkout
const patterns = await agent.inspect();

// Generate compliance report
const report = await generateReport({
  url: 'https://shop.example.com/checkout',
  patterns: patterns.darkPatterns,
  timestamp: Date.now()
});

// Export findings
fs.writeFileSync('audit-report.html', report);
```

### 2. Automated Regression Testing

```yaml
# checkout-flow.yaml
target:
  url: https://shop.example.com

actions:
  - ai: "Search for 'running shoes'"
  - ai: "Filter by size 10"
  - ai: "Add first result to cart"
  - ai: "Proceed to checkout"
  - ai: "Fill in shipping information"
  - ai: "Select standard shipping"
  - ai: "Enter payment details"
  - assert: "Order confirmation should be visible"
```

### 3. Cross-Platform Testing

```typescript
// Test same flow on web and mobile
const webAgent = await createAgent(webPage);
const androidAgent = await createAgent({ deviceId: 'pixel-7' });

// Execute same instruction on both platforms
await webAgent.aiAction('complete purchase');
await androidAgent.aiAction('complete purchase');

// Compare results
compareResults(webAgent.history, androidAgent.history);
```

### 4. Research Data Collection

```typescript
// Collect dark patterns from 100 e-commerce sites
const sites = await loadSiteList();

for (const site of sites) {
  const agent = await createAgent(page);
  await page.goto(site.url);
  
  const patterns = await agent.inspect();
  
  await database.save({
    url: site.url,
    category: site.category,
    patterns: patterns.darkPatterns,
    timestamp: Date.now()
  });
}
```

### 5. Accessibility Compliance

```typescript
// Check for accessibility issues
const agent = await createAgent(page);

const accessibilityReport = await agent.aiQuery({
  prompt: 'Identify accessibility issues: missing labels, poor contrast, keyboard traps',
  schema: z.array(z.object({
    issue: z.string(),
    severity: z.enum(['critical', 'major', 'minor']),
    location: z.string()
  }))
});
```

---

## 📊 Performance Metrics

### Typical Execution Times

| Operation | GPT-4o | Claude 3.5 | UI-TARS (local) |
|-----------|--------|------------|-----------------|
| Locate element | 2-4s | 3-5s | 0.5-1s |
| Extract data | 3-6s | 4-7s | 1-2s |
| Plan action | 5-10s | 6-12s | 2-3s |
| Full workflow (5 steps) | 15-30s | 20-40s | 5-10s |

### Optimization Strategies

1. **Enable Caching**: Reduces repeat execution time by 80%
2. **Use Smaller Models**: For simple tasks, use Haiku instead of Opus
3. **Batch Operations**: Combine multiple queries into one
4. **Local Models**: Use UI-TARS for zero-latency inference
5. **Viewport Optimization**: Smaller viewports = smaller images = faster processing

---

## 🐛 Troubleshooting

### Common Issues

#### 1. "Model not found" Error

**Cause:** Incorrect model name or missing API key

**Solution:**
```bash
# Check environment variables
echo $MIDSCENE_MODEL_NAME
echo $OPENAI_API_KEY

# Verify model name
# Valid: gpt-4o, claude-3-5-sonnet-20241022, qwen-vl-max
```

#### 2. Timeout During Execution

**Cause:** Complex page or slow AI response

**Solution:**
```typescript
const agent = await createAgent(page, {
  timeout: 60000,  // Increase timeout
  retryLimit: 3    // Add retries
});
```

#### 3. Low Confidence Scores

**Cause:** Unclear prompt or poor screenshot quality

**Solution:**
```typescript
// Be more specific in prompts
await agent.aiClick('the blue "Submit" button in the bottom right corner');

// Ensure good viewport
await page.setViewport({ width: 1280, height: 800 });
```

#### 4. Memory Issues in Long Sessions

**Cause:** Accumulated screenshots in memory

**Solution:**
```typescript
// Clear history periodically
agent.clearHistory();

// Limit conversation history
const agent = await createAgent(page, {
  maxConversationHistory: 5
});
```

---

## 📈 Future Roadmap

### Planned Features

1. **Enhanced Mobile Support**
   - Native iOS app integration
   - Better Android gesture support
   - Multi-device synchronization

2. **Advanced Dark Pattern Detection**
   - Video-based analysis
   - Temporal pattern detection
   - Cross-site tracking detection

3. **Improved AI Efficiency**
   - Model fine-tuning on UI tasks
   - On-device inference
   - Federated learning for privacy

4. **Enterprise Features**
   - Team collaboration
   - Centralized reporting
   - Compliance frameworks (GDPR, CCPA)

5. **Developer Experience**
   - VS Code extension
   - Record-to-code feature
   - Interactive debugger

---

## 🤝 Contributing

### Development Guidelines

1. **Fork and Branch**
   ```bash
   git fork https://github.com/darkpatternhunter/dark-pattern-hunter
   git checkout -b feature/your-feature-name
   ```

2. **Code Style**
   - Follow existing TypeScript patterns
   - Use Biome for linting
   - Write meaningful commit messages

3. **Testing**
   - Add tests for new features
   - Ensure all tests pass
   - Maintain coverage thresholds

4. **Documentation**
   - Update README for new features
   - Add JSDoc comments
   - Include usage examples

### Submitting PRs

```bash
# Commit with conventional commits
pnpm run commit

# Push and create PR
git push origin feature/your-feature-name
```

---

## 📄 License

MIT License - See [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

This project builds upon excellent open-source work:

- **Rsbuild/Rslib** (Web Infra) - Build tools
- **UI-TARS** (ByteDance) - Open-source VLM
- **Qwen-VL** (Alibaba) - Vision language model
- **scrcpy** - Android screen mirroring
- **appium-adb** - Android automation
- **WebDriverAgent** - iOS automation
- **Puppeteer** - Browser automation
- **Playwright** - Cross-browser testing

---

## 📞 Support & Community

- **Discord**: https://discord.gg/2JyBHxszE4
- **Twitter/X**: https://x.com/darkpatternhunter
- **GitHub Issues**: https://github.com/darkpatternhunter/dark-pattern-hunter/issues
- **Documentation**: https://darkpatternhunter.dev

---

<div align="center">

**If this project helps you detect dark patterns and protect users, please give us a ⭐️**

Made with ❤️ by the Dark Pattern Hunter Team

</div>
