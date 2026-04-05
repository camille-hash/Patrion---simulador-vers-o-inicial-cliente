'use client';
import { useState } from 'react';

function brl(v){return new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(v||0)}

export default function Page(){

const [credito,setCredito]=useState(400000);
const [parcela,setParcela]=useState(1600);
const [pos,setPos]=useState(2700);
const [aluguel,setAluguel]=useState(2500);

const patrimonio=credito*1.4;
const fluxo=aluguel-pos;

return(
<div style={{padding:24,background:"#020617",minHeight:"100vh",color:"#fff"}}>

<h1 style={{fontSize:34}}>Simulação Patrion</h1>

<div style={{display:"grid",gap:12,marginTop:20}}>
<input type="number" value={credito} onChange={e=>setCredito(+e.target.value)} placeholder="Valor do imóvel"/>
<input type="number" value={parcela} onChange={e=>setParcela(+e.target.value)} placeholder="Parcela inicial"/>
<input type="number" value={pos} onChange={e=>setPos(+e.target.value)} placeholder="Parcela pós contemplação"/>
<input type="number" value={aluguel} onChange={e=>setAluguel(+e.target.value)} placeholder="Aluguel estimado"/>
</div>

<div style={{marginTop:30,display:"grid",gap:12}}>

<div><b>Parcela inicial:</b> {brl(parcela)}</div>
<div><b>Parcela futura:</b> {brl(pos)}</div>

<div style={{color:"#86efac"}}><b>Renda estimada:</b> {brl(aluguel)}</div>

<div style={{color: fluxo>=0?"#86efac":"#fda4af"}}>
<b>Fluxo mensal:</b> {brl(fluxo)}
</div>

<div style={{marginTop:20,fontSize:20}}>
<b>Patrimônio projetado:</b> {brl(patrimonio)}
</div>

</div>

<button style={{marginTop:30,padding:16,background:"#f5d7a0",color:"#000",border:"none",borderRadius:10}}>
Falar com especialista
</button>

</div>
)
}
