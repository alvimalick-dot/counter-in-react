import React from 'react'

function Increase(props) {
  return (
    <button
      onClick={props.func}
      style={{ background: 'linear-gradient(135deg, #facc15 0%, #f97316 100%)', color: '#3b0764', border: 'none', borderRadius: '999px', padding: '12px 20px', fontSize: '16px', fontWeight: '700', cursor: 'pointer', boxShadow: '0 10px 20px rgba(249, 115, 22, 0.30)' }}
    >
      increase
    </button>
  )
}

export default Increase