import type { Deck } from "@/features/decks/types";

/**
 * Hierarchical demo decks for the dashboard preview.
 * `parentId: null` means the deck lives directly inside the Root Deck.
 * Remove this file once the backend decks API is connected.
 */
export const DEMO_DECKS_HIERARCHY: Deck[] = [
  {
    id: "deck-system-design",
    name: "System Design",
    description: "Distributed architectures, caching strategies, and database scaling.",
    parentId: null,
    icon: "layers",
    accent: "blue",
    createdAt: "2026-11-18T09:00:00Z",
  },
  {
    id: "deck-operating-systems",
    name: "Operating Systems",
    description: "Processes, scheduling, virtual memory, and synchronization primitives.",
    parentId: null,
    icon: "bolt",
    accent: "orange",
    createdAt: "2026-11-22T11:30:00Z",
  },
  {
    id: "deck-dsa-patterns",
    name: "DSA Patterns",
    description: "Sliding window, binary search invariants, graphs, and dynamic programming.",
    parentId: null,
    icon: "sparkle",
    accent: "green",
    createdAt: "2026-11-26T14:15:00Z",
  },
  {
    id: "deck-typescript-internals",
    name: "TypeScript Internals",
    description: "Structural typing, conditional types, inference, and narrowing rules.",
    parentId: null,
    icon: "book",
    accent: "violet",
    createdAt: "2026-12-01T08:45:00Z",
  },
  // Sub-decks inside System Design
  {
    id: "deck-sd-caching",
    name: "Caching & CDNs",
    description: "Write-through, write-back, eviction policies, and cache stampede defense.",
    parentId: "deck-system-design",
    icon: "folder",
    accent: "cyan",
    createdAt: "2026-11-20T10:00:00Z",
  },
  {
    id: "deck-sd-databases",
    name: "Storage & Replication",
    description: "LSM trees, B-trees, sharding keys, and leader-follower lag.",
    parentId: "deck-system-design",
    icon: "folder",
    accent: "blue",
    createdAt: "2026-11-24T16:00:00Z",
  },
  // Sub-deck inside Operating Systems
  {
    id: "deck-os-concurrency",
    name: "Concurrency & Locks",
    description: "Mutexes, semaphores, deadlock conditions, and lock-free atomics.",
    parentId: "deck-operating-systems",
    icon: "folder",
    accent: "red",
    createdAt: "2026-11-29T12:00:00Z",
  },
  // Sub-deck inside DSA Patterns
  {
    id: "deck-dsa-graphs",
    name: "Graph Traversal",
    description: "Shortest paths, topological sort, union-find, and cycle detection.",
    parentId: "deck-dsa-patterns",
    icon: "folder",
    accent: "green",
    createdAt: "2026-12-03T18:20:00Z",
  },
];
