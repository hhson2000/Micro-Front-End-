declare module 'http://localhost:3002/src/main.tsx' {
  import { ParcelConfig } from 'single-spa';
  const config: ParcelConfig;
  export default config;
  export const bootstrap: ParcelConfig['bootstrap'];
  export const mount: ParcelConfig['mount'];
  export const unmount: ParcelConfig['unmount'];
}
