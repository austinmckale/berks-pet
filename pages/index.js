import Link from 'next/link'

export default function Home() {
  return (
    <main style={{maxWidth: 880, margin: '40px auto', padding: 16}}>
      <h1>Berks Pet Walkers</h1>
      <p>Reliable dog walking and pet transport in West Reading & Berks County.</p>
      <ul>
        <li>GPS-tracked walks</li>
        <li>Photo updates</li>
        <li>Easy online booking & payments</li>
      </ul>
      <div style={{display:'flex', gap: 12, marginTop: 20}}>
        <Link href="/booking">Book a Walk</Link>
        <Link href="/dashboard">Client Dashboard</Link>
      </div>
    </main>
  )
}
