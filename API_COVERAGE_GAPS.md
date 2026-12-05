# Endpoint coverage gaps

Source: `frontend_endpoints_fa.docx` (backend inventory, last checked 2026-11-03) compared against `services/api/**/*.js` on 2026-11-16.

Automatic path matching only (script heuristic, so read the lists below as candidates, not facts): an entry here has no wrapper whose path string matches. Paths written in the doc as `/get, /update` shorthand are not expanded, so some "missing" items below are false positives. Sections: A guest, B customer, C staff, D platform.

479 endpoints in doc, 98 without a matching wrapper.


## Section A
- `/api/locations/provinces`
- `/api/locations/provinces/by-slug/{provinceSlug}/cities`
- `/api/locations/provinces/{id}/cities`

## Section A1
- `/api/auth/refresh`

## Section B
- `/api/addresses/person`
- `/api/auth/me/profile`
- `/api/blog/comments/{id}`
- `/api/persons/get-by-id`
- `/api/returns/my/orders/{orderId}`
- `/api/tickets/my/attachments/{attachmentId}`
- `/api/tickets/my/{id}/messages/{messageId}/attachments`

## Section C
- `/api/addresses/person`
- `/api/admin/returns/orders/{orderId}`
- `/api/admin/returns/{id}/photos/{photoId}`
- `/api/admin/tickets/attachments/{attachmentId}`
- `/api/admin/tickets/messages/{messageId}`
- `/api/admin/tickets/{id}/messages/{messageId}/attachments`
- `/api/admin/wallets/person/{personId}`
- `/api/admin/wallets/person/{personId}/adjust`
- `/api/admin/wallets/person/{personId}/transactions`
- `/api/admin/workflow/calendar/days/{id}`
- `/api/attachments/by-reference/delete`
- `/api/attachments/primary`
- `/api/auth/me/...`
- `/api/auth/me/menus`
- `/api/auth/me/profile`
- `/api/elastic/reindex/tenant`
- `/api/order-items/by-order`
- `/api/persons/activate`
- `/api/persons/deactivate`
- `/api/persons/get-all`
- `/api/persons/get-by-id`
- `/api/persons/search`
- `/api/report/current-roles`
- `/api/role-endpoint-permissions/by-permission`
- `/api/role-endpoint-permissions/delete/by-permission`
- `/api/role-endpoint-permissions/delete/by-role`
- `/api/role-endpoint-permissions/get`
- `/api/search/orders/suggest`
- `/api/search/suggest`
- `/api/suppliers/search`

## Section D
- `/api/...`
- `/api/admin/access/role`
- `/api/admin/access/role/filter`
- `/api/admin/access/user`
- `/api/admin/access/user/filter`
- `/api/admin/backups/database`
- `/api/admin/backups/elasticsearch`
- `/api/admin/endpoint-permissions/by-module`
- `/api/admin/endpoint-permissions/create`
- `/api/admin/endpoint-permissions/delete`
- `/api/admin/endpoint-permissions/get`
- `/api/admin/endpoint-permissions/grouped`
- `/api/admin/endpoint-permissions/modules`
- `/api/admin/endpoint-permissions/update`
- `/api/admin/reports`
- `/api/admin/reports/all`
- `/api/admin/reports/delete`
- `/api/admin/reports/executions`
- `/api/admin/reports/generate`
- `/api/admin/reports/get`
- `/api/admin/reports/preview-sql`
- `/api/admin/reports/update`
- `/api/admin/sms-campaign-quotas/{tenantCode}`
- `/api/admin/sms-campaign-quotas/{tenantCode}/account`
- `/api/admin/sms-campaign-quotas/{tenantCode}/account/check`
- `/api/admin/sms-campaign-quotas/{tenantCode}/account/test`
- `/api/admin/sms-campaign-quotas/{tenantCode}/own-account`
- `/api/admin/workflow/holidays`
- `/api/admin/workflow/holidays/{id}`
- `/api/auth/me/menus`
- `/api/elastic/reindex`
- `/api/elastic/reindex/{id}`
- `/api/elasticsearch/backup`
- `/api/elasticsearch/repository`
- `/api/elasticsearch/restore`
- `/api/elasticsearch/snapshots`
- `/api/goods`
- `/api/role-endpoint-permissions/by-permission`
- `/api/role-endpoint-permissions/delete/by-permission`
- `/api/role-endpoint-permissions/delete/by-role`
- `/api/role-endpoint-permissions/get`
- `/api/search/orders/reindex`
- `/api/tenants`
- `/api/tenants/activate`
- `/api/tenants/create`
- `/api/tenants/get`
- `/api/tenants/payment-gateways/list`
- `/api/tenants/payment-gateways/set`
- `/api/tenants/settings/list`
- `/api/tenants/settings/reset`
- `/api/tenants/settings/set`
- `/api/tenants/suspend`
- `/api/tenants/update`
- `/api/user-roles`
- `/api/user-roles/all`
- `/api/user-roles/delete`
- `/api/user-roles/get-by-id`


## Reading guide (hand-checked against the code)
- **Likely false positives:** `/api/auth/refresh` (called from `plugins/api.js`, not a wrapper), `/api/locations/*` and `/api/addresses/person` (wrappers exist in `services/api/panel/address.js` with a different path style), `/api/auth/me/profile`, `/api/admin/wallets/person/*` and `/api/admin/returns/*` ids (wrappers build the path from an id argument), and any `/...` shorthand row.
- **Section D (platform admin: tenants, backups, report builder, endpoint-permissions, SMS quotas, holidays, access):** intentionally not built, see "Blocked" in `BACKEND_SYNC_CHECKLIST.md`.
- **Candidates worth a real look for staff (section C):** `/api/persons/*` (search, get-all, activate, deactivate), `/api/suppliers/search`, `/api/order-items/by-order`, `/api/search/suggest`, `/api/search/orders/suggest`, `/api/elastic/reindex/tenant`, `/api/attachments/primary`, `/api/attachments/by-reference/delete`, `/api/role-endpoint-permissions/*` read/delete variants, `/api/report/current-roles`, ticket attachment and message-delete routes under `/api/admin/tickets`, and workflow calendar day delete by id.
- **Candidates for customers (section B):** `/api/blog/comments/{id}` (already the partial B7), ticket attachment routes under `/api/tickets/my`, and `/api/returns/my/orders/{orderId}` (check it is the returnable-items call).
- The doc's `/get, /update, /delete` shorthand rows were not expanded, so those routes were not checked.
