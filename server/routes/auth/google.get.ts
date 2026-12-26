export default defineOAuthGoogleEventHandler({
  config: {},
  async onSuccess(event, { user }) {
    const now = new Date()

    const [savedUser] = await useDB()
      .insert(tables.usersTable)
      .values({
        id: user.sub,
        name: user.name,
        avatarUrl: user.picture,
        email: user.email,
        createdAt: now,
        updatedAt: now,
      })
      .onConflictDoUpdate({
        target: tables.usersTable.id,
        set: {
          name: user.name,
          email: user.email,
          avatarUrl: user.picture,
          updatedAt: now,
        },
      })
      .returning()

    await setUserSession(event, {
      user: {
        id: savedUser?.id ?? user.sub,
        name: savedUser?.name ?? user.name,
        avatar_url: savedUser?.avatarUrl ?? user.picture,
        email: savedUser?.email ?? user.email,
        created_at: savedUser?.createdAt.toISOString() ?? now.toISOString(),
        updated_at: savedUser?.updatedAt.toISOString() ?? now.toISOString(),
      },
      logged_at: now.toISOString(),
    })

    return sendRedirect(event, '/')
  },

  onError(event, error) {
    console.error('Google OAuth error:', error)
    return sendRedirect(event, '/')
  },
})
