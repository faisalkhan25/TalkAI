import type { Flashcard } from "@/features/card/types";

export const DEMO_TODAY_ISO = "2026-12-14";

/**
 * Helper to generate an ISO date string (YYYY-MM-DD) offset from the
 * deterministic demo reference date so SSR and hydration always match.
 */
function offsetFromDemoDate(daysOffset: number): string {
  const [year, month, day] = DEMO_TODAY_ISO.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day + daysOffset));
  return date.toISOString().slice(0, 10);
}

/**
 * Demo flashcards distributed across the Root Deck (`deckId: null`),
 * top-level decks, and nested sub-decks.
 * Remove this file once the backend cards API is connected.
 */
export const DEMO_FLASHCARDS: Flashcard[] = [
  // Root deck cards (visible directly in the Root Deck alongside top-level decks)
  {
    id: "card-root-1",
    deckId: null,
    question: "Why does active recall outperform passive re-reading for long-term retention?",
    answer:
      "Retrieving an answer from memory strengthens the neural retrieval pathway and exposes gaps immediately, whereas re-reading only increases familiarity without testing recall.",
    dueDate: offsetFromDemoDate(0),
    isSolved: false,
    recallState: "due",
    lastReviewedAt: offsetFromDemoDate(-2),
  },
  {
    id: "card-root-2",
    deckId: null,
    question: "What is the spacing effect in memory consolidation?",
    answer:
      "Reviewing material across expanding time intervals forces slightly harder retrieval each session, which slows the forgetting curve far more effectively than cramming.",
    dueDate: offsetFromDemoDate(0),
    isSolved: false,
    recallState: "due",
    lastReviewedAt: offsetFromDemoDate(-3),
  },
  {
    id: "card-root-3",
    deckId: null,
    question: "When should a single flashcard be split into two smaller cards?",
    answer:
      "Split a card whenever it tests more than one atomic fact or has a multi-part answer you partially miss, so each recall check targets one crisp concept.",
    dueDate: offsetFromDemoDate(4),
    isSolved: true,
    recallState: "mastered",
    lastReviewedAt: offsetFromDemoDate(-1),
  },

  // System Design (top-level deck)
  {
    id: "card-sd-1",
    deckId: "deck-system-design",
    question: "What problem does consistent hashing solve when scaling a distributed cache?",
    answer:
      "Adding or removing a cache node only remaps roughly 1/N of the keys instead of invalidating almost the entire keyspace as modulo hashing does.",
    dueDate: offsetFromDemoDate(-1),
    isSolved: false,
    recallState: "due",
    lastReviewedAt: offsetFromDemoDate(-5),
  },
  {
    id: "card-sd-2",
    deckId: "deck-system-design",
    question: "How does an idempotency key prevent duplicate payment charges on retries?",
    answer:
      "The client sends a unique key per logical request. The server stores the first result under that key and returns the cached response for any duplicate retry.",
    dueDate: offsetFromDemoDate(0),
    isSolved: false,
    recallState: "due",
    lastReviewedAt: offsetFromDemoDate(-4),
  },
  {
    id: "card-sd-3",
    deckId: "deck-system-design",
    question: "What is the difference between vertical and horizontal scaling?",
    answer:
      "Vertical scaling adds CPU or RAM to one machine up to a hardware ceiling; horizontal scaling adds more machines behind a load balancer for fault tolerance and elasticity.",
    dueDate: offsetFromDemoDate(6),
    isSolved: true,
    recallState: "mastered",
    lastReviewedAt: offsetFromDemoDate(0),
  },

  // System Design -> Caching & CDNs (sub-deck)
  {
    id: "card-cache-1",
    deckId: "deck-sd-caching",
    question: "What is a cache stampede (thundering herd) and how do you mitigate it?",
    answer:
      "When a hot key expires, many concurrent requests miss and hit the database at once. Mitigate with request coalescing (singleflight), probabilistic early refresh, or jittered TTLs.",
    dueDate: offsetFromDemoDate(0),
    isSolved: false,
    recallState: "due",
    lastReviewedAt: offsetFromDemoDate(-3),
  },
  {
    id: "card-cache-2",
    deckId: "deck-sd-caching",
    question: "Contrast cache-aside with write-through caching.",
    answer:
      "Cache-aside loads data lazily on a miss and lets the app manage invalidation; write-through updates both cache and database synchronously on every write.",
    dueDate: offsetFromDemoDate(-2),
    isSolved: false,
    recallState: "due",
    lastReviewedAt: offsetFromDemoDate(-6),
  },
  {
    id: "card-cache-3",
    deckId: "deck-sd-caching",
    question: "Why does LFU sometimes outperform LRU for CDN workloads?",
    answer:
      "A one-time sequential scan can evict hot items under LRU, whereas LFU retains frequently requested objects even during brief traffic spikes.",
    dueDate: offsetFromDemoDate(5),
    isSolved: true,
    recallState: "reviewing",
    lastReviewedAt: offsetFromDemoDate(-1),
  },

  // System Design -> Storage & Replication (sub-deck)
  {
    id: "card-db-1",
    deckId: "deck-sd-databases",
    question: "Why are LSM trees faster for write-heavy workloads than B-trees?",
    answer:
      "LSM trees append writes sequentially to a memtable and WAL, then flush sorted SSTables in batches, avoiding random in-place disk page rewrites.",
    dueDate: offsetFromDemoDate(0),
    isSolved: false,
    recallState: "due",
    lastReviewedAt: offsetFromDemoDate(-4),
  },
  {
    id: "card-db-2",
    deckId: "deck-sd-databases",
    question: "How does read-your-writes consistency work with asynchronous replicas?",
    answer:
      "Route the user's own reads to the leader for a short window after their write, or track their latest write timestamp and wait until a replica catches up.",
    dueDate: offsetFromDemoDate(3),
    isSolved: true,
    recallState: "mastered",
    lastReviewedAt: offsetFromDemoDate(0),
  },

  // Operating Systems
  {
    id: "card-os-1",
    deckId: "deck-operating-systems",
    question: "What happens during a context switch between two processes?",
    answer:
      "The kernel saves the current process registers, program counter, and stack pointer to its PCB, switches address spaces (CR3/page table), and restores the next process state.",
    dueDate: offsetFromDemoDate(0),
    isSolved: false,
    recallState: "due",
    lastReviewedAt: offsetFromDemoDate(-2),
  },
  {
    id: "card-os-2",
    deckId: "deck-operating-systems",
    question: "Why do modern CPUs use a Translation Lookaside Buffer (TLB)?",
    answer:
      "The TLB caches recent virtual-to-physical page translations in fast hardware so most memory accesses avoid multi-level page table walks.",
    dueDate: offsetFromDemoDate(7),
    isSolved: true,
    recallState: "mastered",
    lastReviewedAt: offsetFromDemoDate(0),
  },

  // Operating Systems -> Concurrency & Locks (sub-deck)
  {
    id: "card-os-lock-1",
    deckId: "deck-os-concurrency",
    question: "Name the four Coffman conditions required for a deadlock.",
    answer:
      "Mutual exclusion, hold and wait, no preemption, and circular wait. Breaking any one of the four prevents deadlock.",
    dueDate: offsetFromDemoDate(-1),
    isSolved: false,
    recallState: "due",
    lastReviewedAt: offsetFromDemoDate(-5),
  },
  {
    id: "card-os-lock-2",
    deckId: "deck-os-concurrency",
    question: "When is a spinlock preferred over a blocking mutex?",
    answer:
      "When the critical section is very short on a multi-core machine and the cost of spinning is lower than putting a thread to sleep and context switching.",
    dueDate: offsetFromDemoDate(2),
    isSolved: true,
    recallState: "reviewing",
    lastReviewedAt: offsetFromDemoDate(-1),
  },

  // DSA Patterns
  {
    id: "card-dsa-1",
    deckId: "deck-dsa-patterns",
    question: "When can you apply a sliding window instead of nested loops?",
    answer:
      "When the problem asks for a contiguous subarray or substring and expanding or shrinking the window changes the condition monotonically.",
    dueDate: offsetFromDemoDate(5),
    isSolved: true,
    recallState: "mastered",
    lastReviewedAt: offsetFromDemoDate(0),
  },
  {
    id: "card-dsa-2",
    deckId: "deck-dsa-patterns",
    question: "Why does binary search on the answer space work?",
    answer:
      "If feasibility is monotonic (all values below X fail and all values at or above X succeed), binary search finds the boundary in O(log R * check).",
    dueDate: offsetFromDemoDate(4),
    isSolved: true,
    recallState: "reviewing",
    lastReviewedAt: offsetFromDemoDate(-1),
  },

  // DSA Patterns -> Graph Traversal (sub-deck)
  {
    id: "card-graph-1",
    deckId: "deck-dsa-graphs",
    question: "Why does Dijkstra fail when a graph contains negative edge weights?",
    answer:
      "Dijkstra assumes once a node is popped with the minimum tentative distance, no later path can relax it further. A negative edge can invalidate that greedy choice.",
    dueDate: offsetFromDemoDate(0),
    isSolved: false,
    recallState: "due",
    lastReviewedAt: offsetFromDemoDate(-3),
  },
  {
    id: "card-graph-2",
    deckId: "deck-dsa-graphs",
    question: "How does Kahn's algorithm detect a cycle in a directed graph?",
    answer:
      "It repeatedly removes nodes with in-degree 0. If fewer than V nodes are processed when the queue empties, the remaining nodes form at least one cycle.",
    dueDate: offsetFromDemoDate(6),
    isSolved: true,
    recallState: "mastered",
    lastReviewedAt: offsetFromDemoDate(0),
  },

  // TypeScript Internals
  {
    id: "card-ts-1",
    deckId: "deck-typescript-internals",
    question: "Why does `unknown` provide stronger safety than `any`?",
    answer:
      "`unknown` accepts any value on assignment, but forces explicit type narrowing or validation before you can access properties or call methods on it.",
    dueDate: offsetFromDemoDate(8),
    isSolved: true,
    recallState: "mastered",
    lastReviewedAt: offsetFromDemoDate(0),
  },
  {
    id: "card-ts-2",
    deckId: "deck-typescript-internals",
    question: "How do distributive conditional types behave on union inputs?",
    answer:
      "When the checked type is a naked type parameter `T extends U ? X : Y`, TypeScript applies the conditional to each member of the union separately and unions the results.",
    dueDate: offsetFromDemoDate(3),
    isSolved: true,
    recallState: "reviewing",
    lastReviewedAt: offsetFromDemoDate(-1),
  },
];
