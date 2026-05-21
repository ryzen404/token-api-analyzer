'use client'

import { useMemo, useState } from 'react'
import { Activity, Bot, Calculator, Gauge, KeyRound, ShieldCheck, WalletCards } from 'lucide-react'

const presets = [
  { name: 'Xiaomi MiMo V2 Pro / Hunter Alpha', inputUsd: 0, outputUsd: 0, context: '1M token', note: 'Contoh preset. Harga publik bisa berubah; isi manual sesuai provider kamu.' },
  { name: 'Budget model', inputUsd: 0.05, outputUsd: 0.20, context: '128K token', note: 'Simulasi model hemat.' },
  { name: 'Premium agent model', inputUsd: 1.00, outputUsd: 3.00, context: '1M token', note: 'Simulasi workload agent besar.' },
]

function fmt(n, max=2){ return new Intl.NumberFormat('id-ID',{maximumFractionDigits:max}).format(n) }
function usd(n){ return new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:4}).format(n) }
function idr(n){ return new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(n) }

export default function Page(){
  const [presetIndex, setPresetIndex] = useState(0)
  const [requests, setRequests] = useState(1000)
  const [inputTokens, setInputTokens] = useState(1200)
  const [outputTokens, setOutputTokens] = useState(600)
  const [inputPrice, setInputPrice] = useState(presets[0].inputUsd)
  const [outputPrice, setOutputPrice] = useState(presets[0].outputUsd)
  const [rate, setRate] = useState(16000)
  const [apiKeyName, setApiKeyName] = useState('MIMO_PROD_KEY')

  const data = useMemo(()=>{
    const totalInput = requests * inputTokens
    const totalOutput = requests * outputTokens
    const totalTokens = totalInput + totalOutput
    const costUsd = (totalInput/1_000_000*inputPrice) + (totalOutput/1_000_000*outputPrice)
    const costIdr = costUsd * rate
    const avgPerReq = requests ? costUsd / requests : 0
    return { totalInput, totalOutput, totalTokens, costUsd, costIdr, avgPerReq }
  },[requests,inputTokens,outputTokens,inputPrice,outputPrice,rate])

  const selected = presets[presetIndex]
  function applyPreset(i){ setPresetIndex(i); setInputPrice(presets[i].inputUsd); setOutputPrice(presets[i].outputUsd) }

  const rows = [
    ['Input token', fmt(data.totalInput), `${usd(inputPrice)} / 1M`],
    ['Output token', fmt(data.totalOutput), `${usd(outputPrice)} / 1M`],
    ['Total token', fmt(data.totalTokens), 'input + output'],
    ['Estimasi biaya', usd(data.costUsd), idr(data.costIdr)],
  ]

  return <main className="page">
    <section className="wrap">
      <nav className="nav glass">
        <div className="brand"><div className="brand-icon"><Bot size={22}/></div><div><h1>Token API Analyzer</h1><p>Pantau pemakaian API key AI model</p></div></div>
        <div className="badge"><ShieldCheck size={16}/> Client-side only</div>
      </nav>

      <div className="grid-top">
        <div className="hero glass">
          <div><p className="pill">Preset contoh: Xiaomi MiMo</p><h2>Analisis token, biaya, dan traffic API key.</h2><p className="desc">Dashboard ini tidak mengirim API key ke server. Kamu cukup isi jumlah request, token rata-rata, dan harga per 1 juta token dari provider yang kamu pakai.</p></div>
          <div className="metrics"><Metric icon={<Activity/>} title="Total token" value={fmt(data.totalTokens)} /><Metric icon={<WalletCards/>} title="Estimasi USD" value={usd(data.costUsd)} /><Metric icon={<Gauge/>} title="Avg/request" value={usd(data.avgPerReq)} /></div>
        </div>

        <div className="panel glass">
          <h3><Calculator/> Kalkulator</h3>
          <label className="label">Preset model</label>
          <select className="input" value={presetIndex} onChange={e=>applyPreset(Number(e.target.value))}>{presets.map((p,i)=><option key={p.name} value={i}>{p.name}</option>)}</select>
          <p className="hint">Context: {selected.context}. {selected.note}</p>
          <div className="fields"><Field label="Nama API key" value={apiKeyName} onChange={setApiKeyName}/><Num label="Request" value={requests} set={setRequests}/><Num label="Input token / request" value={inputTokens} set={setInputTokens}/><Num label="Output token / request" value={outputTokens} set={setOutputTokens}/><Num label="Harga input USD / 1M" value={inputPrice} set={setInputPrice} step="0.001"/><Num label="Harga output USD / 1M" value={outputPrice} set={setOutputPrice} step="0.001"/><Num label="Kurs USD ke IDR" value={rate} set={setRate}/></div>
        </div>
      </div>

      <div className="grid-bottom">
        <div className="card glass"><h3><KeyRound/> API Key Monitor</h3><div className="keybox"><p>Key</p><strong>{apiKeyName.slice(0,4)}••••••••••••••</strong></div><div className="progress"><div style={{width: `${Math.min(100, data.totalTokens/100000)}%`}} /></div><p className="small">Bar progress simulasi limit token. Cocok untuk dashboard admin, bot Telegram AI, atau agent otomatis.</p></div>
        <div className="card glass"><h3>Ringkasan penggunaan</h3><div className="table-wrap"><table className="table"><thead><tr><th>Metrik</th><th>Nilai</th><th>Catatan</th></tr></thead><tbody>{rows.map(r=><tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody></table></div></div>
      </div>
    </section>
  </main>
}

function Metric({icon,title,value}){return <div className="metric"><div className="icon">{icon}</div><span>{title}</span><strong>{value}</strong></div>}
function Field({label,value,onChange}){return <div><label className="label">{label}</label><input className="input" value={value} onChange={e=>onChange(e.target.value)}/></div>}
function Num({label,value,set,step}){return <div><label className="label">{label}</label><input className="input" type="number" step={step||'1'} value={value} onChange={e=>set(Number(e.target.value))}/></div>}
