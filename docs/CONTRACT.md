SHARED PROJECT BRIEF

EthioCreator Hub is a bilingual class prototype connecting Ethiopian creators, businesses and fans. Use one React frontend, one Node.js/Express API and one PostgreSQL database. Preserve the repository’s existing language, package manager and conventions. For an empty repository, use Vite, React and JavaScript modules, Express, pg, SQL migrations and Jest. Do not create a second application.

Use this allocation if the original proposal assigns work differently.
- Beamlak owns the shared React interface, localization, discovery and gifting screens, and notifications.
- Elias owns project setup, database infrastructure, server payments, integration and release.
- Adonay owns identity, profiles, verification, access control, admin navigation, audit and disputes.
- Abdusalam owns challenges, winners and the compiled class report.
- Aymen owns fictional listings, contracts, moderation and promotions.

Use TikTok, Facebook, Telegram and Instagram in core flows. YouTube is for profile links and gifting only. Demonstrate fictional sales and rentals only. No real account handover, collection of social credentials, money custody, live payments, withdrawals or escrow. Test gifts use ETB and verified, non-demo channels. Do not add AI features to this app.

HOW THE PARTS CONNECT

Follow working repository contracts when present. For missing interfaces, use the defaults below. Propose changes to another owner's files in HANDOFF.md inside your module. Avoid competing edits to root files. Use a development-only fixture when another endpoint is missing. Tell me which fixture to remove and what will replace it. Keep fixtures out of production paths. Never bypass authorization to make a demo pass.

Prefer one authenticated HTTPS origin. Use /api/v1 as the API base. The paths below are relative to it. IDs are opaque strings. Timestamps are ISO 8601 UTC. Amounts are fixed decimal strings in ETB. Serialize an individual resource or list as {"data":...}. Return failures as {"error":{"code":"ENTRY_EXISTS","field":"link"}}. Use 401 for missing login, 403 for denied access, 404 for a missing resource, 409 for conflicts and 422 for invalid input. Translate codes in React.

In a fresh project, each API feature exports an Express router from its own index.js. Elias mounts it under /api/v1. Each web feature exports a routes array from index.jsx with objects {path, element, roles}. Beamlak combines the arrays in App.jsx. Admin screens exposed by each feature are linked from Adonay’s admin dashboard. Each owner supplies English and Amharic strings with the same keys in its feature folder. Beamlak loads them in the shared UI. Use the project's existing equivalents when available.

Keep SQL in repositories and permission rules in service code. Use parameterized queries, secret environment variables on the server, and transactions for dependent updates. Name new migrations 001_identity, 010_challenges, 020_deals, 030_gifts, 040_notifications, 050_disputes, with .sql extension. Each feature owner writes their own migrations and test data. Run them in numeric order. Never reset or overwrite shared data.

SHARED INTERFACES

Adonay provides req.user = {id, name, role} through session middleware. Roles are creator, business, fan and admin. Export requireAuth, requireRole(...roles) and getChannel(client, id) from api/src/shared/access.js. The server must check object ownership in addition to roles. Use writeAudit(client, {actorId, action, targetType, targetId, reason}) from api/src/shared/audit.js. Beamlak provides notify(client, {userId, eventKey, messageKey, params}) from api/src/modules/notifications/service.js. Use unique event keys per recipient. Elias provides pool and withTransaction(fn) from api/src/db/index.js. The callback receives a PostgreSQL client.

For a new React shell, use api(path, {method, body}) from web/src/shared/api.js. It adds /api/v1, sends session credentials and returns the unwrapped data or throws an error with code and field. Use useSession() and useI18n() from web/src/shared/index.js. Return {user, refresh} and {language, setLanguage, t} respectively. Each owner should use Beamlak's Button, Field and Status components when available.

Adonay provides POST /auth/register, /auth/login and /auth/logout, GET /auth/me, PATCH /me/profile, POST /me/channels, GET /creators?platform=...&q=..., GET /creators/:id and POST /admin/channels/:id/verify. A creator returns {id,name,bio,city,verified,channels}. A channel returns {id,creatorId,platform,url,verified,isDemo}. Editing a channel URL clears verification. Verify a public proof manually. The admin role is provisioned privately. Use a password hash, secure cookie sessions, request forgery protection and rate limits for auth.

Abdusalam provides GET and POST /challenges and POST /challenges/:id/entries with {channelId,link}. A challenge carries {id,businessId,title,platform,rules,prizeEtb,deadline,status,winnerEntryId}. PATCH /entries/:id/review marks an entry eligible or rejected. POST /admin/challenges/:id/winner takes {entryId} after closing. Confirm only an eligible entry for that challenge. Notify participants and audit the decision.

Aymen provides GET and POST /listings, POST /admin/listings/:id/hide, POST /listings/:id/contracts, POST /contracts/:id/accept and POST /contracts/:id/handover. Sellers are creators and buyers are businesses. Require isDemo=true. Validate dates, lock the listing and recheck availability on final consent. Record a simulated handover. For promotions, POST /offers creates terms with {creatorId,platform,deliverables,priceEtb,dueAt}. POST /offers/:id/respond takes {action,revision,terms} for accept, reject or counter. POST /agreements/:id/deliver and /agreements/:id/complete are for the creator and business respectively.

Elias provides POST /gifts with {creatorId,channelId,amountEtb,message}. Send an Idempotency-Key header per checkout action. Return {id,status,amountEtb,currency,mode,checkoutUrl}. GET /gifts/:id and GET /gifts are for authorized participants. GET /admin/payments is for admins. A receipt shows pending, succeeded or failed. Only a matching server result can mark a gift succeeded. Safely handle repeated events, mismatches and timeouts. Use mock or chapa_test mode only and visibly label the mode. Keep test credentials on the server. A mock is never proof of a sandbox payment.

Beamlak provides GET /notifications and PATCH /notifications/:id/read for the recipient only. Adonay provides POST /disputes, GET /disputes/:id, GET /admin/disputes and POST /admin/disputes/:id/resolve. Use {targetType,targetId,reason,evidenceUrl}. A report must reference exactly one challenge, contract, agreement or gift involving the caller. Each relevant service provides participantIds(client, targetType, targetId). The admin verifies evidence, records a reason and notifies the parties. A case never moves funds.

DESIGN AND ACCEPTANCE

Use navy #15324B headings and teal #086D68 actions on white. Use 16 px body text with Inter and Noto Sans Ethiopic fallbacks. Check keyboard access, visible focus, labeled inputs, meaningful errors and loading, empty and success states. Preserve English and Amharic text at 360, 768 and 1440 CSS pixels. The proposal targets WCAG 2.2 AA and usable core screens in 3 seconds at 1.5 Mbps download and 150 ms round-trip latency. Report cold and warm results separately if measured.

Use fictional test fixtures. For a shared gift example, use creator c1, channel s1, fan f1, verified YouTube channel and amountEtb "100.00". Use a separate verified Instagram channel s2 for challenges. Use demo channel d1 only for a listing. In repositories with generated IDs, resolve equivalent fixtures from seed data. Never put secrets, real survey data or database dumps into source or the response.
