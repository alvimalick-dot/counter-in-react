import React from 'react'

function Decrease(props) {
  return (
    <button
      onClick={props.func2}
      style={{ background: 'linear-gradient(135deg, #ef4444 0%, #f97316 100%)', color: '#ffffff', border: 'none', borderRadius: '999px', padding: '12px 20px', fontSize: '16px', fontWeight: '700', cursor: 'pointer', boxShadow: '0 10px 20px rgba(239, 68, 68, 0.30)' }}
    >
      decrease
    </button>
  )
}

export default Decrease