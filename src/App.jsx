import { useState } from 'react'
import React from 'react'
import Increase from './Increase';
import Decrease from './Decrease';
import Reset from './Reset';


function App() {
  const [count, setCount] = useState(0);
 

  function increment(){
    setCount((currentCount) => currentCount + 1);
  }


function reset(){
    setCount(0);
}
  function decrement(){
    setCount((currentCount) => currentCount - 1);
  }

  return (
   <>
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'radial-gradient(circle at top, #fde68a 0%, #f97316 28%, #7c3aed 66%, #ef4444 100%)', fontFamily: 'system-ui, sans-serif', padding: '24px' }}>
     <div style={{ width: '100%', maxWidth: '420px', background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.92) 0%, rgba(255, 247, 237, 0.96) 100%)', borderRadius: '22px', padding: '32px 28px', boxShadow: '0 24px 60px rgba(76, 29, 149, 0.24)', textAlign: 'center', border: '1px solid rgba(255, 255, 255, 0.45)', backdropFilter: 'blur(10px)' }}>
      <h1 style={{ margin: '0 0 24px', fontSize: '72px', lineHeight: '1', color: '#5b21b6', textShadow: '0 2px 0 rgba(251, 191, 36, 0.55), 0 10px 20px rgba(239, 68, 68, 0.18)' }}>{count}</h1>

     <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
      <Increase func={increment} />
      <Reset func1={reset} />
      <Decrease func2={decrement} />
     </div>
    </div>
   </div>
   </>
  )
}

export default App