import { useEffect, useState } from 'react';
import { DEFAULT_TOOL_LINKS, TOOL_LINK_IDS, readToolLink, type ToolLinks } from '../../server/toolLinks.ts';

let loaded: Promise<ToolLinks> | null = null;

/** Reads the addresses once per visit from the backend settings. A failed read leaves the built-in defaults. */
function loadToolLinks(): Promise<ToolLinks> {
  loaded ??= fetch(`${import.meta.env.BASE_URL}api/tool-links`, { headers: { accept: 'application/json' } })
    .then((response) => (response.ok ? response.json() : null))
    .then((body: { links?: Partial<Record<string, string>> } | null) => {
      const read = body?.links ?? {};
      return Object.fromEntries(
        TOOL_LINK_IDS.map((id) => [id, readToolLink(read[id], DEFAULT_TOOL_LINKS[id])]),
      ) as ToolLinks;
    })
    .catch(() => DEFAULT_TOOL_LINKS);
  return loaded;
}

export function useToolLinks(): ToolLinks {
  const [links, setLinks] = useState<ToolLinks>(DEFAULT_TOOL_LINKS);
  useEffect(() => {
    let current = true;
    void loadToolLinks().then((next) => {
      if (current) setLinks(next);
    });
    return () => {
      current = false;
    };
  }, []);
  return links;
}
