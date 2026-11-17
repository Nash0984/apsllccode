interface ImportMeta {
  readonly env: { readonly BASE_URL: string; readonly DEV: boolean; readonly PROD: boolean };
}
declare module '*.jpg' { const src: string; export default src; }
declare module '*.svg' { const src: string; export default src; }
declare module '*.png' { const src: string; export default src; }
declare module '*.css';
declare module '*?raw' { const source: string; export default source; }
