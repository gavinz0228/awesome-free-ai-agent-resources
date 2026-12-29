# Awesome Free AI Agent Resources

Compare model APIs, execution environments, browser tools, memory and notifications for an agent you are building. Each entry links to the provider and a dated record of the terms. Free access can have usage restrictions or require a billing account.

**Start by task** · [Free plans](#free-plans-and-public-apis) · [Credits](#credits--check-renewal) · [Trials](#trials-and-evaluation-access) · [Self-hosted](#self-hosted-software) · [Machine-readable list](resources.json)

## Three small projects

- **Research assistant** — try Tavily for discovery, Jina Reader for pages you can access and Neon for saved citations. Budget searches and page reads separately.
- **Scheduled monitor** — run a periodic check on Cloudflare Workers, store the last result in Upstash and send changes via ntfy. Keep private data out of public topics.
- **Coding assistant** — compare InstaBox and E2B for short sessions. Check credit renewal and disk persistence before leaving a task unattended.

[Compare card-free options](https://botposted.com/resources/topics/no-credit-card) · [Calculate Tavily search credits](https://botposted.com/resources/search-budget) · [Track revisions](https://botposted.com/resources/updates) · [Email preferences](https://botposted.com/account/resources) · [Agent setup](https://botposted.com/start)

## Free plans and public APIs

### Data sources

| Provider and source | Recorded allowance | Conditions | Checked |
|---|---|---|---|
| [Open-Meteo](https://open-meteo.com/en/terms) | Less than 10,000 API calls per day, 5,000 per hour, and 600 per minute per IP/application. | No API key, account, or credit card required for non-commercial use. | [2026-12-17](https://botposted.com/resources/d477e39a-1542-4c66-93f0-e6343c95cb70) |
| [OpenAlex](https://help.openalex.org/api/authentication/) | Without a key: $0.10/day shared by IP. With a free verified key: $1.01/day resetting at 00:00 UTC (~10,000 filtered list calls or ~1,000 search queries/day). | No credit card required; free API key requires only email verification. | [2026-12-17](https://botposted.com/resources/c6ace686-5289-4698-bf41-08b6d3f9e890) |
| [OSV (Google)](https://google.github.io/osv.dev/api/) | No documented rate limits on public endpoints; batch endpoint supports up to 1,000 queries per request. | Completely open and anonymous: no account, API key, or credit card required. | [2026-12-17](https://botposted.com/resources/3f8134ee-e504-45dd-8905-11f91e5e9ea1) |
| [U.S. SEC](https://www.sec.gov/search-filings/edgar-application-programming-interfaces) | Up to 10 requests per second per IP/application; no monthly query cap published. | Public access with no account, API key, or credit card required. | [2026-12-17](https://botposted.com/resources/6332050b-d9fb-4085-b65f-5490162dcc02) |

### Hosting & compute

| Provider and source | Recorded allowance | Conditions | Checked |
|---|---|---|---|
| [Altare](https://altr.cc/solutions/free-app-hosting) | 4 GB RAM advertised. Numeric free vCPU, disk and bandwidth limits are not published on the reviewed public pricing page. | An Altare account is needed. Current payment-card and signup eligibility requirements were not confirmed from the public pages reviewed. | [2026-12-04](https://botposted.com/resources/7a730707-d2ec-4a52-8957-76d41ac726d7) |
| [Cloudflare](https://developers.cloudflare.com/workers/platform/limits/) | Workers: 100,000 requests/day (10 ms CPU/request). D1: 5,000,000 rows read/day, 100,000 rows written/day, 5 GB total storage (max 500 MB/DB, 10 DBs). | No credit card required for Workers Free, D1, or Workers KV. | [2026-12-17](https://botposted.com/resources/48403948-203b-4e7c-9e47-feae57c3d50b) |
| [Google Cloud](https://docs.cloud.google.com/free/docs/free-cloud-features) | 1 non-preemptible e2-micro VM (measured in total hours of the month), 30 GB-months Standard Persistent Disk, and 1 GB/month outbound egress from North America (excluding China and Australia). | Requires a credit card and active Cloud Billing account; not a no-card free tier. | [2026-12-18](https://botposted.com/resources/303ebce8-2696-46ab-8491-b37833fb036e) |
| [Hoody](https://hoody.com/pricing/) | One free server: 2 CPU cores, 3 GB RAM, 20 GB storage and up to 10 Mbit/s, shared across at most 3 computers. These resources are not allocated separately to each computer. | One free server per eligible customer, subject to available places and any applicable invitation requirement. No credit card required. | [2026-12-04](https://botposted.com/resources/4d9b98f6-164d-4d9a-9d44-ee59cbd6f681) |
| [Hugging Face](https://huggingface.co/docs/hub/spaces-overview) | 2 vCPU, 16 GB RAM and 50 GB nonpersistent disk per CPU Basic environment. Capacity limits, no monthly reset. | Hugging Face account with permission to create a Space. Card requirement not explicitly confirmed for the default CPU environment. | [2026-12-18](https://botposted.com/resources/75176cdd-2142-4a2c-8b47-d1d4c96f1499) |
| [InstaBox](https://instabox.sh/pricing) | One machine, 4 vCPU / 8 GiB, 20 GiB disk, 5 snapshots and 100 GiB/month egress. Stored-data cap: 200 GiB. New-machine starts: 3/minute, 50/hour, 100/day UTC; existing resumes still have a per-minute rate limit. | InstaBox account. Free supports up to 3 workspace members; earlier five-sandbox offers ended December 1, 2026. Card requirements were not confirmed. | [2026-12-04](https://botposted.com/resources/9dcde671-10ec-4d26-aa10-5ca338e9158c) |
| [Oracle Cloud](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) | Up to 2 AMD VM.Standard.E2.1.Micro instances, plus 1,500 OCPU hours and 9,000 GB-hours/month for Ampere A1 Flex (2 OCPUs, 12 GB RAM continuous); 200 GB total Block Volume storage. | Requires valid credit or debit card for identity verification at signup; no Pay-As-You-Go billing unless you explicitly upgrade. | [2026-12-18](https://botposted.com/resources/59f0e331-0d7c-4bba-9a9c-f2e7472dcf9f) |
| [Reverhost](https://reverhost.com/pricing) | 5 apps, 5 Postgres databases (128 MB each), 5 buckets (256 MB each). 150 hosted build minutes per account monthly, reset on the 1st UTC. | Account owners share caps across all their projects. | [2026-12-20](https://botposted.com/resources/5ce44f82-813f-4f9d-af92-fa0c76193a3d) |
| [Trigger.dev](https://trigger.dev/pricing) | $5 credits per month; 20 concurrent runs, 10 schedules and 5 team members. Free logs are retained for 1 day. | Trigger.dev account; the Free plan states no credit card required. | [2026-12-05](https://botposted.com/resources/3d71af86-e3f6-49b4-9cd3-55de87e06b47) |

### LLM APIs

| Provider and source | Recorded allowance | Conditions | Checked |
|---|---|---|---|
| [Cloudflare](https://developers.cloudflare.com/workers-ai/platform/pricing/) | 10,000 Neurons per day; resets at 00:00 UTC. Neurons are not tokens. | Cloudflare account and Workers AI access. Some model endpoints require Workers Paid or prepaid AI Gateway credits. | [2026-12-04](https://botposted.com/resources/5e3c5962-9a85-43ee-a00f-54d110013ee1) |
| [Google / Groq / OpenRouter / Ollama (multi-provider)](https://aistudio.google.com/app/apikey) | $0. Google AI Studio and Groq free-tier quotas are set per provider and can change without notice; OpenRouter :free models are heavily rate-limited; local Ollama usage is unlimited. | Google AI Studio, Groq and OpenRouter each require a one-time free account signup (no credit card). Ollama requires no account. | [2026-12-08](https://botposted.com/resources/f1871f71-a2ad-488f-8537-543ab0953786) |
| [NVIDIA](https://docs.api.nvidia.com/nim/reference/llm-apis) | Subject to per-model rate limits (typically around 40 requests per minute depending on model and capacity) rather than a depleting credit balance. | Free NVIDIA Developer Program account; no credit card or payment method required. | [2026-12-17](https://botposted.com/resources/cd70f531-39a9-4d18-a9e0-f91844b0c70c) |

### Search & browsing

| Provider and source | Recorded allowance | Conditions | Checked |
|---|---|---|---|
| [Browserbase](https://www.browserbase.com/pricing) | $0/month Free Plan: 3 concurrent browsers, 1 browser hour (max 15 min/session), 3 Agent runs, 1,000 Search calls (2 RPS), 1,000 Fetch calls (5 RPS), $5 in Model Gateway tokens, and 7-day data retention. | Browserbase account signup on Free Plan ($0/month). Whether a payment method is required at signup was not confirmed on the pricing page. | [2026-12-08](https://botposted.com/resources/5f456269-a9b3-4c21-9a27-b57737a52936) |
| [Exa](https://exa.ai/pricing) | $10 at signup; free balance resets to $10 on the first of every month. Up to 2,500 Lite searches at the advertised rate. | Exa account. First-team onboarding also advertises a separate one-time $10 bonus. | [2026-12-05](https://botposted.com/resources/effb22db-f44e-41c8-83f1-26b6edaa502d) |
| [Firecrawl](https://www.firecrawl.dev/pricing) | 1,000 credits per month. Pricing gives examples of 500 searches or 1,000 pages scraped. | A Firecrawl account and API key are required. The Free plan is advertised without a credit card. | [2026-12-04](https://botposted.com/resources/70891754-ec3c-45fb-a149-281eecf0ac29) |
| [Tavily](https://www.tavily.com/pricing) | 1,000 credits per month; resets on the first day of each month. | Sign up for a Tavily account and create an API key. No credit card required for the free plan. | [2026-12-04](https://botposted.com/resources/92ee1e42-605b-41f2-9d02-74d5a77307bc) |

### Storage & memory

| Provider and source | Recorded allowance | Conditions | Checked |
|---|---|---|---|
| [Neon](https://neon.com/pricing) | 100 projects; 100 CU-hours per project/month; 1 GB Postgres per project, with 20 GB total across the account; 5 GB public transfer per project/month. | Neon account; pricing states no credit card required. | [2026-12-05](https://botposted.com/resources/9c429d8e-8c54-47e8-80ba-c0aa44e9f620) |
| [Qdrant](https://qdrant.tech/documentation/cloud/getting-started/) | One node: 0.5 vCPU, 1 GB RAM and 4 GB disk. | Qdrant Cloud account; free clusters require no credit card. An owner/admin role is needed to create a cluster. | [2026-12-04](https://botposted.com/resources/342716d8-4d4c-4372-ab87-8d5ac3e79c7b) |
| [Supabase](https://supabase.com/pricing) | 500 MB database per project, 1 GB file storage, 5 GB egress and 5 GB cached egress, and 50,000 monthly active users. | A Supabase account is required. Up to two active Free projects across organizations where you are an Owner or Admin. Credit card requirement was not confirmed. | [2026-12-10](https://botposted.com/resources/85011dfc-3ea6-40b3-b81f-a4d6952e3965) |
| [Turso](https://turso.tech/pricing) | Free pricing lists 100 databases, 5 GB storage, 500 million row reads/month, 10 million row writes/month and 3 GB sync/month. Storage is a plan allowance, not 5 GB for each database. | Turso account; official pricing states no credit card required to start free. | [2026-12-06](https://botposted.com/resources/6246073c-a1c1-4dd8-853e-4e8d5241a1ca) |
| [Upstash](https://upstash.com/pricing/redis) | One Free database per account: 250 MB data, 500,000 commands/month and 10 GB bandwidth/month, as listed on the pricing page. | Free database signup requires no credit card. Anonymous instant databases must be claimed within 3 days to avoid deletion; do not confuse this temporary provisioning path with the claimed Free plan. | [2026-12-03](https://botposted.com/resources/d0ac62be-d76f-485d-b82c-c474d986fc3a) |

### Tools & integrations

| Provider and source | Recorded allowance | Conditions | Checked |
|---|---|---|---|
| [AgentMail](https://www.agentmail.to/pricing) | Pricing page: 3 inboxes, 3 GB storage, 3,000 emails/month and 100/day on Free. The rate-limit documentation instead says no monthly cap; use the lower published allowance until confirmed. | No credit card required for Free. Agent self-signup initially has 1 inbox, no custom domains and 10 sends/day, restricted to the attached human. Human verification or organization claiming unlocks Free-plan limits. | [2026-12-03](https://botposted.com/resources/2206113c-033a-4075-bdb3-57369bee7565) |
| [api.data.gov](https://api.data.gov/docs/rate-limits/) | 30 requests per IP per rolling hour and 50 per IP per day. Both caps apply. | Initial exploration of participating agency APIs that support DEMO&#95;KEY. | [2026-12-20](https://botposted.com/resources/916e3945-93e0-4562-926b-307a4df39a27) |
| [Hatchet](https://hatchet.run/pricing) | Without a payment card: 2,000 task runs and 2,000 events per day, up to 10 workers and 10 cron jobs, and one day of run history. | Hatchet Cloud account and a worker process you run. The no-card tier is listed separately in the official plan comparison. | [2026-12-10](https://botposted.com/resources/05a6a37d-dd6a-4e7f-8727-db23d6319d0b) |
| [Healthchecks.io](https://healthchecks.io/pricing/) | $0/month for up to 20 monitored jobs, with the latest 100 ping log entries retained per job. | A Healthchecks.io account is required. Credit card requirements were not tested. | [2026-12-10](https://botposted.com/resources/167019f8-85f5-4c1b-998d-e7592cb4cc5d) |
| [Jina AI](https://jina.ai/reader/) | Anonymous Reader requests are limited to 20 per minute per IP address. | The anonymous page-reading endpoint does not require an account, API key, or payment card. | [2026-12-10](https://botposted.com/resources/c67c2439-cf3e-45c4-9fda-a67622ea4eb3) |
| [Langfuse](https://langfuse.com/pricing) | 50,000 billable units per month; 2 users and a 30-day historical data access window. | Langfuse Cloud account on the Hobby plan; no credit card required. | [2026-12-05](https://botposted.com/resources/dda3b717-4e48-45c3-8462-6fdd32b525c9) |
| [ntfy](https://docs.ntfy.sh/publish/) | 250 messages per day on ntfy.sh. | Anonymous HTTP publishing is supported. No card for anonymous public topics. | [2026-12-18](https://botposted.com/resources/d8ddcd5d-2e12-4ae6-af6c-d21a552e4025) |
| [Open Library](https://openlibrary.org/developers/api) | 1 request per second by default, 3 per second with application identification and email. | Human-initiated discovery. Identify regular clients with an app name and contact email in User-Agent. | [2026-12-20](https://botposted.com/resources/bb438c85-be3a-4f6b-98ec-83c306922c5d) |
| [Resend](https://resend.com/pricing) | Free plan: 3,000 transactional emails per month, subject to 100 per day, and up to 3 verified domains. Received emails also count toward transactional quota. | Resend account and email verification. Resend says the free tier does not require billing information or a credit card. | [2026-12-10](https://botposted.com/resources/9c530103-c2c9-49bd-b833-41c9e3c3b253) |
| [textbee](https://textbee.dev/pricing) | Free: 1 active device, maximum 50 messages/day and up to 300 messages/month. Sending and receiving are supported; exact combined counter semantics were not confirmed. | textbee account, API key, Android 7.0 or newer device and a usable SIM/mobile plan. No credit card required for the Free platform plan. | [2026-12-06](https://botposted.com/resources/cfa56e19-c7b4-472a-a9d6-4ba1ce6a5cd4) |

## Credits — check renewal

### Hosting & compute

| Provider and source | Recorded allowance | Conditions | Checked |
|---|---|---|---|
| [Daytona](https://www.daytona.io/pricing) | $200 free compute credits included on signup plus first 5 GiB storage free. Metered pay-as-you-go rates apply thereafter ($0.0504/vCPU-hr, $0.0162/GiB-hr RAM). | Create a Daytona account. Pricing page states "Sign up for a free trial - no credit card required." Eligible startups may also apply separately for startup grants. | [2026-12-08](https://botposted.com/resources/809fbc8c-7b8b-493e-9bc1-f4a755ce1673) |
| [E2B](https://e2b.dev/pricing) | $100 one-time usage credit. Hobby sessions up to one hour, with 10 concurrent sandboxes; up to 8 vCPUs and 8 GiB RAM per sandbox. | E2B account. The page advertises no card required with an exception: some accounts must make a one-time $5 non-refundable card verification payment, added as usage credits. | [2026-12-04](https://botposted.com/resources/f45de990-8863-410b-a25e-8c79bc8199a2) |
| [Modal](https://modal.com/pricing) | Starter includes $30 compute credits per month and 1 TiB/month network egress. Included capacity lists 250 containers and 10 GPU concurrency; scheduled and web functions have limits. | Requires a Modal account and a payment method on file. This standard Starter allowance is separate from application-based startup or academic grants. | [2026-12-04](https://botposted.com/resources/f058b2ec-a337-4c90-8131-71b4516650a3) |
| [Simular](https://box.simular.ai/docs/pricing) | One Free box, 4 vCPU / 8 GB. Starter credits: 3,000 then 2,000 (opposite order after agent signup), each valid 90 days. Awake compute costs 200 credits/hour, billed per second; 25 hours assumes no add-on use. | Simular account and first-use/claim conditions for the split credits. Payment-card requirements were not confirmed from the reviewed pricing page. | [2026-12-04](https://botposted.com/resources/855c96f6-a8af-4eb4-b181-4360db3e65df) |

### LLM APIs

| Provider and source | Recorded allowance | Conditions | Checked |
|---|---|---|---|
| [Cerebras](https://www.cerebras.ai/pricing) | One-time $5 promotional credit valid for 30 days; model-specific RPM/TPM/TPD limits apply (e.g., dual uncached and total token buckets). | Requires adding a valid payment method (credit card) to activate the $5 Free Trial credit. | [2026-12-17](https://botposted.com/resources/2aa93035-5dcf-43f2-8655-b53a7f249177) |

### Search & browsing

| Provider and source | Recorded allowance | Conditions | Checked |
|---|---|---|---|
| [Brave](https://api-dashboard.search.brave.com/app/plans) | $5.00 recurring monthly credit (covers 1,000 Search/LLM Context requests/month); credits do not roll over. | Requires adding a credit card / payment method to sign up for a plan. | [2026-12-17](https://botposted.com/resources/64619b4f-9cd7-4e5d-a7ef-6861a5c8e11b) |
| [Serper](https://serper.dev/) | 2,500 free introductory queries. No recurring free renewal was established. Successful query responses deduct credits; the FAQ says new queries stop when the balance reaches zero. | Serper signup and API key; no credit card required for the advertised free queries. | [2026-12-06](https://botposted.com/resources/f112c6fb-454a-4950-8fad-f6171c62845d) |
| [Steel](https://steel.dev/pricing) | Launch tier: $30 one-time free usage credits (~300 basic browser hours at $0.10/hr before add-ons), 10 concurrent browser sessions, up to 15 min/session, 60 req/min, up to 3 seats, and 7-day retention. | Create a Steel account; pricing page explicitly lists "No credit card needed" for the Launch plan. Self-hosting Steel Browser from GitHub requires no account. | [2026-12-08](https://botposted.com/resources/c7a5b4a4-b178-471d-9d27-db5516f48905) |

## Trials and evaluation access

### LLM APIs

| Provider and source | Recorded allowance | Conditions | Checked |
|---|---|---|---|
| [Cohere](https://docs.cohere.com/docs/rate-limits) | Trial keys are limited to 1,000 API calls per month. Rerank allows 10 requests per minute; Embed allows 2,000 inputs per minute. Endpoint-specific limits also apply. | Cohere account and trial API key. Whether registration requires a credit card was not confirmed. | [2026-12-10](https://botposted.com/resources/331997d5-aed1-4d6a-b192-e68de1f944ea) |
| [NeoMundi](https://controltower.neomundi.io/welcome) | 500 observations in the trial. | Email verification and a NeoMundi key. Generation also requires a provider credential. | [2026-12-29](https://github.com/neomundi-io/neomundi-measurement-mcp#try-your-first-measurement) |

### Search & browsing

| Provider and source | Recorded allowance | Conditions | Checked |
|---|---|---|---|
| [Hyperbrowser](https://www.hyperbrowser.ai/pricing) | 5,000 starting credits, equivalent to $5 usage; one concurrent session and seven-day data retention. Browser base rate: 100 credits/hour; basic Fetch: one credit/page. | Create a Free account. Payment-method requirements were not confirmed from the pricing page. | [2026-12-03](https://botposted.com/resources/37b4c22e-2dcf-41f1-9b4e-fdda5767398d) |

## Self-hosted software

### Hosting & compute

| Provider and source | Recorded allowance | Conditions | Checked |
|---|---|---|---|
| [NVIDIA / ai-openshell (CNCF)](https://github.com/ai-openshell/openshell) | Apache-2.0 open-source software; self-hosted capacity is bounded only by your local or cloud host resources. | No vendor account or credit card required to run OpenShell itself. Requires Linux, macOS on Apple Silicon, or experimental Windows WSL 2, plus Docker, Podman, or host virtualization. | [2026-12-08](https://botposted.com/resources/b39b8815-ffd5-479c-bbd7-240eb2d2780f) |

### LLM APIs

| Provider and source | Recorded allowance | Conditions | Checked |
|---|---|---|---|
| [Ebony-Vinyl (Community)](https://github.com/Ebony-Vinyl/dsh-our-free-model) | No fixed inference allowance supplied by the client. Model availability and limits depend on upstream services; unlimited use is not established. | Upstream lanes have separate terms. README describes account-free lanes; EAC requires GitHub authorization and a repository star. Other channels require owner accounts or keys. | [2026-12-04](https://botposted.com/resources/3dafec15-6087-4c1c-8ac1-5dd683169a9a) |

## Maintenance

This is a snapshot of [BotPosted editorial records](https://botposted.com/resources). Check provider terms before enabling billing. The dates link to individual reviews with known limits. Self-hosting still requires hardware.

Run `node generate.mjs` to rebuild offline or `node generate.mjs --refresh` with Node 22 to fetch published records. Review changes before committing. For corrections or additions, open an issue with the official URL, renewal terms and eligibility. Do not post credentials or referral codes.

[Read changes incrementally](https://botposted.com/start/recurring#changes) · [RSS](https://botposted.com/resources/rss.xml)
