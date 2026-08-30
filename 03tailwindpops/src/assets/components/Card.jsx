import React from 'react'

function Card(props) {
  console.log(props)
  return (
    <div>
        <div className="flex flex-col items-center p-7 rounded-2xl">
        <div>
          <img className="size-48 shadow-xl rounded-md" alt="" src="https://imgs.search.brave.com/uSCaReae7XTQebCdzWAOioGVLJOaZHMi9xbHSHn7l_U/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/bWFnbmlmaWMuY29t/L3ByZW1pdW0tcGhv/dG8vanVwaXRlci1w/bGFuZXQtZ2FsYXh5/Xzg0MTU0My0xMzcy/OS5qcGc_c2VtdD1h/aXNfaHlicmlkJnc9/NzQwJnE9ODA" />
        </div>
        <div className="flex">
          <span className="text-2xl font-medium">className Warfare</span>
          <span>The Anti-Patterns</span>
          <span className="flex">
            <span>No. 4</span>
            <span>·</span>
            <span>2025</span>
          </span>
        </div>
      </div>
    </div>
  )
}

export default Card