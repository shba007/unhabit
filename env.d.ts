interface ImportMetaEnv {
  readonly NODE_ENV: 'development' | 'production'
  readonly HOSTNAME?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
