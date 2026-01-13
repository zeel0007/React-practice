import React, { useState } from 'react'
import Card from './Components/Card';

const App = () => {
  const [userName, setUserName] = useState('');
 const [userRole, setUserRole] = useState('');
 const [imageUrl, setImageUrl] = useState('');
 const [userDesc, setUserDesc] = useState('');

 const [allUser, setAllUser] = useState([]);



  const submitHandler=(e)=>{
     e.preventDefault();
    console.log(userName,userDesc,userRole,imageUrl)

    const oldUser = [...allUser];
    oldUser.push({userName,userRole,userDesc,imageUrl});
    console.log(oldUser);

    

    setUserName('');
    setImageUrl('');
    setUserDesc('');
    setUserRole('');
    setAllUser(oldUser);
  }

  const deleteHandler=(idx)=>{
    const copyUser = [...allUser];
    copyUser.splice(idx,1);

    setAllUser(copyUser);
  }
  return (
    <div className='h-screen flex flex-wrap  bg-black text-white gap-10' >

      <form onSubmit={(e)=>{
       
        submitHandler(e)
      }} className='flex flex-wrap p-2'>

        <input className='border-2 px-5 py-2 rounded m-2 w-[45%] ' value={userName} onChange={(e)=>{
         setUserName(e.target.value);
      
        }} type="text" placeholder='enter name' />

        <input className='border-2 px-5 py-2 rounded m-2 w-[45%] 'value={imageUrl} onChange={(e)=>{
         setImageUrl(e.target.value); 
        }}
        type="text" placeholder='profile photo url' />

        <input className='border-2 px-5 py-2 rounded m-2 w-[45%] ' value={userRole} onChange={(e)=>{
         setUserRole(e.target.value); 
        }}type="text" placeholder='enter Role' />

        <input  className='border-2 px-5 py-2 rounded m-2 w-[45%] ' value={userDesc} onChange={(e)=>{
         setUserDesc(e.target.value); 
        }}type="text" placeholder='enter descreption' />

        <button className='px-5 py-2 active:scale-95 bg-emerald-600 rounded m-2 w-[92%] '>Create User</button>


        
      </form>
      <div>
        {allUser.map(function(elem,idx){
          return <div key={idx} className='w-[24vw] h-80 rounded-xl p-5 text-center flex  flex-wrap flex-col items-center bg-white text-black '>
        <img className='h-20 w-20 rounded-full' src={elem.imageUrl} alt="" />
        <h1 className='text-xl font-semibold'>{elem.userName}</h1>
        <h5 className='text-base text-blue-500 font-semibold my-3'>{elem.userRole}</h5>
        <p className='text-sm font-medium leading-tight'>
            {elem.userDesc}
        </p>
        <button onClick={()=>{
          deleteHandler(idx)
        }}
        className='px-4  py-2 mt-2 rounded text-xs cursor-pointer active:scale-95 bg-red-600'>submit</button>
    </div>
        })}

       

      </div>
    </div>
  )
}

export default App