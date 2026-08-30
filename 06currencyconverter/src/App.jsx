import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import useCurrencyInfo from './hooks/useCurrencyinfo'
import {InputBox} from './components/index.js'

function App() {
  const [amount,setAmount]=useState(0)
  const [from,setFrom]=useState('usd')
  const [to,setTo]=useState('inr')
  const [convertedAmount,setConvertedAmount]=useState(0)

  const currencyInfo = useCurrencyInfo(from)
  const options = Object.keys(currencyInfo)

  const swap=()=>{
    setFrom(to)
    setTo(from)
    setConvertedAmount(amount)
    setAmount(ConvertedAmount)
  }
  
  const convert = ()=>{
    setConvertedAmount(amount*currencyInfo[to])
  }

  return (
    <div className='w-full h-screen flex flex-wrap 
    justify-center items-center bg-cover bg-no-repeat'
    style={{backgroundImage:`url(https://imgs.search.brave.com/3TbJJ6WJ9dp9ChDfJX-xIYoCmAGLzdE33mLXqDOn8Ws/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTQ0/Mjc3ODI2Ny9waG90/by90JUMzJUJDcmtp/c2gtbW9uZXktYW5k/LWZpbmFuY2lhbC10/dXJraXNoLWJhbmtu/b3Rlcy5qcGc_cz02/MTJ4NjEyJnc9MCZr/PTIwJmM9TlUzeE9N/RlRFeVQ3dzBIU05k/LTBKWHJRVWlFYktN/OVVyOGwyeXlGR2Vy/VT0)`}}
    >

      <div className="w-full">
        <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30">
        <form onSubmit={(e)=>{
          e.preventDefault()
          convert()
        }}>
          <div className="w-full mb-1">
            <input 
            label="from"
            amount={amount}
            currencyOptions={options}
            oncurrencyChange={(currency)=>setFrom
              (currency)}
              onAmountChange={(amount)=>setAmount(amount)}
              selectedCurrency={from}
            />
          </div>
          <div className="relative w-full h-0.5">
            <button className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
            onClick={swap}>swap</button>
          </div>
          <div className="w-full mb-1">
            <InputBox
            label="to"
            currencyOptions={options}
            amount={convertedAmount}
            onCurrencyChange={(currency)=> setTo(currency)}
            selectedCurrency={to}
            amountDisabled
            />
          </div>
          <button typeof="submit"
          className='w-full bg-blue-600 text-white px-4 py-3 rounded-lg'
          >convert{from.toUpperCase()} to {to.toUpperCase()}</button>
        </form>
        </div>
      </div>

    </div>
  )
}

export default App
