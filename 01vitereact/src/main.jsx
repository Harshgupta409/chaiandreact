import React,{ StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

function MyApp(){
  return (
    <div>
      <h1>Hello World!</h1>
    </div>
  )
}

// const ReactElement={
//     type:'a',
//     props:{
//         href:'https://www.google.com',
//         target:'_blank',
//     },
//     children:'Click me to go to Google'

// }

const AnotherElement=(
  <a href='https://google.com' target='_blank'>
    Visit Google
  </a>
)

const anotherUser="chai aur code"


const reactElement=React.createElement(
  'a',
  {href:'http://google.com',target:'_blank'},
  'Visit Google',
  anotherUser
)

createRoot(document.getElementById('root')).render(

  // <ReactElement />
  reactElement
  

)
