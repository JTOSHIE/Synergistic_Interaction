import { ImageResponse } from 'next/og';

export const alt = 'Synergistic Interaction | Practical AI training and consulting for Australian businesses';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    <div style={{ width:'100%',height:'100%',display:'flex',flexDirection:'column',
      justifyContent:'space-between', padding:72, background:'#f8f8f3', color:'#081e27' }}>
      <div style={{display:'flex', fontSize:29,letterSpacing:2}}>SYNERGISTIC INTERACTION</div>
      <div style={{display:'flex',flexDirection:'column', fontWeight:700,fontSize:83, letterSpacing:-4}}>
        <span>Bring one task.</span>
        <span style={{color:'#075e59'}}>Find a better way to do it.</span>
      </div>
      <div style={{fontSize:32, display:'flex'}}>Practical AI training and consulting   /   Melbourne, Australia</div>
      <div style={{display:'flex', position:'absolute',top:-148,right:-114,width:520,height:520}}>
        {Array.from({length:22}, (_,i) => <div key={i} style={{position:'absolute', width:500-i*17,
          height:500-i*17, top:4*i,left:10*i,border:'2px solid #80bfaa',borderRadius:'50%'}}/>)}
      </div>
    </div>, size);
}
