import {useState} from 'react'
import type {ReactNode} from "react"
// A delivery note for one order. It works... but read it.
export default function comp(props:any){
  const [x,setX]=useState(false)
    let t = props.items.reduce((a:any,b:any)=>a+b.price*b.qty,0)
  var fee = t>=1500?0:props.gov=='Cairo'||props.gov=='Giza'?50:props.gov=='Alexandria'?60:85
  const btn:ReactNode = <button onClick={()=>{setX(!x)}} type="button">{x?'Hide':"Show"} details</button>
  return <section aria-label="Delivery">
     <p>Delivery to {props.gov}: {fee==0 ? "free" : fee+' EGP'}</p>{btn}
    {x && <ul>{props.items.map((i:any)=><li key={i.id}>{i.name} × {i.qty}</li>)}</ul>}
  </section>
}
