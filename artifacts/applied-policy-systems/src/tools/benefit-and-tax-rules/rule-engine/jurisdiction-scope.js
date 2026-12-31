const byCodeUnit = (a, b) => (a < b ? -1 : Number(a > b));

/** Build a validated jurisdiction graph from the release's pinned parent map. */
export function indexJurisdictionScope(jurisdictions, hierarchy) {
  if (!Array.isArray(jurisdictions)) throw new Error('jurisdictions must be an array');
  const ids = new Set(jurisdictions.map((entry) => typeof entry === 'string' ? entry : entry?.id));
  if (ids.has(undefined) || ids.size !== jurisdictions.length) throw new Error('jurisdictions must have unique ids');

  const parents = new Map([...ids].map((id) => [id, []]));
  const hasHierarchy = hierarchy !== undefined && hierarchy !== null;
  if (hasHierarchy) {
    if (!Array.isArray(hierarchy)) throw new Error('jurisdiction hierarchy must be an array');
    const seen = new Set();
    for (const entry of hierarchy) {
      if (!entry || typeof entry.id !== 'string' || !ids.has(entry.id) || seen.has(entry.id)
        || !Array.isArray(entry.parents) || entry.parents.some((parent) => !ids.has(parent))) {
        throw new Error('jurisdiction hierarchy must contain unique known jurisdictions and parent ids');
      }
      seen.add(entry.id);
      parents.set(entry.id, [...new Set(entry.parents)]);
    }
    if (seen.size !== ids.size) throw new Error('jurisdiction hierarchy must include every catalog jurisdiction');
  }

  const visitState = new Map();
  const visit = (id) => {
    const state = visitState.get(id) ?? 0;
    if (state === 1) throw new Error(`jurisdiction hierarchy contains a cycle at ${id}`);
    if (state === 2) return;
    visitState.set(id, 1);
    for (const parent of parents.get(id) ?? []) visit(parent);
    visitState.set(id, 2);
  };
  for (const id of ids) visit(id);

  const children = new Map([...ids].map((id) => [id, []]));
  for (const [child, parentIds] of parents) {
    for (const parent of parentIds) children.get(parent).push(child);
  }

  const ancestors = new Map();
  for (const id of ids) {
    const result = [];
    const visited = new Set([id]);
    let frontier = [...(parents.get(id) ?? [])];
    while (frontier.length) {
      const level = [...new Set(frontier)].sort(byCodeUnit);
      frontier = [];
      for (const parent of level) {
        if (visited.has(parent)) continue;
        visited.add(parent);
        result.push(parent);
        frontier.push(...(parents.get(parent) ?? []));
      }
    }
    ancestors.set(id, [id, ...result]);
  }

  return {
    hasHierarchy,
    parents,
    children,
    ancestors,
    isAncestor: (ancestor, descendant) => ancestor !== descendant && (ancestors.get(descendant)?.includes(ancestor) ?? false),
  };
}
