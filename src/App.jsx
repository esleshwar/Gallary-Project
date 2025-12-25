import { useEffect, useState } from 'react'
import axios from 'axios'
import Navbar from './components/Navbar'


function App() {

  const [UserData, setUserData] = useState([])
  const [index, setindex] = useState(1)


  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=24`)
    // console.log(response.data);
    setUserData(response.data)
  }

  let printUserData =  <div className='realvtie h-screen w-full text-9xl text-black flex justify-center items-center bg-amber-300' src="" > Error 404 🤖
  
   </div>
  
  
  if(UserData.length > 0){
    printUserData = UserData.map(function(elem){

      return <a href={elem.url} >
        <div  className='h-40 w-44'>
          
        <img className='object-cover h-full w-full rounded-2xl' title={elem.author}
        src={elem.download_url} 
         />
        <h2>{elem.author}</h2>
        </div>
      </a>
    })
  }

  useEffect(function(){
    (async () => {
      await getData()
    })()

  },[index])


  return (

<>
      <Navbar />




    <div className='h-screen w-full bg-black p-4 text-white'>
      {/* <button 
      onClick={getData}

      className='h-10 w-50 mb-6 px-5 py-2 bg-green-600 font-bold text-xl rounded-xl active:scale-95 text-white'
      >GetData</button> */}



      <div className='flex flex-wrap gap-8' >
        {printUserData}
      </div>
      <div className='flex justify-center gap-5 items-center p-15'>
        <button className='bg-amber-300 cursor-pointer px-6 py-3 text-black rounded text-sm font-bold active:scale-95'

        onClick={function(){
          if(index > 1){
            setindex(index-1)
          }
          
        }}
        >
          Prev</button>

        <button 
        onClick={function(){
          setindex(index+1)
          
        }}
        className='bg-amber-300 cursor-pointer px-6 py-3 text-black rounded text-sm font-bold active:scale-95'>Next</button>
      </div>
    </div>
    </>
  )
}

export default App
