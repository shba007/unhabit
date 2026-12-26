export default defineEventHandler(() => {
  const {
    public: { meta },
  } = useRuntimeConfig()
  const node = process.env.HOSTNAME || 'unknown-node'

  return {
    status: 'OK',
    version: meta.version,
    buildTime: meta.buildTime,
    node,
  }
})
