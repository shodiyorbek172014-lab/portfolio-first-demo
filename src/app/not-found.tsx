import Link from 'next/link'

export default function NotFound() {
  return (
    <div style={{minHeight:'70vh',display:'flex',alignItems:'center',justifyContent:'center',padding:'2rem',background:'transparent'}}>
      <div style={{textAlign:'center',maxWidth:680,margin:'0 1rem'}}>
        <h1 style={{fontSize:48,margin:'0 0 8px'}}>404 — Sahifa topilmadi</h1>
        <p style={{color:'#6b7280',fontSize:18,marginBottom:20}}>
          Kechirasiz, siz izlayotgan sahifa mavjud emas yoki boshqa joyga ko‘chirib yuborilgan.
        </p>
        <Link href="/" className="bg-blue-600 text-white px-4 py-2 rounded-lg" style={{textDecoration:'none',display:'inline-block'}}>
          Bosh sahifaga qaytish
        </Link>
      </div>
    </div>
  )
}