# stores/

## Purpose
Centralized Pinia client-state layer for the storefront: shopping cart, AI chatbot widget state, a product catalog mock/demo store, RBAC role/permission definitions, and the logged-in user record. None of these stores call `services/api/*` directly — data is local/mocked or synced via `localStorage`; real API calls happen in plugins/composables/pages, which then push results into these stores (notably [`plugins/auth.client.js`](../plugins/CLAUDE.md) calling `useUserStore().setUser()`).

## Key files
- `cart.js` — `useCartStore` (id `cart`), Options API store. Owns `items` and `isOpen`. Persists to `localStorage` key `cart`.
- `chat.js` — `useChatStore` (id `chat`), Options API store. Owns chatbot `currentSession`, `sessions`, UI flags, and a canned/rule-based response engine. Persists to `localStorage` key `chat-sessions`.
- `globalStore.js` — `useGlobalStore` (id `globalStore`). Empty scaffold (`state: { data: 'store' }`, no getters/actions) — appears unused/dead code.
- `products.js` — `useProductsStore` (id `products`), setup-style store. Hardcoded demo pharmacy `products` array (Farsi/English, pricing, stock, prescription flags) plus static `categoryItems`. In-memory CRUD only, no persistence, no API.
- `roles.ts` — `useRolesStore` (id `roles`), setup-style store, **TypeScript**. Hardcoded `roles` array (owner/admin/pharmacist/support/customer), each with a `permissions` matrix (users/products/orders × create/read/update/delete). In-memory only.
- `user.js` — `useUserStore` (id `userStore`), setup-style store. Owns `currentUser`. Persists to `localStorage` key `user.data`, with cross-tab sync via a `storage` event listener plus a 500ms same-tab polling fallback.

## Public surface
- **cart.js** — state: `items[]`, `isOpen`. Getters: `itemCount`, `subtotal`, `total` (items total only, same as `subtotal`; no shipping, no discount, since the checkout quote prices those — changed 2026-11-11, the old flat $5.99 placeholder is gone), `hasItems`. Actions: `loadCartItems()`/`loadFromStorage()`, `addItem(product)`, `removeItem(id)`, `updateQuantity(id, qty)`, `incrementQuantity(id)`, `decrementQuantity(id)`, `clearCart()`, `toggleCart()/openCart()/closeCart()`, `saveToStorage()`.
- **chat.js** — state: `currentSession`, `sessions[]`, `isOpen`, `isTyping`, `isMinimized`. Getters: `currentMessages`, `hasMessages`, `sessionCount`. Actions: `initSession()`, `sendMessage(content)`, `generateAIResponse(msg)`, `getContextualResponse(msg)`, `clearCurrentSession()`, `toggleChat()/minimizeChat()/maximizeChat()/closeChat()`, `saveToStorage()/loadFromStorage()`.
- **globalStore.js** — no usable surface.
- **products.js** — state: `products`, `categoryItems`. Actions: `getById(id)`, `addProduct(data)`, `updateProduct(updated)`, `removeProduct(id)`. Consumed by `pages/panel/products/*.vue`, `pages/medications/index.vue`, `components/FeaturedProducts.vue`, `components/HeroSection.vue`.
- **roles.ts** — state: `roles`. Action: `updatePermission(roleId, domain, action, value)`. Consumed by `pages/panel/products/{index,new,[id]}.vue`, [`composables/useUpdateRolePermission.ts`](../composables/CLAUDE.md).
- **user.js** — state: `currentUser`, `permissions` (distinct `{module, action}` READ grants from `POST api/auth/me/permissions`, or `null`; persisted to `localStorage['user.permissions']` so the `/panel` guard can read it synchronously on reload; added 2026-10-29). Actions: `setUser(user)`, `setPermissions(list)`, `clearUser()` (also clears permissions). Consumed by [`plugins/auth.client.js`](../plugins/CLAUDE.md), `middleware/panel-access.js`, [`composables/useUserPanelTabs.js`](../composables/CLAUDE.md), `pages/panel/{profile,address}.vue`, `components/dashboard/customer/CustomerDashboard.vue`, `components/Header.vue`, `pages/panel.vue`.

## Data flow and dependencies
- No store here imports from `services/api/*` directly. Real backend calls happen in [`plugins/auth.client.js`](../plugins/CLAUDE.md) (`$api.auth.fetchUser`), which writes into `user.js`, and now also in `pages/cart.vue` (`$api.payments.checkout/quote`, `$api.address.getAddresses`) for the api-9 checkout flow — the page reads `cart.js` state and `user.js`'s `currentUser.person.id`, but `cart.js`/`products.js` themselves still hold no API logic. [`services/api/products.js`](../services/api/CLAUDE.md), `orders.js`, etc. exist but aren't wired to `products.js`/`cart.js` — those stores are self-contained demo/mock data. This is a tracked gap for Phase 2 integration: cart items' `id` is used as `goodsId` in `CheckoutItemDTO` with no real link to backend `goods` records, and `cart.js` has no `batchId` field at all (checkout always sends `batchId: null`).
- `roles.ts` feeds authorization only indirectly: `middleware/panel-access.js` and [`composables/useUserPanelTabs.js`](../composables/CLAUDE.md) gate `/panel/*` routes using `userStore.permissions` (BACK-driven) falling back to `userStore.currentUser` plus a hardcoded per-role map in `utils/panelMenus.js` — not sourced from `roles.ts`'s `permissions` matrix, which is only consumed by the admin "Roles" management UI itself.
- Consumers: cart UI (`pages/cart.vue`, `components/Header.vue`), chatbot widget (`components/ChatbotWidget.vue`), product listing/detail/admin pages, user/auth-dependent panel pages.

## Gotchas
- **`roles.ts` is still TypeScript** despite the project's TS→JS revert (`209e98b`) — same drift as its consumers `useUpdateRolePermission.ts` and `useUserPanelTabs.js` in [`composables/`](../composables/CLAUDE.md).
- `user.js` persistence is explicitly marked `// TEMPORARY`, standing in until a real `/api/auth/me` endpoint exists.
- `user.js` runs a `setInterval` poll every 500ms (never cleared) in addition to a `storage` event listener — redundant mechanism for the same purpose.
- **No cart merge-on-login**: `cart.js` is fully decoupled from auth state — cart contents aren't cleared or merged across login/logout, so they can leak across accounts sharing a browser.
- `getUserRole()` (in `useUserPanelTabs.js`) falls back to `'admin'`, not `'customer'`, when the role is missing/invalid.
- Route gating uses a hardcoded table separate from `roles.ts`'s permission matrix — the two sources of truth can drift.
- `globalStore.js` is dead/empty — safe candidate for removal.
- `chat.js`'s "AI" responses are hardcoded keyword matching with a fake delay, not a real API/LLM call.
- `products.js` and `roles.ts` data is in-memory only — a page refresh discards any admin edits.

Last synced: 2026-11-11 (cart.js total = items total, B2 follow-up)
- **(2026-12-28) Drug assistant contract.** `sendMessage(content, drug)` now returns `{ ok, fieldErrors }`. With a `drug` it calls `$api.medical.askDrugAssistant` (no login needed; the token goes along only when present) and stores `{ content: answer, recognizedDrug, sourceUrl, remaining, limit }`. Errors show the response `message` (fallbacks per 400/429/503 in `DRUG_ERROR_TEXT`), and a 400's `data.validationErrors` (array of `{field, message}` or a field map) comes back as `fieldErrors` for the form. The old 401 «وارد حساب شوید» text is gone.
