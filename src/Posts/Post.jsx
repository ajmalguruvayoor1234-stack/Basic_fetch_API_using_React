import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Post = () => {
   
    const [posts,setpost] = useState([])
      
    const fetchpost = async ()=>{
        const res = await fetch('https://jsonplaceholder.typicode.com/posts')
        const data= await res.json()
        setpost(data)
    }

    useEffect(()=>{
        fetchpost()
    },[])

    if(!posts){
        return <h1>Loading...</h1>
    }
  return (
    <div>
     <h1>Posts</h1>
     <hr />
     <Link to="/" >Home</Link>
     <hr />
     <ol>
     {posts.map((post)=>
       <li> <Link to={`${post.id}/`}>{post.title}</Link></li>
     )}
     </ol>
    </div>
  )
}

export default Post
