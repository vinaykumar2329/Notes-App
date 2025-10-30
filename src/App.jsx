import { useState } from 'react'

import './App.css'

function App() {
  const [title, setTitle] = useState();
  const [details, setdetails] = useState()
  const [task, settask] = useState([])

  function submitHandler(e) {
    e.preventDefault()
    setTitle('')
    setdetails('')
     const notes =[...task]
     notes.push({title,details})
     settask(notes)
     
  }
  function deletetask(idx){
    const deletenotes = [...task]
    deletenotes.splice(idx,1)
    settask(deletenotes)
  }
  return (
    <>
    <div className='h-screen flex p-10 gap-5'>
       
     <form action="" className='flex flex-col gap-4  w-1/2 px-5 py-4 bg-black text-amber-50' onSubmit={submitHandler}  >
     <h1 className='text-4xl font-extrabold'>Add notes</h1>


      <input 
      className='border-2  p-2 rounded' 
      type="text" 
      placeholder='Enter Your Notes'
      value={title}
      onChange={(e)=>{
       setTitle(e.target.value)
      }}
      required
       />
      <textarea
      className='border-2 px-2 py-1 rounded' 
      type="text" 
      placeholder='Enter Notes Details....'
      value={details}
      onChange={(e)=>{
        setdetails(e.target.value);
      }}
      required
       />
      <button className='bg-white text-black p-2 rounded'>Add Notes</button>
      </form> 


      <div className='w-1/2  flex flex-col gap-5 bg-black px-4 py-3'>
        <h1 className='text-4xl font-extrabold text-white'>Recent notes</h1>
        <div id='cardcontainer' className='flex flex-wrap gap-5 overflow-auto'>
          {task.map(function(dets,idx){
            return   <div key={idx} className='w-45 h-55 pt-8 px-5 pb-3  rounded-xl bg-[url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSp231b2ArD-RFMOrysxGaOojTEtpEAhpPmYg&s")] bg-center flex flex-col justify-between'>
              <div>
              <h1 className='text-black text-2xl font-bold text-wrap '>{dets.title}</h1>
              <p className='text-gray-400 text-2xl'>{dets.details}</p>
              </div>
              <button className='bg-red-500 text-white rounded font-bold' onClick={()=>{deletetask(idx)}
              }>Delete</button>
            </div>
           
          })}
        
        </div>
      </div>
      </div>
    </>
  )
}

export default App
