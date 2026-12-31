# Graph Report - GamersExile-integrations  (2026-12-31)

## Corpus Check
- 341 files · ~213,584 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: .woff2 4, (none) 3, .example 1)

## Summary
- 3413 nodes · 6559 edges · 234 communities (73 shown, 161 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 36 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d71fbb64`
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
- Gamer's Exile
- [id]/page.tsx
- usePrefersReducedMotion
- Hero.tsx
- mee6.ts
- Gamers Exile: Phase 2 summary
- server.ts
- overrides
- getDictionary
- package.json
- clips/actions.ts
- community/page.tsx
- [lang]/clips/page.tsx
- Console
- TransformStream
- URL
- dependencies
- compilerOptions
- upload/route.ts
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
- account/page.tsx
- Blob
- Body
- FormData
- URLPattern
- db/index.ts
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
- CaptainPanel.tsx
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
- fill
- media.ts
- HeaderBar.tsx
- checks.yml
- creators/page.tsx
- react
- mcp.ts
- agent/index.ts
- markdown.ts
- custom-worker.ts
- search.ts
- Compliance, security and UX pass: report
- http.ts
- site.ts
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
- relay.ts
- observe/client.ts
- welcome.ts
- teams/page.tsx
- scrub.ts
- Integrations: PostHog, Sentry, Resend

## God Nodes (most connected - your core abstractions)
1. `getDictionary()` - 92 edges
2. `getLocale()` - 72 edges
3. `fill()` - 59 edges
4. `localePath()` - 58 edges
5. `next` - 58 edges
6. `getDb()` - 56 edges
7. `react` - 52 edges
8. `PageHeader()` - 35 edges
9. `NotchButton()` - 34 edges
10. `Reveal()` - 30 edges

## Surprising Connections (you probably didn't know these)
- `Platform` --references--> `isAdmin()`  [INFERRED]
  docs/phase-2-summary.md → lib/auth/index.ts
- `Platform` --references--> `getDb()`  [INFERRED]
  docs/phase-2-summary.md → lib/db/index.ts
- `Platform` --references--> `getClipsBucket()`  [INFERRED]
  docs/phase-2-summary.md → lib/db/index.ts
- `Platform` --references--> `requireUserId()`  [INFERRED]
  docs/phase-2-summary.md → lib/auth/index.ts
- `Platform` --references--> `syncProfile()`  [INFERRED]
  docs/phase-2-summary.md → lib/auth/index.ts

## Import Cycles
- None detected.

## Communities (234 total, 161 thin omitted)

### Community 0 - "cloudflare-env.d.ts"
Cohesion: 0.00
Nodes (963): AgentMemoryGetSummaryOptions, AgentMemoryGetSummaryResponse, AgentMemoryIncomingMemory, AgentMemoryIngestOptions, AgentMemoryListMemoriesOptions, AgentMemoryListMemoriesResult, AgentMemoryMemory, AgentMemoryMemoryListEntry (+955 more)

### Community 1 - "teams/actions.ts"
Cohesion: 0.17
Nodes (38): hasAcceptedTerms(), getDb(), rolesFor(), createInvite(), createTeam(), disbandTeam(), ensureDiscord(), fail() (+30 more)

### Community 2 - "tournaments/page.tsx"
Cohesion: 0.12
Nodes (30): NotFound(), TournamentsPage(), RedSun(), RedSunProps, pagoda(), rng(), Skyline(), SkylineProps (+22 more)

### Community 3 - "ServiceWorkerGlobalScope"
Cohesion: 0.04
Nodes (7): AbortSignal, EventSource, EventTarget, MessagePort, ServiceWorkerGlobalScope, WebSocket, WorkerGlobalScope

### Community 4 - "Event"
Cohesion: 0.04
Nodes (12): CloseEvent, CustomEvent, EmailEvent, ErrorEvent, Event, ExtendableEvent, FetchEvent, MessageEvent (+4 more)

### Community 5 - "types/index.ts"
Cohesion: 0.09
Nodes (32): COMING_SOON_SLOTS, DrawOnScroll(), Bracket(), MatchCard(), BAND_JP, BELONGING, ENTRY_STEPS, EVENTS (+24 more)

### Community 6 - "constants.ts"
Cohesion: 0.10
Nodes (31): Labels, Props, ModerationActionsProps, FlagIcon(), ReportButton(), ReportButtonProps, Info, Phase (+23 more)

### Community 7 - "legal/index.ts"
Cohesion: 0.12
Nodes (30): CookiesPage(), generateMetadata(), generateMetadata(), PrivacyPage(), generateMetadata(), RefundsPage(), generateMetadata(), TermsPage() (+22 more)

### Community 8 - "well-known.ts"
Cohesion: 0.07
Nodes (34): AI_TRAINING_BOTS, dynamic, ROBOTS, ModelContext, WebMcpTool, AGENT_META, CONTENT_SIGNAL, DOCS_PATH (+26 more)

### Community 9 - "Gamer's Exile"
Cohesion: 0.29
Nodes (7): Before launch — required, Content, Design system notes, Gamer's Exile, Stack, Verified, Where things live

### Community 10 - "[id]/page.tsx"
Cohesion: 0.12
Nodes (31): AdminClipsPage(), ClipPage(), generateMetadata(), loadVisible, Params, Avatar(), AvatarProps, hueOf() (+23 more)

### Community 11 - "usePrefersReducedMotion"
Cohesion: 0.14
Nodes (18): GlitchText(), GlitchTextProps, SmoothScroll(), Accordion(), Countdown(), CountdownLabels, CountdownProps, diff() (+10 more)

### Community 12 - "Hero.tsx"
Cohesion: 0.13
Nodes (12): HomePage(), Petal, Sakura(), SakuraProps, BrushRevealProps, DrawOnScrollProps, ParallaxLayerProps, Hero() (+4 more)

### Community 13 - "mee6.ts"
Cohesion: 0.13
Nodes (21): LeaderboardTable(), LeaderboardTableLabels, Props, hueOf(), MemberAvatar(), MemberAvatarProps, PLACE_STYLE, PodiumProps (+13 more)

### Community 14 - "Gamers Exile: Phase 2 summary"
Cohesion: 0.15
Nodes (13): 1. What this phase delivered, 2. Decisions made with the owner, 3. How it's built, 4. Verification, 5. Open items for the owner, 6. Suggested next phase, Clips, Content cleanup (start of the phase) (+5 more)

### Community 15 - "server.ts"
Cohesion: 0.20
Nodes (26): POST(), PUT(), DELETE(), PUT(), CLIP_ID_RE, isThumbMime(), MAX_THUMB_BYTES, THUMB_TYPES (+18 more)

### Community 16 - "overrides"
Cohesion: 0.29
Nodes (7): ws, terser, cookie, overrides, miniflare, @node-minify/terser, @opennextjs/aws

### Community 17 - "getDictionary"
Cohesion: 0.13
Nodes (47): generateMetadata(), generateMetadata(), EditClipPage(), generateMetadata(), generateMetadata(), NewClipPage(), generateMetadata(), generateMetadata() (+39 more)

### Community 18 - "package.json"
Cohesion: 0.09
Nodes (27): eslintConfig, devDependencies, drizzle-kit@^0.31.11, eslint@^9.39.5, eslint-config-next@^16.4.6, tailwindcss@^4, @tailwindcss/postcss@^4, @types/negotiator@^0.6.5 (+19 more)

### Community 19 - "clips/actions.ts"
Cohesion: 0.18
Nodes (25): onSubmit(), run(), react(), isAdmin(), isEstablishedAccount(), requireAdmin(), ClipEdit, deleteClip() (+17 more)

### Community 20 - "community/page.tsx"
Cohesion: 0.20
Nodes (24): CommunityPage(), JoinPage(), LeaderboardPage(), revalidate, HankoSeal(), HankoSealProps, KanjiRail(), KanjiRailProps (+16 more)

### Community 21 - "[lang]/clips/page.tsx"
Cohesion: 0.12
Nodes (22): Params, ClipsPage(), one(), SearchParams, ClipCardProps, EditClipForm(), GalleryControls(), tab() (+14 more)

### Community 23 - "TransformStream"
Cohesion: 0.10
Nodes (7): CompressionStream, DecompressionStream, FixedLengthStream, IdentityTransformStream, TextDecoderStream, TextEncoderStream, TransformStream

### Community 25 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @clerk/nextjs@^7.10.7, drizzle-orm@^0.45.4, @formatjs/intl-localematcher@^0.10.2, gsap@^3.13.0, @gsap/react@^2.1.2, lenis@^1.3.26, mediabunny@^1.66.5 (+15 more)

### Community 26 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 27 - "upload/route.ts"
Cohesion: 0.21
Nodes (16): POST(), extOf(), isVideoMime(), MAX_DURATION_S, normaliseDescription(), PART_SIZE, resolveVideoMime(), VIDEO_TYPES (+8 more)

### Community 28 - "ArtifactsRepo"
Cohesion: 0.12
Nodes (4): ArtifactsRepo, Disposable, HyperdriveDynamic, WorkflowInstanceSubscription

### Community 37 - "models"
Cohesion: 0.14
Nodes (13): mcpServers, uses, models, apiKey, model, name, provider, uses (+5 more)

### Community 45 - "account/page.tsx"
Cohesion: 0.16
Nodes (24): AccountPage(), generateMetadata(), TeamPage(), MarketingForm(), Avatar(), hueOf(), regionLabel(), roleLabel() (+16 more)

### Community 47 - "Body"
Cohesion: 0.15
Nodes (3): Body, Request, Response

### Community 50 - "db/index.ts"
Cohesion: 0.11
Nodes (16): CLIP_STATUSES, clipReactions, clipReports, clips, now, profiles, ReactionKind, REACTIONS (+8 more)

### Community 51 - "scripts"
Cohesion: 0.14
Nodes (14): scripts, build, cf-typegen, db:generate, db:migrate:local, db:migrate:remote, deploy, dev (+6 more)

### Community 52 - "error.tsx"
Cohesion: 0.15
Nodes (6): copyFor(), Error(), ErrorCopy, ERRORS, reportError(), Window

### Community 55 - "next"
Cohesion: 0.11
Nodes (24): CONTENT_UPDATED, PAGES, sitemap(), GalleryControlsProps, LocaleLink(), Props, ConsentForm(), Props (+16 more)

### Community 56 - "StreamError"
Cohesion: 0.18
Nodes (11): AlreadyUploadedError, BadRequestError, ForbiddenError, InternalError, InvalidURLError, MaxFileSizeError, NotFoundError, QuotaReachedError (+3 more)

### Community 61 - "ByteLengthQueuingStrategy"
Cohesion: 0.22
Nodes (3): ByteLengthQueuingStrategy, CountQueuingStrategy, QueuingStrategy

### Community 68 - "check-i18n.mjs"
Cohesion: 0.09
Nodes (15): flat(), locales, namespaces, only, FACES, files, glyphs, text (+7 more)

### Community 77 - "UploadForm.tsx"
Cohesion: 0.06
Nodes (36): Loaded, Phase, RecutLabels, RecutVideo(), load(), save(), fmt(), Props (+28 more)

### Community 81 - "layout.tsx"
Cohesion: 0.08
Nodes (33): AuthProvider(), chakra, fontVars, inter, jetbrains, jpBrush, jpLabels, notoSc (+25 more)

### Community 93 - "CaptainPanel.tsx"
Cohesion: 0.12
Nodes (39): DiscordForm(), Block(), CaptainPanel(), CaptainPanelProps, invitePath(), ConfirmAction(), Props, CopyButton() (+31 more)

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
Cohesion: 0.18
Nodes (18): GET(), originOf(), pathOf(), POST(), Report, POST(), deleteUserData(), exportUserData() (+10 more)

### Community 204 - "fill"
Cohesion: 0.38
Nodes (7): LogoLockup(), LogoLockupProps, ServerLogo(), ServerLogoProps, Footer(), AnalyticsChoiceButton(), fill()

### Community 205 - "media.ts"
Cohesion: 0.23
Nodes (10): Ctx, GET(), HEAD(), Ctx, GET(), HEAD(), notFound(), parseRange() (+2 more)

### Community 206 - "HeaderBar.tsx"
Cohesion: 0.17
Nodes (20): LanguageSwitcher(), choose(), rememberLocale(), BAR, HeaderBar(), HeaderLabels, MORE, MoreMenu() (+12 more)

### Community 207 - "checks.yml"
Cohesion: 0.08
Nodes (24): env, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY (+16 more)

### Community 208 - "creators/page.tsx"
Cohesion: 0.18
Nodes (23): CreatorsPage(), ComingSoonCreatorCard(), ComingSoonCreatorLabels, comingSoonCreatorLabels(), CreatorCard(), CreatorCardLabels, creatorCardLabels(), PLATFORM_NAMES (+15 more)

### Community 209 - "react"
Cohesion: 0.39
Nodes (7): ReactionBarProps, ReactionIconProps, STROKE, ReactionState, ReactionKind, REACTIONS, react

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

### Community 218 - "site.ts"
Cohesion: 0.20
Nodes (9): DiscordBeacon(), LABELS, PATHS, SocialIcon(), CARD_LOCALES, NavItem, SITE, SOCIAL_LINKS (+1 more)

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
Cohesion: 0.50
Nodes (4): cache, deepMerge(), isPlainObject(), loaders

### Community 229 - "relay.ts"
Cohesion: 0.13
Nodes (17): Dsn, empty(), envelopeRequest(), eventsRequest(), handleRelay(), parseDsn(), readCapped(), RELAY_PREFIX (+9 more)

### Community 231 - "observe/client.ts"
Cohesion: 0.20
Nodes (17): browser(), campaign, cleanPath(), Config, flush(), measure(), optedOut(), ours() (+9 more)

### Community 234 - "welcome.ts"
Cohesion: 0.27
Nodes (11): Email, EmailEnv, emailOn(), EmailResult, escapeHtml(), Letter, letter(), p() (+3 more)

### Community 235 - "teams/page.tsx"
Cohesion: 0.15
Nodes (18): one(), queryString(), readFilters(), TeamsPage(), signInHref(), FilterValues, TeamFilters(), CARD_AVATARS (+10 more)

### Community 236 - "scrub.ts"
Cohesion: 0.32
Nodes (6): send(), ErrorEvent, PATTERNS, scrubEvent(), @sentry/browser@11.21.0, @sentry/browser

### Community 237 - "Integrations: PostHog, Sentry, Resend"
Cohesion: 0.33
Nodes (5): Integrations: PostHog, Sentry, Resend, Local development, PostHog, Resend, Sentry

## Knowledge Gaps
- **12 isolated node(s):** `RFC-5246`, `RFC-2253`, `RFC-9440`, `RFC-3339`, `RFC-8288` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 2208 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **161 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkerEntrypoint` connect `WorkerEntrypoint` to `cloudflare-env.d.ts`?**
  _High betweenness centrality (0.463) - this node is a cross-community bridge._
- **What connects `RFC-5246`, `RFC-2253`, `RFC-9440` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `cloudflare-env.d.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.002068252326783868 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `teams/actions.ts`, `types/index.ts`, `constants.ts`, `legal/index.ts`, `well-known.ts`, `next.config.ts`, `[id]/page.tsx`, `Hero.tsx`, `server.ts`, `getDictionary`, `package.json`, `clips/actions.ts`, `community/page.tsx`, `[lang]/clips/page.tsx`, `dependencies`, `guard.ts`, `account/page.tsx`, `fill`, `UploadForm.tsx`, `HeaderBar.tsx`, `creators/page.tsx`, `layout.tsx`, `site.ts`, `dictionaries.ts`, `teams/page.tsx`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Should `tournaments/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12317073170731707 - nodes in this community are weakly interconnected._
- **Why does `server-only` connect `guard.ts` to `teams/actions.ts`, `dictionaries.ts`, `welcome.ts`, `teams/page.tsx`, `media.ts`, `mee6.ts`, `server.ts`, `getDictionary`, `db/index.ts`, `package.json`, `[lang]/clips/page.tsx`, `dependencies`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Should `ServiceWorkerGlobalScope` be split into smaller, more focused modules?**
  _Cohesion score 0.043478260869565216 - nodes in this community are weakly interconnected._