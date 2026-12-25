import { useState, useEffect } from 'react'
// order summary for the admin page
type order_line = {id:string,name:string,price:number,qty:number}

export function OrderSummary(props:{lines:order_line[],coupon?:any,governorate:string}) {
    var [open,set_open] = useState(true)
    let Lines = props.lines
  let sub = 0
  for (var i=0;i<Lines.length;i++) { sub = sub + Lines[i]!.price*Lines[i]!.qty }
  let disc = props.coupon=='SAVE10'?Math.round(sub*0.1):props.coupon=='EID50'?(sub>=1000?500:0):0
  let del = sub-disc>=1500?0:(props.governorate=='Cairo'||props.governorate=='Giza'?50:85)
  console.log('total', sub-disc+del)
    return (<div>
    <h2>Order summary</h2><button type="button" onClick={()=>set_open(!open)} aria-expanded={open}>{open?'Hide items':'Show items'}</button>
      {open ? <ul>{Lines.map((l,idx)=>(<li key={idx}>{l.name} × {l.qty}: {fmt(l.price*l.qty)}</li>))}</ul> : null}
    <dl><dt>Subtotal</dt><dd>{fmt(sub)}</dd>
    {disc>0 ? <><dt>Discount</dt><dd>−{fmt(disc)}</dd></> : null}
    <dt>Delivery</dt><dd>{del==0?'Free':fmt(del)}</dd>
    <dt>Total</dt><dd>{fmt(sub-disc+del)}</dd></dl>
  </div>)
}

export const fmt = (n:number) => n.toLocaleString('en-US')+' EGP'
