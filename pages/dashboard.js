import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function Dashboard() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null))
    return () => data.subscription.unsubscribe()
  }, [])

  if (!user) {
    return (
      <main style={{maxWidth: 880, margin: '40px auto', padding: 16}}>
        <h1>Client Dashboard</h1>
        <p>Please sign in to view your walk history and invoices.</p>
        <button onClick={() => supabase.auth.signInWithOAuth({ provider: 'google' })}>
          Sign in with Google
        </button>
      </main>
    )
  }

  return (
    <main style={{maxWidth: 880, margin: '40px auto', padding: 16}}>
      <h1>Welcome</h1>
      <p>Email: {user.email}</p>
      <button onClick={() => supabase.auth.signOut()}>Sign out</button>
      <section style={{marginTop: 24}}>
        <h2>Walk Reports</h2>
        <p>Coming soon: route maps, photos, and notes.</p>
      </section>
    </main>
  )
}
