// Graphs over the lattice: the random spanning tree the animations grow along, and the real
// activity strands. Both carry a BFS depth per node, which is what the signal waves walk.
import type { Lattice } from './lattice'
// ─── Graphs ───────────────────────────────────────────────────────────────────────────────
/** An edge runs parent → child; `depth` is the BFS depth of the child from the start of its wave. */
export interface GEdge {
  a: number
  b: number
  depth: number
}
export interface Graph {
  edges: GEdge[]
  depth: Int32Array
} // depth[i] = -1 when the node takes no part in waves

/** BFS depth over `adj`, continuing from what `depth` already holds. */
export function bfs(adj: number[][], depth: Int32Array, root: number) {
  depth[root] = 0
  const queue = [root]
  for (let q = 0; q < queue.length; q++) {
    const i = queue[q]!
    for (const j of adj[i]!) {
      if (depth[j]! >= 0) continue
      depth[j] = depth[i]! + 1
      queue.push(j)
    }
  }
}
const pairKey = (a: number, b: number) => (a < b ? `${a}-${b}` : `${b}-${a}`)

/**
 * Random spanning tree over the lattice, grown from the center with tip bias (like hyphae: 75–80 % of
 * the time one of the 4 newest open nodes grows), plus ~12 % extra neighbour edges that close loops.
 */
export function randomGraph(L: Lattice, rand: () => number): Graph {
  const N = L.nodes.length
  const visited = new Set([L.center])
  const order = [L.center]
  const tree: [number, number][] = []
  while (visited.size < N) {
    const open = order.filter((i) => L.nb[i]!.some((j) => !visited.has(j)))
    if (!open.length) break
    const pool = rand() < 0.78 ? open.slice(-4) : open
    const a = pool[Math.floor(rand() * pool.length)]!
    const cands = L.nb[a]!.filter((j) => !visited.has(j))
    const b = cands[Math.floor(rand() * cands.length)]!
    visited.add(b)
    order.push(b)
    tree.push([a, b])
  }
  const have = new Set(tree.map(([a, b]) => pairKey(a, b)))
  const spare: [number, number][] = []
  L.nb.forEach((list, a) =>
    list.forEach(
      (b) => a < b && !have.has(pairKey(a, b)) && spare.push([a, b]),
    ),
  )
  for (let i = spare.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[spare[i], spare[j]] = [spare[j]!, spare[i]!]
  }
  const extra = spare.slice(0, Math.round(0.12 * tree.length))
  const adj: number[][] = Array.from({ length: N }, () => [])
  for (const [a, b] of [...tree, ...extra]) {
    adj[a]!.push(b)
    adj[b]!.push(a)
  }
  const depth = new Int32Array(N).fill(-1)
  bfs(adj, depth, L.center)
  const edges = tree.map(([a, b]) => ({ a, b, depth: depth[b]! }))
  // Extra edges have no parent: they run from the shallower end to the deeper one.
  for (const [a, b] of extra)
    edges.push(
      depth[a]! <= depth[b]!
        ? { a, b, depth: depth[b]! }
        : { a: b, b: a, depth: depth[a]! },
    )
  return { edges, depth }
}

/** The real activity strands. The wave starts at the center when it is linked; every other strand starts at its node nearest the center. */
export function dataGraph(L: Lattice): Graph {
  if (L.cache.data) return L.cache.data
  const N = L.nodes.length
  const cx = L.nodes[L.center]!.x
  const cy = L.nodes[L.center]!.y
  const adj: number[][] = Array.from({ length: N }, () => [])
  for (const [a, b] of L.dataLinks) {
    adj[a]!.push(b)
    adj[b]!.push(a)
  }
  const depth = new Int32Array(N).fill(-1)
  const byDist = L.nodes
    .map((n, i) => ({ i, d: Math.hypot(n.x - cx, n.y - cy) }))
    .filter(({ i }) => L.nodes[i]!.cell !== 'R')
    .sort((p, q) => p.d - q.d)
  for (const { i } of byDist) if (depth[i]! < 0) bfs(adj, depth, i)
  const edges = L.dataLinks.map(([a, b]) =>
    depth[a]! <= depth[b]!
      ? { a, b, depth: depth[b]! }
      : { a: b, b: a, depth: depth[a]! },
  )
  return (L.cache.data = { edges, depth })
}
