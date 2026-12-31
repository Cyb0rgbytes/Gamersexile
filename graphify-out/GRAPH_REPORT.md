# Graph Report - GamersExile-integrations  (2026-12-31)

## Corpus Check
- 343 files · ~214,093 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: .woff2 4, (none) 3, .example 1)

## Summary
- 3423 nodes · 6601 edges · 237 communities (74 shown, 163 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 36 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `71a6afe3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- cloudflare-env.d.ts
- createTranscoder
- tournaments/page.tsx
- ServiceWorkerGlobalScope
- Event
- teams/actions.ts
- UploadForm
- legal/index.ts
- well-known.ts
- Gamer's Exile
- admin/clips/page.tsx
- usePrefersReducedMotion
- ConsentForm.tsx
- mee6.ts
- Gamers Exile: Phase 2 summary
- server.ts
- overrides
- getDictionary
- package.json
- clips/actions.ts
- dictionaries.ts
- clips/queries.ts
- Console
- TransformStream
- URL
- dependencies
- compilerOptions
- constants.ts
- ArtifactsRepo
- URLSearchParams
- BrowserRun
- Container
- DurableObjectStorage
- ja/index.ts
- Element
- Headers
- SubtleCrypto
- models
- ar/index.ts
- de/index.ts
- en/index.ts
- es/index.ts
- fr/index.ts
- ru/index.ts
- zh-CN/index.ts
- account/actions.ts
- Blob
- Body
- FormData
- URLPattern
- db/index.ts
- scripts
- error.tsx
- DurableObjectState
- Flagship
- teams/page.tsx
- StreamError
- WorkerEntrypoint
- Span
- R2ObjectBody
- AgentMemoryProfile
- ByteLengthQueuingStrategy
- WritableStream
- DurableObjectTransaction
- ReadableStream
- Socket
- WorkflowInstance
- WritableStreamDefaultWriter
- check-i18n.mjs
- Ai
- AiSearchInstance
- DurableObject
- DurableObject
- DurableObjectNamespace
- R2Bucket
- SqlStorageCursor
- Vectorize
- RecutVideo.tsx
- AiSearchNamespace
- ReadableStreamBYOBReader
- VectorizeIndex
- layout.tsx
- AiSearchItem
- AiSearchItems
- Artifacts
- D1Database
- D1PreparedStatement
- ImageHandle
- KVNamespace
- ReadableByteStreamController
- ReadableStreamDefaultReader
- TextDecoder
- tracing
- react
- AiGateway
- Comment
- DurableObjectFacets
- ForwardableEmailMessage
- ExecutionContext
- HostedImagesBinding
- HTMLRewriter
- HTMLRewriterDocumentContentHandlers
- ReadableStreamBYOBRequest
- ReadableStreamDefaultController
- StreamScopedCaptions
- StreamVideoHandle
- StreamWatermarks
- SyncKvStorage
- Text
- TextEncoder
- TransformStreamDefaultController
- Table
- Workflow
- allowScripts
- AbortController
- AiSearchJob
- AiSearchJobs
- AutoRAG
- cache
- Crypto
- D1DatabaseSession
- EndTag
- ExecProcess
- HTMLRewriterElementContentHandlers
- ImagesBinding
- ImageTransformationResult
- ImageTransformer
- MediaTransformationResult
- Performance
- Queue
- R2MultipartUpload
- StreamBinding
- StreamScopedDownloads
- Module
- WebSocketRequestResponsePair
- BrushKanji.tsx
- next.config.ts
- AgentMemoryNamespace
- __BaseEnv_CloudflareEnv
- BasicImageTransformations
- CacheContext
- NodeStyleServer
- PipelineTransformationEntrypoint
- WorkflowEntrypoint
- WorkflowStep
- ColoLocalActorNamespace
- DOMException
- DurableObjectId
- HelloWorldBinding
- HyperdriveDynamicApi
- MediaTransformer
- Message
- MessageBatch
- RequestInitCfPropertiesVaryHeader
- SqlStorage
- ToMarkdownService
- Global
- Memory
- WorkerLoader
- WorkerStub
- WritableStreamDefaultController
- guard.ts
- AGENTS.md
- CLAUDE.md
- AnalyticsEngineDataset
- AnalyticsSQLBinding
- CacheStorage
- Pipeline
- NonRetryableError
- CloudflareAccessContext
- DispatchNamespace
- DocumentEnd
- EventListenerObject
- Hyperdrive
- IncomingRequestCfPropertiesBotManagement
- JsonWebKey
- MediaBinding
- MediaTransformationGenerator
- MessageChannel
- Navigator
- R2Checksums
- RateLimit
- ResponseFunctionToolCall
- StubBase
- ScheduledController
- Scheduler
- SecretsStoreSecret
- SendEmail
- StreamVideos
- TraceItemFetchEventInfoRequest
- UnsafeTraceMetrics
- CompileError
- Instance
- RuntimeError
- WebSearch
- copilot-instructions.md
- postcss.config.mjs
- Base_Ai_Cf_Google_Gemma_4_26B_A4B_It
- __DURABLE_OBJECT_BRAND
- onRequest
- __RPC_STUB_BRAND
- __RPC_TARGET_BRAND
- __WORKER_ENTRYPOINT_BRAND
- __WORKFLOW_ENTRYPOINT_BRAND
- UploadForm.tsx
- media.ts
- HeaderBar.tsx
- checks.yml
- creators/page.tsx
- react
- ClerkShell.tsx
- mcp.ts
- agent/index.ts
- markdown.ts
- custom-worker.ts
- search.ts
- Compliance, security and UX pass: report
- http.ts
- PageHeader
- progress-summary.md
- Gamers Exile: progress summary
- 3. Phase 3: launch, security and compliance
- Work log: 30 November – 1 December 2026
- BrowserRunDevtools
- Gamers Exile: Phase 1 summary
- 3. What changed
- i18n/config.ts
- EventContext
- EventPluginContext
- teams/queries.ts
- auth/index.ts
- observe/client.ts
- Countdown.tsx
- ThemeToggle.tsx
- welcome.ts
- eslint.config.mjs
- Integrations: PostHog, Sentry, Resend

## God Nodes (most connected - your core abstractions)
1. `getDictionary()` - 92 edges
2. `getLocale()` - 72 edges
3. `fill()` - 59 edges
4. `next` - 59 edges
5. `localePath()` - 58 edges
6. `getDb()` - 56 edges
7. `react` - 53 edges
8. `PageHeader()` - 35 edges
9. `NotchButton()` - 34 edges
10. `Reveal()` - 30 edges

## Surprising Connections (you probably didn't know these)
- `Platform` --references--> `getClipsBucket()`  [INFERRED]
  docs/phase-2-summary.md → lib/db/index.ts
- `Platform` --references--> `getDb()`  [INFERRED]
  docs/phase-2-summary.md → lib/db/index.ts
- `Platform` --references--> `isAdmin()`  [INFERRED]
  docs/phase-2-summary.md → lib/auth/index.ts
- `Platform` --references--> `requireUserId()`  [INFERRED]
  docs/phase-2-summary.md → lib/auth/index.ts
- `Platform` --references--> `setDiscordUsername()`  [INFERRED]
  docs/phase-2-summary.md → lib/auth/index.ts

## Import Cycles
- None detected.

## Communities (237 total, 163 thin omitted)

### Community 0 - "cloudflare-env.d.ts"
Cohesion: 0.00
Nodes (963): AgentMemoryGetSummaryOptions, AgentMemoryGetSummaryResponse, AgentMemoryIncomingMemory, AgentMemoryIngestOptions, AgentMemoryListMemoriesOptions, AgentMemoryListMemoriesResult, AgentMemoryMemory, AgentMemoryMemoryListEntry (+955 more)

### Community 2 - "tournaments/page.tsx"
Cohesion: 0.10
Nodes (40): NotFound(), generateMetadata(), TeamPage(), TournamentsPage(), RedSun(), RedSunProps, pagoda(), rng() (+32 more)

### Community 3 - "ServiceWorkerGlobalScope"
Cohesion: 0.04
Nodes (7): AbortSignal, EventSource, EventTarget, MessagePort, ServiceWorkerGlobalScope, WebSocket, WorkerGlobalScope

### Community 4 - "Event"
Cohesion: 0.04
Nodes (12): CloseEvent, CustomEvent, EmailEvent, ErrorEvent, Event, ExtendableEvent, FetchEvent, MessageEvent (+4 more)

### Community 5 - "teams/actions.ts"
Cohesion: 0.20
Nodes (33): getDb(), createInvite(), createTeam(), disbandTeam(), ensureDiscord(), fail(), failWithField(), FieldError (+25 more)

### Community 6 - "UploadForm"
Cohesion: 0.17
Nodes (12): load(), save(), UploadForm(), onFile(), onSubmit(), normaliseTitle(), formatBytes(), TranscodeError (+4 more)

### Community 7 - "legal/index.ts"
Cohesion: 0.15
Nodes (18): Block(), LegalDocumentProps, linkify(), cookiesAr, cookiesEn, DOCS, ENGLISH_ONLY, LegalKind (+10 more)

### Community 8 - "well-known.ts"
Cohesion: 0.08
Nodes (27): AI_TRAINING_BOTS, dynamic, ROBOTS, ModelContext, WebMcpTool, AGENT_META, CONTENT_SIGNAL, DOCS_PATH (+19 more)

### Community 9 - "Gamer's Exile"
Cohesion: 0.29
Nodes (7): Before launch — required, Content, Design system notes, Gamer's Exile, Stack, Verified, Where things live

### Community 10 - "admin/clips/page.tsx"
Cohesion: 0.19
Nodes (19): ClipPage(), generateMetadata(), loadVisible, Params, Avatar(), AvatarProps, hueOf(), ShareButton() (+11 more)

### Community 11 - "usePrefersReducedMotion"
Cohesion: 0.17
Nodes (15): Petal, Sakura(), SakuraProps, GlitchText(), GlitchTextProps, SmoothScroll(), Accordion(), getServerSnapshot() (+7 more)

### Community 12 - "ConsentForm.tsx"
Cohesion: 0.35
Nodes (7): DeleteClipButton(), ConsentForm(), Props, ConsentRedirect(), OPEN, useLocale(), useLocalePath()

### Community 13 - "mee6.ts"
Cohesion: 0.13
Nodes (21): LeaderboardTable(), LeaderboardTableLabels, Props, hueOf(), MemberAvatar(), MemberAvatarProps, PLACE_STYLE, PodiumProps (+13 more)

### Community 14 - "Gamers Exile: Phase 2 summary"
Cohesion: 0.15
Nodes (13): 1. What this phase delivered, 2. Decisions made with the owner, 3. How it's built, 4. Verification, 5. Open items for the owner, 6. Suggested next phase, Clips, Content cleanup (start of the phase) (+5 more)

### Community 15 - "server.ts"
Cohesion: 0.20
Nodes (34): POST(), PUT(), DELETE(), PUT(), POST(), isThumbMime(), isVideoMime(), MAX_CLIP_BYTES (+26 more)

### Community 16 - "overrides"
Cohesion: 0.29
Nodes (7): ws, terser, cookie, overrides, miniflare, @node-minify/terser, @opennextjs/aws

### Community 17 - "getDictionary"
Cohesion: 0.13
Nodes (48): AccountPage(), generateMetadata(), AdminClipsPage(), generateMetadata(), EditClipPage(), generateMetadata(), Params, generateMetadata() (+40 more)

### Community 18 - "package.json"
Cohesion: 0.12
Nodes (22): devDependencies, drizzle-kit@^0.31.11, tailwindcss@^4, @tailwindcss/postcss@^4, @types/negotiator@^0.6.5, @types/node@^20, @types/react@^19, @types/react-dom@^19 (+14 more)

### Community 19 - "clips/actions.ts"
Cohesion: 0.23
Nodes (19): EditClipForm(), onSubmit(), isEstablishedAccount(), ClipEdit, deleteClip(), fail(), moderateClip(), publishedClip() (+11 more)

### Community 20 - "dictionaries.ts"
Cohesion: 0.06
Nodes (57): CommunityPage(), JoinPage(), HomePage(), COMING_SOON_SLOTS, KanjiRail(), KanjiRailProps, ServerLogo(), ServerLogoProps (+49 more)

### Community 21 - "clips/queries.ts"
Cohesion: 0.23
Nodes (11): ClipCardProps, PAGE_SIZE, ReactionCounts, ClipSummary, listClips(), ModerationItem, moderationQueue(), reactionSum (+3 more)

### Community 23 - "TransformStream"
Cohesion: 0.10
Nodes (7): CompressionStream, DecompressionStream, FixedLengthStream, IdentityTransformStream, TextDecoderStream, TextEncoderStream, TransformStream

### Community 25 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, @clerk/nextjs@^7.10.7, drizzle-orm@^0.45.4, @formatjs/intl-localematcher@^0.10.2, gsap@^3.13.0, @gsap/react@^2.1.2, lenis@^1.3.26, mediabunny@^1.66.5 (+17 more)

### Community 26 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 27 - "constants.ts"
Cohesion: 0.09
Nodes (26): FlagIcon(), ReportButton(), ReportButtonProps, ActionResult, CLIP_ID_RE, ERROR_CODES, extOf(), MAX_DURATION_S (+18 more)

### Community 28 - "ArtifactsRepo"
Cohesion: 0.12
Nodes (4): ArtifactsRepo, Disposable, HyperdriveDynamic, WorkflowInstanceSubscription

### Community 37 - "models"
Cohesion: 0.14
Nodes (13): mcpServers, uses, models, apiKey, model, name, provider, uses (+5 more)

### Community 45 - "account/actions.ts"
Cohesion: 0.24
Nodes (14): acceptTerms(), clearDiscordUsername(), deleteAccount(), fail(), nowS(), setMarketingConsent(), ConsentState, DELETE_CONFIRM_WORD (+6 more)

### Community 47 - "Body"
Cohesion: 0.15
Nodes (3): Body, Request, Response

### Community 50 - "db/index.ts"
Cohesion: 0.10
Nodes (20): CLIP_STATUSES, clipReactions, clipReports, clips, now, profiles, ReactionKind, REACTIONS (+12 more)

### Community 51 - "scripts"
Cohesion: 0.14
Nodes (14): scripts, build, cf-typegen, db:generate, db:migrate:local, db:migrate:remote, deploy, dev (+6 more)

### Community 52 - "error.tsx"
Cohesion: 0.18
Nodes (5): copyFor(), Error(), ErrorCopy, ERRORS, reportError()

### Community 55 - "teams/page.tsx"
Cohesion: 0.11
Nodes (26): ClipsPage(), one(), SearchParams, one(), queryString(), readFilters(), TeamsPage(), signInHref() (+18 more)

### Community 56 - "StreamError"
Cohesion: 0.18
Nodes (11): AlreadyUploadedError, BadRequestError, ForbiddenError, InternalError, InvalidURLError, MaxFileSizeError, NotFoundError, QuotaReachedError (+3 more)

### Community 61 - "ByteLengthQueuingStrategy"
Cohesion: 0.22
Nodes (3): ByteLengthQueuingStrategy, CountQueuingStrategy, QueuingStrategy

### Community 68 - "check-i18n.mjs"
Cohesion: 0.09
Nodes (15): flat(), locales, namespaces, only, FACES, files, glyphs, text (+7 more)

### Community 77 - "RecutVideo.tsx"
Cohesion: 0.10
Nodes (21): Loaded, Phase, RecutLabels, RecutVideo(), fmt(), Props, TrimEditor(), TrimLabels (+13 more)

### Community 81 - "layout.tsx"
Cohesion: 0.11
Nodes (18): AuthProvider(), chakra, fontVars, inter, jetbrains, jpBrush, jpLabels, notoSc (+10 more)

### Community 93 - "react"
Cohesion: 0.10
Nodes (47): MarketingForm(), DiscordForm(), Block(), CaptainPanel(), CaptainPanelProps, invitePath(), ConfirmAction(), Props (+39 more)

### Community 113 - "allowScripts"
Cohesion: 0.40
Nodes (5): allowScripts, esbuild@0.18.20, esbuild@0.25.12, esbuild@0.28.2, workerd@1.20261119.1

### Community 136 - "next.config.ts"
Cohesion: 0.33
Nodes (4): ALT_HOSTS, FULL_CSP, nextConfig, SECURITY_HEADERS

### Community 138 - "__BaseEnv_CloudflareEnv"
Cohesion: 0.67
Nodes (3): __BaseEnv_CloudflareEnv, CloudflareEnv, env

### Community 139 - "BasicImageTransformations"
Cohesion: 0.67
Nodes (3): BasicImageTransformations, RequestInitCfPropertiesImage, RequestInitCfPropertiesImageDraw

### Community 153 - "RequestInitCfPropertiesVaryHeader"
Cohesion: 0.67
Nodes (3): RequestInitCfPropertiesVaryAcceptHeader, RequestInitCfPropertiesVaryAcceptLanguageHeader, RequestInitCfPropertiesVaryHeader

### Community 161 - "guard.ts"
Cohesion: 0.19
Nodes (17): GET(), originOf(), pathOf(), POST(), Report, POST(), deleteUserData(), exportUserData() (+9 more)

### Community 204 - "UploadForm.tsx"
Cohesion: 0.11
Nodes (18): Labels, Props, Action, ModerationActions(), run(), ModerationActionsProps, Info, Phase (+10 more)

### Community 205 - "media.ts"
Cohesion: 0.26
Nodes (10): Ctx, GET(), HEAD(), Ctx, GET(), HEAD(), notFound(), parseRange() (+2 more)

### Community 206 - "HeaderBar.tsx"
Cohesion: 0.22
Nodes (16): LanguageSwitcher(), choose(), rememberLocale(), BAR, HeaderBar(), HeaderLabels, MORE, MoreMenu() (+8 more)

### Community 207 - "checks.yml"
Cohesion: 0.08
Nodes (24): env, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY (+16 more)

### Community 208 - "creators/page.tsx"
Cohesion: 0.13
Nodes (31): CreatorsPage(), LogoLockup(), ComingSoonCreatorCard(), ComingSoonCreatorLabels, comingSoonCreatorLabels(), CreatorCard(), CreatorCardLabels, creatorCardLabels() (+23 more)

### Community 209 - "react"
Cohesion: 0.19
Nodes (15): apply(), ReactionBar(), aria(), react(), ReactionBarProps, ReactionIcon(), ReactionIconProps, STROKE (+7 more)

### Community 210 - "ClerkShell.tsx"
Cohesion: 0.32
Nodes (8): chooseOnce(), ClerkShell(), ClerkUi, useClerkUi(), Header(), HeaderAuth(), hasSessionCookie(), isAuthPath()

### Community 211 - "mcp.ts"
Cohesion: 0.18
Nodes (17): callTool(), Ctx, handleMcp(), Id, langOf(), langSchema, MCP_HEADERS, MCP_SERVER_INFO (+9 more)

### Community 212 - "agent/index.ts"
Cohesion: 0.22
Nodes (14): RFC-8288, AGENT_LINKS, appendVary(), frontMatter(), handleAgentRequest(), isAgentPath(), isPagePath(), markdownPage() (+6 more)

### Community 213 - "markdown.ts"
Cohesion: 0.20
Nodes (14): absolute(), attr(), BLOCK, decodeEntities(), ENTITIES, fragmentToMarkdown(), hasFlag(), htmlToMarkdown() (+6 more)

### Community 215 - "search.ts"
Cohesion: 0.21
Nodes (12): ORIGIN, SEARCHABLE_PAGES, count(), Hit, indexes, rank(), resultsMarkdown(), Section (+4 more)

### Community 216 - "Compliance, security and UX pass: report"
Cohesion: 0.18
Nodes (11): 1. Why rotate the Clerk production secret key, 2. Status of every item, 3. Things you need to do, 4. EU representative (GDPR Art. 27), 5. Brief for the lawyer and the Arabic translator, 6. How this was tested, Accessibility and UX, Compliance, security and UX pass: report (+3 more)

### Community 217 - "http.ts"
Cohesion: 0.18
Nodes (14): BASE_HEADERS, json(), markdown(), reply(), ReplyOptions, estimateTokens(), wellKnown(), EDGE_CACHE_HEADER (+6 more)

### Community 218 - "PageHeader"
Cohesion: 0.27
Nodes (16): CookiesPage(), generateMetadata(), generateMetadata(), PrivacyPage(), generateMetadata(), RefundsPage(), generateMetadata(), TermsPage() (+8 more)

### Community 219 - "progress-summary.md"
Cohesion: 0.31
Nodes (3): Decisions taken while planning, Original request (verbatim), Request: compliance, security and UX pass

### Community 220 - "Gamers Exile: progress summary"
Cohesion: 0.22
Nodes (9): 1. At a glance, 2. Phase 4: compliance, security and clip editing (30 November – 1 December), 4. What the site does today, 5. Open items for the owner, Gamers Exile: progress summary, Pull requests, Repository safeguards, Testing (+1 more)

### Community 221 - "3. Phase 3: launch, security and compliance"
Cohesion: 0.22
Nodes (9): 3. Phase 3: launch, security and compliance, Bugs fixed, Code and repository, Compliance review (EU and Middle East), Going live, Legal pages, Security audit and fixes, Testing (+1 more)

### Community 222 - "Work log: 30 November – 1 December 2026"
Cohesion: 0.22
Nodes (9): 1. Results at a glance, 2. Compliance, security and UX pass (30 November), 3. Trim and compress clips in the browser (1 December), 4. Shipping, 5. Repository safeguards, 6. Testing, 7. Tools set up, 8. What's left (+1 more)

### Community 224 - "Gamers Exile: Phase 1 summary"
Cohesion: 0.25
Nodes (8): 1. What this phase delivered, 2. Design system: "Exile at the Red Sun", 4. Verification, 5. Open items for the owner, 6. Suggested next phase, Decisions made with the owner, Gamers Exile: Phase 1 summary, Main colour tokens (`app/globals.css`)

### Community 225 - "3. What changed"
Cohesion: 0.29
Nodes (7): 3. What changed, Brand assets (supplied by the owner), Discord and domains, Launch polish, Motion (`components/motion/`, `lib/gsap.ts`), New original art (`components/art/`), all code-drawn, Sections redesigned

### Community 226 - "i18n/config.ts"
Cohesion: 0.13
Nodes (17): LeaderboardPage(), revalidate, CONTENT_UPDATED, PAGES, sitemap(), HankoSeal(), HankoSealProps, LeaderboardFallback() (+9 more)

### Community 229 - "teams/queries.ts"
Cohesion: 0.19
Nodes (13): hasAcceptedTerms(), TERMS_VERSION, loadTeam(), escapeLike(), getTeamById(), Invite, InviteLookup, listTeams() (+5 more)

### Community 230 - "auth/index.ts"
Cohesion: 0.44
Nodes (8): Platform, AuthError, isAdmin(), Profile, requireAdmin(), requireUserId(), setDiscordUsername(), syncProfile()

### Community 231 - "observe/client.ts"
Cohesion: 0.05
Nodes (52): CookieNotice(), choose(), AnalyticsChoice, askAgain(), listeners, onAskAgain(), read(), saveAnalyticsChoice() (+44 more)

### Community 232 - "Countdown.tsx"
Cohesion: 0.38
Nodes (6): Countdown(), CountdownLabels, CountdownProps, diff(), pad(), Parts

### Community 233 - "ThemeToggle.tsx"
Cohesion: 0.36
Nodes (6): read(), subscribe(), Theme, ThemeToggle(), THEME_KEY, THEME_SCRIPT

### Community 234 - "welcome.ts"
Cohesion: 0.17
Nodes (15): Email, EmailEnv, emailOn(), EmailResult, escapeHtml(), Letter, letter(), p() (+7 more)

### Community 235 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9.39.5, eslint-config-next@^16.4.6, eslint, eslint-config-next

### Community 237 - "Integrations: PostHog, Sentry, Resend"
Cohesion: 0.33
Nodes (5): Integrations: PostHog, Sentry, Resend, Local development, PostHog, Resend, Sentry

## Knowledge Gaps
- **12 isolated node(s):** `RFC-2253`, `RFC-3339`, `RFC-5246`, `RFC-9440`, `env` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 2207 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **163 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkerEntrypoint` connect `WorkerEntrypoint` to `cloudflare-env.d.ts`?**
  _High betweenness centrality (0.467) - this node is a cross-community bridge._
- **What connects `RFC-2253`, `RFC-3339`, `RFC-5246` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `cloudflare-env.d.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.002068252326783868 - nodes in this community are weakly interconnected._
- **Why does `Platform` connect `auth/index.ts` to `teams/actions.ts`, `Gamers Exile: Phase 2 summary`, `server.ts`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Should `tournaments/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10275689223057644 - nodes in this community are weakly interconnected._
- **Why does `3. How it's built` connect `Gamers Exile: Phase 2 summary` to `auth/index.ts`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Should `ServiceWorkerGlobalScope` be split into smaller, more focused modules?**
  _Cohesion score 0.043478260869565216 - nodes in this community are weakly interconnected._