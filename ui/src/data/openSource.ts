// ── Open source data ────────────────────────────────────────────────────────
// Add a new object to `contributions` whenever a PR of yours gets merged.
// `org` must be the GitHub org/user handle — its avatar is loaded from
// https://github.com/<org>.png automatically.

export type Contribution = {
  title: string
  description: string
  org: string
  project: string
  prLink: string
  status: "Merged" | "Open"
  mergedOn?: string
}

export type Target = {
  org: string
  project?: string // leave out if you haven't picked a project yet
  repoLink: string
}

export const contributions: Contribution[] = [
  {
    title: "Fix startup with command-line flags",
    description:
      "Fixed a 7-month-old regression where starting the server with command-line flags always failed config validation. Added a subprocess regression test that runs the real binary.",
    org: "OneBusAway",
    project: "maglev",
    prLink: "https://github.com/OneBusAway/maglev/pull/1532",
    status: "Merged",
    mergedOn: "Oct 6, 2026",
  },
  {
    title: "Fix real-time tracking of vehicles that have no ID",
    description:
      "Found and fixed a bug where buses identified only by a label overwrote each other in the GTFS-Realtime feed, making buses vanish or appear twice. Introduced a source-aware vehicle key and deterministic regression tests.",
    org: "OneBusAway",
    project: "maglev",
    prLink: "https://github.com/OneBusAway/maglev/pull/1538",
    status: "Merged",
    mergedOn: "Oct 7, 2026",
  },
  {
    title: "Add protected API keys to command-line startup",
    description:
      "Enabled flag-only production deployments by adding a -protected-api-keys flag and environment-variable support, with clear precedence rules. Unified key parsing across both startup paths, with full test coverage.",
    org: "OneBusAway",
    project: "maglev",
    prLink: "https://github.com/OneBusAway/maglev/pull/1539",
    status: "Merged",
    mergedOn: "Oct 8, 2026",
  },
  {
    title: "Keep the live vehicle as a trip's vehicle",
    description:
      "Fixed a bug where a bus that dropped out of the real-time feed kept appearing on its trip for up to 15 minutes after another bus took over. Reworked the fix after maintainer review to address the root cause, verified across three timestamp scenarios.",
    org: "OneBusAway",
    project: "maglev",
    prLink: "https://github.com/OneBusAway/maglev/pull/1587",
    status: "Merged",
    mergedOn: "Oct 14, 2026",
  },
  {
    title: "Keep stop-specific alerts off unrelated trips",
    description:
      "Fixed a bug in the transit API where stop-specific service alerts appeared on every trip in the agency. Scoped GTFS-Realtime alerts correctly so riders only see alerts for the stops they affect.",
    org: "OneBusAway",
    project: "maglev",
    prLink: "https://github.com/OneBusAway/maglev/pull/1624",
    status: "Merged",
    mergedOn: "Oct 21, 2026",
  },
  {
    title: "Return routes when centered on a stop",
    description:
      "Fixed the routes-for-location API returning an empty list when searching at a stop's exact coordinates — floating-point rounding pushed acos just above 1, so SQLite returned NULL and the error was swallowed. Clamped the input to [-1, 1], added a regression test that queries every stop in the feed, and verified results against the production Java server.",
    org: "OneBusAway",
    project: "maglev",
    prLink: "https://github.com/OneBusAway/maglev/pull/1652",
    status: "Merged",
    mergedOn: "Oct 22, 2026",
  },
  {
    title: "Show agency-wide alerts in stop situations",
    description:
      "Fixed the arrivals-and-departures API leaving out agency-wide alerts at a stop when no arrivals fell in the time window, matching the Java server's behavior. Found two causes that had to be fixed together, and added a regression test that fails on main and passes with the fix.",
    org: "OneBusAway",
    project: "maglev",
    prLink: "https://github.com/OneBusAway/maglev/pull/1744",
    status: "Merged",
    mergedOn: "Oct 30, 2026",
  },
  {
    title: "Release retained vehicles' trips across feeds",
    description:
      "Follow-up to #1587: a bus that dropped out of its feed now gives up its trip when a live bus in any feed serves it, not only one in the same feed. Before, the trip resolved to whichever feed's ID sorted later, so riders could see two buses on one trip. Added a regression test that fails on main and passes with the fix.",
    org: "OneBusAway",
    project: "maglev",
    prLink: "https://github.com/OneBusAway/maglev/pull/1611",
    status: "Merged",
    mergedOn: "Nov 2, 2026",
  },
  {
    title: "Guard feedRetainedVehicles against a nil map",
    description:
      "Follow-up to #1611 from maintainer review: added a nil-map guard so a Manager built without the retained-vehicles map no longer panics on real-time feed updates. This let five test setups drop the workaround they needed to avoid the crash.",
    org: "OneBusAway",
    project: "maglev",
    prLink: "https://github.com/OneBusAway/maglev/pull/1939",
    status: "Merged",
    mergedOn: "Nov 5, 2026",
  },
  {
    title: "Normalize millisecond vehicle timestamps",
    description:
      "Fixed vehicle positions from feeds that send timestamps in milliseconds being read as dates around the year 58838, which marked every such bus as stale and hid its live position and status. Converted them to seconds at ingest, matching the Java server, with a regression test that fails on main and passes with the fix.",
    org: "OneBusAway",
    project: "maglev",
    prLink: "https://github.com/OneBusAway/maglev/pull/2082",
    status: "Merged",
    mergedOn: "Nov 13, 2026",
  },
  {
    title: "Return [] for empty reference arrays",
    description:
      "Fixed the search/route and trips-for-route APIs returning null instead of an empty list for agency and trip references, which broke the OpenAPI schema clients rely on. Started both lists as empty slices, removed a now-redundant workaround, and verified the raw JSON against a running server.",
    org: "OneBusAway",
    project: "maglev",
    prLink: "https://github.com/OneBusAway/maglev/pull/2108",
    status: "Merged",
    mergedOn: "Nov 17, 2026",
  },
  {
    title: "Always send Access-Control-Allow-Origin",
    description:
      "Fixed a CORS caching bug where a CDN or proxy could store an API response fetched without an Origin header and serve it to browsers, which then failed the CORS check. The API now always sends Access-Control-Allow-Origin: *, with the preflight-only headers on OPTIONS, verified through the full middleware chain on a running server.",
    org: "OneBusAway",
    project: "maglev",
    prLink: "https://github.com/OneBusAway/maglev/pull/2090",
    status: "Merged",
    mergedOn: "Nov 25, 2026",
  },
  {
    title: "Add route alerts to stop arrivals' situations",
    description:
      "Fixed the arrivals-and-departures-for-stop API losing alerts for routes that serve a stop but had no arrival in the time window, matching the Java server. Reused the location handler's helper, merged two duplicated error-handling paths, and added a regression test that fails on main and passes with the fix.",
    org: "OneBusAway",
    project: "maglev",
    prLink: "https://github.com/OneBusAway/maglev/pull/1927",
    status: "Merged",
    mergedOn: "Nov 25, 2026",
  },
  {
    title: "Skip GTFS-Flex stop times that serve no stop",
    description:
      "Fixed a panic that stopped the server at startup when a transit feed included GTFS-Flex stop times, after a library upgrade began keeping rows with no stop. The import now skips those rows with a single warning and drops trips left with fewer than two stops, backed by new feed tests that panic on main.",
    org: "OneBusAway",
    project: "maglev",
    prLink: "https://github.com/OneBusAway/maglev/pull/2216",
    status: "Merged",
    mergedOn: "Nov 25, 2026",
  },
  {
    title: "Cover error reporting and scope configuration",
    description:
      "Added tests for Watchdog's error-reporting package, which every collection step reports through, raising its coverage from 5.9% to 92.2%. Checked that the tests catch real regressions by breaking the reporter three ways locally — each one made a test fail.",
    org: "OneBusAway",
    project: "watchdog",
    prLink: "https://github.com/OneBusAway/watchdog/pull/432",
    status: "Merged",
    mergedOn: "Nov 26, 2026",
  },
  {
    title: "Report OBA metrics API failures to Sentry once",
    description:
      "Fixed every metrics API failure being reported to Sentry twice per tick, so a server without the metrics endpoint sent at least two events every 30 seconds. Also sanitized one error path that could leak the API key, and verified one event per tick against a live OneBusAway server.",
    org: "OneBusAway",
    project: "watchdog",
    prLink: "https://github.com/OneBusAway/watchdog/pull/431",
    status: "Merged",
    mergedOn: "Nov 26, 2026",
  },
  {
    title: "Sanitize API key out of metrics network and decode errors",
    description:
      "Fixed the OneBusAway API key leaking into Sentry events and logs when a metrics request failed, because Go's network error repeats the full request URL. Found and fixed a second leak in the server-mode probe while checking the other call sites, with tests that show the leak on main.",
    org: "OneBusAway",
    project: "watchdog",
    prLink: "https://github.com/OneBusAway/watchdog/pull/460",
    status: "Merged",
    mergedOn: "Nov 28, 2026",
  },
  {
    title: "Make metric collection in tests independent of test order",
    description:
      "Fixed tests that hung or checked the wrong server when run in a shuffled order — 13 hangs and one wrong-label failure across 40 seeds on main. Switched four test sites to a helper that drains metrics safely, so the tests pass in any order.",
    org: "OneBusAway",
    project: "watchdog",
    prLink: "https://github.com/OneBusAway/watchdog/pull/465",
    status: "Merged",
    mergedOn: "Nov 28, 2026",
  },
]

// Orgs / projects you're aiming to contribute to next
export const targets: Target[] = [
  { org: "OneBusAway", project: "maglev", repoLink: "https://github.com/OneBusAway/maglev" },
  { org: "OneBusAway", project: "watchdog", repoLink: "https://github.com/OneBusAway/watchdog" },
  { org: "openMF", project:"mifos-gazelle",  repoLink: "https://github.com/openMF/mifos-gazelle" },
]
