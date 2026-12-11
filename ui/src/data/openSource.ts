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
  {
    title: "Read the stops.txt direction column",
    description:
      "Added support for the optional stops.txt direction column, a OneBusAway extension that go-gtfs was dropping, so Maglev can match OneBusAway Java. On TriMet's feed 1,198 of 5,967 stops got a different direction from Java; with this and a follow-up Maglev change, all of them match.",
    org: "OneBusAway",
    project: "go-gtfs",
    prLink: "https://github.com/OneBusAway/go-gtfs/pull/73",
    status: "Merged",
    mergedOn: "Nov 29, 2026",
  },
  {
    title: "Reset freshness counters so TestVehicleFreshnessTransitions survives -count",
    description:
      "Fixed a metrics test that failed when run more than once in the same process, because global counters kept their values from the earlier run. Reset only this test's series, and checked the test still catches a real counting bug.",
    org: "OneBusAway",
    project: "watchdog",
    prLink: "https://github.com/OneBusAway/watchdog/pull/488",
    status: "Merged",
    mergedOn: "Nov 30, 2026",
  },
  {
    title: "Clear stale vehicles when vehicle positions fail",
    description:
      "Fixed buses staying on the map when a feed's vehicle-positions source failed while its trip updates kept working, which kept resetting the staleness timer. Vehicles now age out after five minutes without new positions, with a regression test built from the bug report.",
    org: "OneBusAway",
    project: "maglev",
    prLink: "https://github.com/OneBusAway/maglev/pull/2211",
    status: "Merged",
    mergedOn: "Nov 30, 2026",
  },
  {
    title: "Match stop code queries against the id fallback",
    description:
      "Fixed stop search by code missing stops that have no stop_code, even though the API shows their stop id as the code. Searches now fall back to the id for those stops, matching OneBusAway Java's search index.",
    org: "OneBusAway",
    project: "maglev",
    prLink: "https://github.com/OneBusAway/maglev/pull/2282",
    status: "Merged",
    mergedOn: "Dec 1, 2026",
  },
  {
    title: "Stop GTFSBundleExpiringSoon firing for current bundles",
    description:
      "Fixed the bundle-expiry alert firing for feeds with months of service left, because it counted old one-day and seasonal services that had already ended. The alert now uses the latest expiration and the earliest-expiry gauge skips finished services, backed by new unit and alert-rule tests.",
    org: "OneBusAway",
    project: "watchdog",
    prLink: "https://github.com/OneBusAway/watchdog/pull/577",
    status: "Merged",
    mergedOn: "Dec 6, 2026",
  },
  {
    title: "Store the stops.txt direction column",
    description:
      "Follow-up to my go-gtfs PR: Maglev now stores each stop's direction from stops.txt and computes one from shapes only when the column is empty, as OneBusAway Java does. Pinned go-gtfs to the new commit and added a regression test that fails on main.",
    org: "OneBusAway",
    project: "maglev",
    prLink: "https://github.com/OneBusAway/maglev/pull/2272",
    status: "Merged",
    mergedOn: "Dec 7, 2026",
  },
  {
    title: "Reject half-set realtime auth header pairs",
    description:
      "Fixed the server starting without authentication when only half of a realtime feed's auth header pair was set — it silently dropped the pair and polled the feed unauthenticated. Config validation now rejects a half pair from any source, as it already did for static feeds.",
    org: "OneBusAway",
    project: "maglev",
    prLink: "https://github.com/OneBusAway/maglev/pull/2240",
    status: "Merged",
    mergedOn: "Dec 8, 2026",
  },
  {
    title: "Recover panics inside request ID, logging and metrics",
    description:
      "Fixed handler panics going unrecorded: recovery ran outside the request ID, logging and metrics middleware, so a panic skipped the access log and metrics and lost its request ID. Reordered the middleware so a recovered panic is logged and counted like any 500, with a test that drives the production order.",
    org: "OneBusAway",
    project: "maglev",
    prLink: "https://github.com/OneBusAway/maglev/pull/2186",
    status: "Merged",
    mergedOn: "Dec 8, 2026",
  },
  {
    title: "Remove the block endpoint from CLAUDE.md",
    description:
      "Updated the contributor and coding-agent guide so it no longer lists the out-of-scope block endpoint as live, which was steering work toward it. Checked every endpoint in the table against the Maglev 1.0 scope page.",
    org: "OneBusAway",
    project: "maglev",
    prLink: "https://github.com/OneBusAway/maglev/pull/2204",
    status: "Merged",
    mergedOn: "Dec 8, 2026",
  },
  {
    title: "Drop the unreachable incomplete pair warning",
    description:
      "Removed a startup warning for a half-set realtime auth header pair that could no longer fire, since such configs are now rejected during validation. Confirmed both startup paths validate first, and that a complete pair still reaches the feed's headers.",
    org: "OneBusAway",
    project: "maglev",
    prLink: "https://github.com/OneBusAway/maglev/pull/2363",
    status: "Merged",
    mergedOn: "Dec 9, 2026",
  },
  {
    title: "Leave situation allAffects directionId empty",
    description:
      "Service alerts now return an empty directionId in allAffects, matching the Java OneBusAway server, instead of enum names like \"UNSPECIFIED\", \"TRUE\" or \"FALSE\". Extended the Java-parity test to cover alerts with and without a direction.",
    org: "OneBusAway",
    project: "maglev",
    prLink: "https://github.com/OneBusAway/maglev/pull/2351",
    status: "Merged",
    mergedOn: "Dec 9, 2026",
  },
  {
    title: "[receiver/podman] Close ssh-agent connection after SSH handshake",
    description:
      "The Podman receiver dialed the ssh-agent socket whenever SSH_AUTH_SOCK was set but never closed it, on both success and error paths. Now the connection is closed once the SSH handshake is done, and a new goleak test with an in-memory ssh-agent confirms nothing leaks.",
    org: "open-telemetry",
    project: "opentelemetry-collector-contrib",
    prLink: "https://github.com/open-telemetry/opentelemetry-collector-contrib/pull/53734",
    status: "Merged",
    mergedOn: "Dec 11, 2026",
  },
]

// Orgs / projects you're aiming to contribute to next
export const targets: Target[] = [
  { org: "OneBusAway", project: "maglev", repoLink: "https://github.com/OneBusAway/maglev" },
  { org: "OneBusAway", project: "watchdog", repoLink: "https://github.com/OneBusAway/watchdog" },
  { org: "OneBusAway", project: "go-gtfs", repoLink: "https://github.com/OneBusAway/go-gtfs" },
  { org: "openMF", project:"mifos-gazelle",  repoLink: "https://github.com/openMF/mifos-gazelle" },
  { org: "open-telemetry", project: "opentelemetry-collector-contrib", repoLink: "https://github.com/open-telemetry/opentelemetry-collector-contrib" },
]
