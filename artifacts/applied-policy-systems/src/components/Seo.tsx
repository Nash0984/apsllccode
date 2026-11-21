import { useLayoutEffect } from 'react';
import { applyPageMetadata } from '../../../../lib/website-metadata/page-metadata.ts';
import { APS_METADATA } from '../content/page-metadata';

export function Seo({ path }: { path: keyof typeof APS_METADATA.pages | null }) {
  useLayoutEffect(() => {
    applyPageMetadata(document.head, APS_METADATA, path);
  }, [path]);
  return null;
}
