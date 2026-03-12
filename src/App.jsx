// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App







import React, {useState} from "react";
import { GoChevronDown } from "react-icons/go";
import { GoChevronUp } from "react-icons/go";

    export const Accordion = () => {

    let [data,setData] = useState ([{title:"Accordion1",content:"Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."},
        {title:"Accordion2",content:"Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."},
    {title:"Accordion3",content:"Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."},
    {title:"Accordion4",content:"Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."},
    {title:"Accordion5",content:"Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."}])
    
    let [ind,setInd] = useState(null)

    const show = (index) => {
        setInd(ind === index ? null : index)
    }

    return(

        <div className="body">
            {data.map((value,index)=>(

            <>

               <div className="accordion"   key={index} onClick={()=>show(index)}>{value.title} 

                <div className="icon">{ind == index ? <GoChevronUp onClick ={()=>show(ind)} /> : <GoChevronDown onClick ={()=>show(ind)}/>} </div>
                </div>
                
               
              <div className="content"> {ind==index &&  <p key={index}>{value.content}</p> } </div>
              
               {/* <button className="bottom" onClick={()=>show(index)}>^</button> */}

               </>
              
            ))}
        </div>

)
    }

    export default Accordion