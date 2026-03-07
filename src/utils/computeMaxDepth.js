export function computeMaxDepth(tables, relationships) {
  if (tables.length === 0 || relationships.length === 0) return 0;

  const adj = {};
  for (const t of tables) {
    adj[t.id] = [];
  }
  for (const r of relationships) {
    if (adj[r.startTableId]) {
      adj[r.startTableId].push(r.endTableId);
    }
  }

  let maxDepth = 0;
  const memo = {};

  function dfs(nodeId, visited) {
    if (memo[nodeId] !== undefined) return memo[nodeId];
    if (visited.has(nodeId)) return 0;
    visited.add(nodeId);

    let longest = 0;
    for (const neighbor of adj[nodeId] || []) {
      longest = Math.max(longest, 1 + dfs(neighbor, visited));
    }
    visited.delete(nodeId);
    memo[nodeId] = longest;
    return longest;
  }

  for (const t of tables) {
    maxDepth = Math.max(maxDepth, dfs(t.id, new Set()));
  }

  return maxDepth;
}
