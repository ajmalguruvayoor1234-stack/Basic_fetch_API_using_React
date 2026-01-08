import React, { use, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'



const Details = () => {

  const {id} = useParams()
  const [posts,setpost] = useState([])


  const fetchpost = async () =>{
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
    const data = await res.json()
    setpost(data)
  }
  useEffect(()=>{
    fetchpost()
  },[])

  return (
    <div>
   <h1>{posts.title}</h1>
   <hr />
   <Link to="/posts" >back</Link>
   <p>{posts.body}</p>
    </div>
  )
}

export default Details
