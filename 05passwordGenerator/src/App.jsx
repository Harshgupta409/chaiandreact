import { useState,useCallback,useEffect,useRef } from 'react'


function App() {
  const [length, setLength] = useState(8)
  const [numberallowed, setNumberallowed] = useState(false)
  const [characterallowed, setCharacterallowed] = useState(false)
  const [Password, setPassword] = useState('')
  //useref hook
  const passwordRef = useRef(null)


  const passwordGenerator =useCallback(() => {
    let pass=""
    let str="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
    if(numberallowed){
      str+="0123456789"
    }
    if(characterallowed){
      str+="!@#$%^&*()-+"
    }
    for(let i=0;i< length;i++){
      let idx=Math.floor(Math.random()*str.length)
      pass+=str.charAt(idx)
    }
    setPassword(pass)
  }, [length, numberallowed, characterallowed, setPassword])
  
  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 101); // For mobile devices
    window.navigator.clipboard.writeText(Password)
  }, [Password]); 


  useEffect(() => {
    passwordGenerator()
  }, [length,numberallowed,characterallowed,passwordGenerator])

  return (
    <>
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg 
      px-4 py-1 my-8 text-orange-500 bg-gray-800  '>
        <h1 className='text-white text-center my-3'>Password Generator</h1>
        <div className='flex shadow rounded-lg overflow-hidden mb-4 bg-white'>
          <input type='text' value={Password} readOnly className='outline-none w-full py-1 px-3 text-black' placeHolder='password' ref={passwordRef} />
          <button onClick={copyPasswordToClipboard} className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 border border-blue-700 rounded'>copy</button>
        </div>
        <div className='flex items-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input 
            type="range" 
            min={6}
            max={100}
            value={length}
            className='cursor-pointer'
            onChange={(e) => setLength(e.target.value)}
          />
          <label className='text-white'>Length: {length}</label>

          </div>
          <div className='flex items-center gap-x-1'>
            <input 
              type="checkbox"
              id="number"
              checked={numberallowed}
              onChange={(e) => setNumberallowed(e.target.checked)}
            />
            <label htmlFor="number" className='text-white'>Numbers</label>
          </div>
          <div className='flex items-center gap-x-1'>
          <input 
              type="checkbox"
              id="character"
              checked={characterallowed}
              onChange={(e) => {
                setCharacterallowed((prev)=>!prev)
              }}
          />
          <label htmlFor="character" className='text-white'>Characters</label>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
