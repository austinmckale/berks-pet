export default function Booking() {
  return (
    <main style={{maxWidth: 880, margin: '40px auto', padding: 16}}>
      <h1>Book a Walk</h1>
      <p>Replace the iframe below with your Acuity or Setmore embed.</p>
      <div style={{height: 700, border: '1px solid #ddd'}}>
        {/* Example Setmore embed (replace with your widget):
            <iframe src="https://my.setmore.com/..." width="100%" height="100%" frameBorder="0" />
        */}
        <div style={{display:'grid', placeItems:'center', height:'100%'}}>Embed scheduler here</div>
      </div>
    </main>
  )
}
