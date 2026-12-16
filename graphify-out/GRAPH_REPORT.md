# Graph Report - Gamers Exile Website  (2026-12-16)

## Corpus Check
- 320 files · ~207,777 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 3300 nodes · 6352 edges · 229 communities (68 shown, 161 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7a94b10b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- cloudflare-env.d.ts
- teams/actions.ts
- tournaments/page.tsx
- ServiceWorkerGlobalScope
- Event
- types/index.ts
- constants.ts
- legal/index.ts
- well-known.ts
- UploadForm.tsx
- leaderboard/page.tsx
- Hero.tsx
- community/page.tsx
- mee6.ts
- Gamers Exile: Phase 2 summary
- server.ts
- package.json
- getDictionary
- package.json
- clips/actions.ts
- leaderboard/page.tsx
- securityEvent
- Console
- TransformStream
- URL
- dependencies
- compilerOptions
- i18n/config.ts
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
- fill
- Blob
- Body
- FormData
- URLPattern
- custom-worker.ts
- scripts
- error.tsx
- DurableObjectState
- Flagship
- next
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
- UploadForm.tsx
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
- eslint.config.mjs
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
- transcode.ts
- media.ts
- HeaderBar.tsx
- checks.yml
- creators/page.tsx
- getDb
- tournaments/page.tsx
- mcp.ts
- agent/index.ts
- markdown.ts
- custom-worker.ts
- search.ts
- Compliance, security and UX pass: report
- http.ts
- teams/page.tsx
- progress-summary.md
- Gamers Exile: progress summary
- 3. Phase 3: launch, security and compliance
- Work log: 30 November – 1 December 2026
- BrowserRunDevtools
- Gamers Exile: Phase 1 summary
- 3. What changed
- dictionaries.ts
- EventContext
- EventPluginContext

## God Nodes (most connected - your core abstractions)
1. `getDictionary()` - 92 edges
2. `getLocale()` - 72 edges
3. `fill()` - 59 edges
4. `localePath()` - 58 edges
5. `next` - 57 edges
6. `getDb()` - 56 edges
7. `react` - 51 edges
8. `PageHeader()` - 35 edges
9. `NotchButton()` - 34 edges
10. `Reveal()` - 30 edges

## Surprising Connections (you probably didn't know these)
- `Platform` --references--> `getClipsBucket()`  [INFERRED]
  docs/phase-2-summary.md → lib/db/index.ts
- `Platform` --references--> `requireUserId()`  [INFERRED]
  docs/phase-2-summary.md → lib/auth/index.ts
- `Platform` --references--> `isAdmin()`  [INFERRED]
  docs/phase-2-summary.md → lib/auth/index.ts
- `Platform` --references--> `syncProfile()`  [INFERRED]
  docs/phase-2-summary.md → lib/auth/index.ts
- `Platform` --references--> `setDiscordUsername()`  [INFERRED]
  docs/phase-2-summary.md → lib/auth/index.ts

## Import Cycles
- None detected.

## Communities (229 total, 161 thin omitted)

### Community 0 - "cloudflare-env.d.ts"
Cohesion: 0.00
Nodes (963): AgentMemoryGetSummaryOptions, AgentMemoryGetSummaryResponse, AgentMemoryIncomingMemory, AgentMemoryIngestOptions, AgentMemoryListMemoriesOptions, AgentMemoryListMemoriesResult, AgentMemoryMemory, AgentMemoryMemoryListEntry (+955 more)

### Community 1 - "teams/actions.ts"
Cohesion: 0.07
Nodes (83): DiscordForm(), CaptainPanelProps, ConfirmAction(), Props, buttonClass, describedBy(), Field(), fieldError() (+75 more)

### Community 2 - "tournaments/page.tsx"
Cohesion: 0.15
Nodes (21): NotFound(), RedSun(), RedSunProps, pagoda(), rng(), Skyline(), SkylineProps, GATE (+13 more)

### Community 3 - "ServiceWorkerGlobalScope"
Cohesion: 0.04
Nodes (7): AbortSignal, EventSource, EventTarget, MessagePort, ServiceWorkerGlobalScope, WebSocket, WorkerGlobalScope

### Community 4 - "Event"
Cohesion: 0.04
Nodes (12): CloseEvent, CustomEvent, EmailEvent, ErrorEvent, Event, ExtendableEvent, FetchEvent, MessageEvent (+4 more)

### Community 5 - "types/index.ts"
Cohesion: 0.08
Nodes (30): BAND_JP, BELONGING, ENTRY_STEPS, EVENTS, HIGHLIGHTS, JOIN_STEPS, PILLARS, VALUES (+22 more)

### Community 6 - "constants.ts"
Cohesion: 0.07
Nodes (40): POST(), Action, ModerationActionsProps, FlagIcon(), ReportButton(), ReportButtonProps, UploadFormProps, ActionResult (+32 more)

### Community 7 - "legal/index.ts"
Cohesion: 0.12
Nodes (30): CookiesPage(), generateMetadata(), generateMetadata(), PrivacyPage(), generateMetadata(), RefundsPage(), generateMetadata(), TermsPage() (+22 more)

### Community 8 - "well-known.ts"
Cohesion: 0.07
Nodes (34): AI_TRAINING_BOTS, dynamic, ROBOTS, ModelContext, WebMcpTool, AGENT_META, CONTENT_SIGNAL, DOCS_PATH (+26 more)

### Community 9 - "UploadForm.tsx"
Cohesion: 0.29
Nodes (7): Before launch — required, Content, Design system notes, Gamer's Exile, Stack, Verified, Where things live

### Community 10 - "leaderboard/page.tsx"
Cohesion: 0.13
Nodes (28): AdminClipsPage(), ClipPage(), generateMetadata(), loadVisible, Params, Avatar(), AvatarProps, hueOf() (+20 more)

### Community 11 - "Hero.tsx"
Cohesion: 0.12
Nodes (18): Petal, Sakura(), SakuraProps, GlitchText(), GlitchTextProps, DrawOnScrollProps, SmoothScroll(), Hero() (+10 more)

### Community 12 - "community/page.tsx"
Cohesion: 0.16
Nodes (20): CommunityPage(), JoinPage(), LogoLockup(), LogoLockupProps, ServerLogo(), ServerLogoProps, Footer(), PageHeader() (+12 more)

### Community 13 - "mee6.ts"
Cohesion: 0.14
Nodes (20): LeaderboardTableLabels, Props, hueOf(), MemberAvatar(), MemberAvatarProps, PLACE_STYLE, PodiumProps, discordAvatarUrl() (+12 more)

### Community 14 - "Gamers Exile: Phase 2 summary"
Cohesion: 0.15
Nodes (13): 1. What this phase delivered, 2. Decisions made with the owner, 3. How it's built, 4. Verification, 5. Open items for the owner, 6. Suggested next phase, Clips, Content cleanup (start of the phase) (+5 more)

### Community 15 - "server.ts"
Cohesion: 0.22
Nodes (28): POST(), PUT(), DELETE(), PUT(), CLIP_ID_RE, isThumbMime(), ThumbMime, UPLOADS_PER_DAY (+20 more)

### Community 16 - "package.json"
Cohesion: 0.15
Nodes (12): gsap@^3.13.0, @types/negotiator@^0.6.5, @types/react-dom@^19, name, cookie, overrides, @opennextjs/aws, private (+4 more)

### Community 17 - "getDictionary"
Cohesion: 0.17
Nodes (37): generateMetadata(), generateMetadata(), EditClipPage(), generateMetadata(), Params, generateMetadata(), NewClipPage(), generateMetadata() (+29 more)

### Community 18 - "package.json"
Cohesion: 0.12
Nodes (15): devDependencies, drizzle-kit@^0.31.11, tailwindcss@^4, @tailwindcss/postcss@^4, @types/node@^20, @types/react@^19, typescript@^5, wrangler@^4.166.0 (+7 more)

### Community 19 - "clips/actions.ts"
Cohesion: 0.19
Nodes (23): onSubmit(), run(), react(), isEstablishedAccount(), ClipEdit, deleteClip(), fail(), moderateClip() (+15 more)

### Community 20 - "leaderboard/page.tsx"
Cohesion: 0.14
Nodes (27): LeaderboardPage(), revalidate, HomePage(), HankoSeal(), HankoSealProps, KanjiRail(), KanjiRailProps, PageHeaderProps (+19 more)

### Community 21 - "securityEvent"
Cohesion: 0.14
Nodes (19): ClipCardProps, ReactionBarProps, ReactionIconProps, STROKE, ReactionState, PAGE_SIZE, ReactionCounts, ReactionKind (+11 more)

### Community 23 - "TransformStream"
Cohesion: 0.10
Nodes (7): CompressionStream, DecompressionStream, FixedLengthStream, IdentityTransformStream, TextDecoderStream, TextEncoderStream, TransformStream

### Community 25 - "dependencies"
Cohesion: 0.11
Nodes (18): dependencies, @clerk/nextjs@^7.10.7, drizzle-orm@^0.45.4, @formatjs/intl-localematcher@^0.10.2, @gsap/react@^2.1.2, lenis@^1.3.26, mediabunny@^1.66.5, negotiator@^1.1.0 (+10 more)

### Community 26 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 27 - "i18n/config.ts"
Cohesion: 0.19
Nodes (13): CONTENT_UPDATED, PAGES, sitemap(), DEFAULT_LOCALE, isLocale(), LOCALE_COOKIE, LOCALE_NAMES, LOCALE_SHORT (+5 more)

### Community 28 - "ArtifactsRepo"
Cohesion: 0.12
Nodes (4): ArtifactsRepo, Disposable, HyperdriveDynamic, WorkflowInstanceSubscription

### Community 37 - "models"
Cohesion: 0.14
Nodes (13): mcpServers, uses, models, apiKey, model, name, provider, uses (+5 more)

### Community 45 - "fill"
Cohesion: 0.16
Nodes (26): AccountPage(), InvitePage(), generateMetadata(), TeamPage(), MarketingForm(), Avatar(), hueOf(), Block() (+18 more)

### Community 47 - "Body"
Cohesion: 0.15
Nodes (3): Body, Request, Response

### Community 50 - "custom-worker.ts"
Cohesion: 0.14
Nodes (13): CLIP_STATUSES, clipReactions, clipReports, clips, now, profiles, ReactionKind, REACTIONS (+5 more)

### Community 51 - "scripts"
Cohesion: 0.15
Nodes (13): scripts, build, cf-typegen, db:generate, db:migrate:local, db:migrate:remote, deploy, dev (+5 more)

### Community 52 - "error.tsx"
Cohesion: 0.20
Nodes (4): copyFor(), Error(), ErrorCopy, ERRORS

### Community 55 - "next"
Cohesion: 0.11
Nodes (24): ClipsPage(), one(), SearchParams, EditClipForm(), Labels, Props, GalleryControls(), tab() (+16 more)

### Community 56 - "StreamError"
Cohesion: 0.18
Nodes (11): AlreadyUploadedError, BadRequestError, ForbiddenError, InternalError, InvalidURLError, MaxFileSizeError, NotFoundError, QuotaReachedError (+3 more)

### Community 61 - "ByteLengthQueuingStrategy"
Cohesion: 0.22
Nodes (3): ByteLengthQueuingStrategy, CountQueuingStrategy, QueuingStrategy

### Community 68 - "check-i18n.mjs"
Cohesion: 0.15
Nodes (8): flat(), locales, namespaces, only, envFile, hits, lines, removed

### Community 77 - "UploadForm.tsx"
Cohesion: 0.11
Nodes (22): Loaded, Phase, RecutLabels, RecutVideo(), load(), save(), fmt(), Props (+14 more)

### Community 81 - "layout.tsx"
Cohesion: 0.09
Nodes (26): AuthProvider(), chakra, fontVars, inter, jetbrains, notoSc, plexArabic, RootLayout() (+18 more)

### Community 93 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9.39.5, eslint-config-next@^16.4.6, eslint, eslint-config-next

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
Cohesion: 0.16
Nodes (20): GET(), originOf(), pathOf(), POST(), Report, POST(), deleteUserData(), exportUserData() (+12 more)

### Community 204 - "transcode.ts"
Cohesion: 0.12
Nodes (15): noSubscribe(), useVideoPrep(), get(), canProcessVideo(), createTranscoder(), ask(), MAX_SOURCE_BYTES, MIN_CLIP_S (+7 more)

### Community 205 - "media.ts"
Cohesion: 0.26
Nodes (10): Ctx, GET(), HEAD(), Ctx, GET(), HEAD(), notFound(), parseRange() (+2 more)

### Community 206 - "HeaderBar.tsx"
Cohesion: 0.17
Nodes (20): LanguageSwitcher(), choose(), rememberLocale(), BAR, HeaderBar(), HeaderLabels, MORE, MoreMenu() (+12 more)

### Community 207 - "checks.yml"
Cohesion: 0.08
Nodes (24): env, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY (+16 more)

### Community 208 - "creators/page.tsx"
Cohesion: 0.23
Nodes (19): CreatorsPage(), ComingSoonCreatorCard(), ComingSoonCreatorLabels, comingSoonCreatorLabels(), CreatorCard(), CreatorCardLabels, creatorCardLabels(), PLATFORM_NAMES (+11 more)

### Community 209 - "getDb"
Cohesion: 0.22
Nodes (18): Platform, acceptTerms(), clearDiscordUsername(), fail(), nowS(), setMarketingConsent(), AuthError, isAdmin() (+10 more)

### Community 210 - "tournaments/page.tsx"
Cohesion: 0.21
Nodes (16): COMING_SOON_SLOTS, TournamentsPage(), ComingSoonCard(), seedOf(), TournamentCard(), Arrow(), Chip(), Countdown() (+8 more)

### Community 211 - "mcp.ts"
Cohesion: 0.20
Nodes (17): json(), reply(), callTool(), Ctx, handleMcp(), Id, langOf(), langSchema (+9 more)

### Community 212 - "agent/index.ts"
Cohesion: 0.24
Nodes (15): RFC-8288, markdown(), AGENT_LINKS, appendVary(), frontMatter(), handleAgentRequest(), isAgentPath(), isPagePath() (+7 more)

### Community 213 - "markdown.ts"
Cohesion: 0.20
Nodes (14): absolute(), attr(), BLOCK, decodeEntities(), ENTITIES, fragmentToMarkdown(), hasFlag(), htmlToMarkdown() (+6 more)

### Community 214 - "custom-worker.ts"
Cohesion: 0.16
Nodes (8): worker, Env, INVITE_RETENTION_S, PENDING_UPLOAD_TTL_S, purgeAbandonedUploads(), purgeDatabase(), REPORT_RETENTION_S, runRetention()

### Community 215 - "search.ts"
Cohesion: 0.26
Nodes (10): count(), Hit, indexes, rank(), resultsMarkdown(), Section, siteIndex(), snippet() (+2 more)

### Community 216 - "Compliance, security and UX pass: report"
Cohesion: 0.18
Nodes (11): 1. Why rotate the Clerk production secret key, 2. Status of every item, 3. Things you need to do, 4. EU representative (GDPR Art. 27), 5. Brief for the lawyer and the Arabic translator, 6. How this was tested, Accessibility and UX, Compliance, security and UX pass: report (+3 more)

### Community 217 - "http.ts"
Cohesion: 0.25
Nodes (8): BASE_HEADERS, ReplyOptions, EDGE_CACHE_HEADER, EDGE_CACHEABLE, EDGE_NO_STORE, isEdgeCacheable(), STATIC_PATH, withEdgeCachePolicy()

### Community 218 - "teams/page.tsx"
Cohesion: 0.31
Nodes (9): one(), queryString(), readFilters(), TeamsPage(), signInHref(), FilterValues, TeamFilters(), GAME_KEYS (+1 more)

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

### Community 226 - "dictionaries.ts"
Cohesion: 0.47
Nodes (5): cache, deepMerge(), getDictionaryFor(), isPlainObject(), loaders

## Knowledge Gaps
- **12 isolated node(s):** `RFC-5246`, `RFC-2253`, `RFC-9440`, `RFC-3339`, `RFC-8288` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 2160 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **161 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `teams/actions.ts`, `constants.ts`, `legal/index.ts`, `well-known.ts`, `next.config.ts`, `leaderboard/page.tsx`, `Hero.tsx`, `community/page.tsx`, `server.ts`, `package.json`, `getDictionary`, `clips/actions.ts`, `leaderboard/page.tsx`, `dependencies`, `i18n/config.ts`, `guard.ts`, `fill`, `UploadForm.tsx`, `HeaderBar.tsx`, `creators/page.tsx`, `layout.tsx`, `tournaments/page.tsx`, `getDb`, `teams/page.tsx`, `dictionaries.ts`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **What connects `RFC-5246`, `RFC-2253`, `RFC-9440` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `cloudflare-env.d.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.002068252326783868 - nodes in this community are weakly interconnected._
- **Why does `AbortSignal` connect `ServiceWorkerGlobalScope` to `cloudflare-env.d.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `teams/actions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06775383420695011 - nodes in this community are weakly interconnected._
- **Why does `BrowserRunDevtools` connect `BrowserRunDevtools` to `cloudflare-env.d.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `tournaments/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1471264367816092 - nodes in this community are weakly interconnected._