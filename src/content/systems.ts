// The long-form case studies on /systems/. Each one is drawn by src/site/diagrams.ts (matched by `slug`).
import type { SystemStudy } from "./types";

export const SYSTEMS: SystemStudy[] = [
  {
    slug: "billing", n: "01", t: "Exactly-once billing", tags: ["Billing", "Idempotency", "Scheduled jobs"],
    lede: "A scheduled charge should never run twice, even when a job retries across a boundary like midnight.",
    steps: [
      { k: "The problem", t: "Retries are normal. Double charges aren't.", p: "Billing jobs fail halfway, time out and get retried, sometimes after the clock has rolled into a new day. A naive retry charges the customer again." },
      { k: "The approach", t: "Key every charge to what it's for", p: "Each charge carries a key built from the account and the billing period it pays for, not from when the job happened to run. The ledger accepts a key once." },
      { k: "The edge", t: "Midnight, and other boundaries", p: "Because the key names the period, a retry that lands after midnight still maps to the same charge. A repeat run becomes a safe no-op instead of a second debit." },
      { k: "The result", t: "Safe to run again, any time", p: "Operators can re-run a failed batch without a spreadsheet of who was already charged. The job is correct by construction, not by care." },
    ],
    rules: ["Key by intent, not by time", "Let the database enforce uniqueness", "Make the second run boring"],
  },
  {
    slug: "lock", n: "02", t: "Five workers, one key", tags: ["Redis", "Distributed locks", "Concurrency"],
    lede: "When several workers race for the same resource, only one should do the work.",
    steps: [
      { k: "The problem", t: "Concurrent requests, one resource", p: "Several workers can pick up the same card or the same account at the same moment. Without coordination they all do the work, and some of them fail or conflict." },
      { k: "The approach", t: "A short-lived lock in Redis", p: "The first worker takes a lock on the key with an expiry. The others see it's held, wait briefly and then reuse the winner's result instead of repeating the work." },
      { k: "The edge", t: "Locks that outlive their owner", p: "Every lock expires on its own, so a crashed worker can't block the key forever, and only the owner can release the lock it holds." },
      { k: "The result", t: "One piece of work, many happy callers", p: "Concurrent requests stop failing, the downstream system sees one call instead of five, and everyone gets the same answer." },
    ],
    rules: ["Always set an expiry", "Release only what you own", "Waiters reuse, they don't redo"],
  },
  {
    slug: "revoke", n: "03", t: "Bulk operations, safely", tags: ["Ops tooling", "Validation", "Batching"],
    lede: "Operators often work from messy pasted lists. Good tooling makes the safe path the easy one.",
    steps: [
      { k: "The problem", t: "A spreadsheet, pasted into a box", p: "Bulk actions start as lists copied from spreadsheets and messages: stray spaces, duplicates, typos and IDs that don't belong." },
      { k: "The approach", t: "Clean, validate, then show your work", p: "Every entry is normalised and checked before anything runs. What doesn't belong is flagged with a reason, and the operator sees exactly what will change." },
      { k: "The edge", t: "Big lists and partial failure", p: "Work runs in small batches behind a confirmation step, so a failure stops a batch, not the whole list, and progress is visible as it goes." },
      { k: "The result", t: "Fast for operators, safe for customers", p: "The person running the action can move quickly without being the last line of defence." },
    ],
    rules: ["Validate everything up front", "Confirm before you act", "Fail one batch, not the run"],
  },
  {
    slug: "disputes", n: "04", t: "Deadline-aware queues", tags: ["Queues", "Internal tools", "Prioritisation"],
    lede: "Some work has hard deadlines. The queue should make the most urgent item impossible to miss.",
    steps: [
      { k: "The problem", t: "Everything looks equally urgent", p: "Disputes and chargebacks arrive with deadlines set by the card networks. In a first-come list, the one due in two hours hides behind the one due next week." },
      { k: "The approach", t: "Sort by time left", p: "The queue is ordered by the time remaining before each deadline, so the most urgent item is always on top." },
      { k: "The edge", t: "Everything in one place", p: "Each item carries what's needed to act on it, so nobody has to open five tabs to respond." },
      { k: "The result", t: "Deadlines met by default", p: "The team works top to bottom and the deadlines take care of themselves." },
    ],
    rules: ["Sort by what's at stake", "Bring the context to the work", "Make urgency visible"],
  },
];
