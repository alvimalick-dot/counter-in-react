import React from 'react'

function Reset(props) {
  return (
    <button
      onClick={props.func1}
      style={{ background: 'linear-gradient(135deg, #8b5cf6 0%, #c084fc 100%)', color: '#ffffff', border: 'none', borderRadius: '999px', padding: '12px 20px', fontSize: '16px', fontWeight: '700', cursor: 'pointer', boxShadow: '0 10px 20px rgba(139, 92, 246, 0.28)' }}
    >
      reset
    </button>
  )
}

export default Reset