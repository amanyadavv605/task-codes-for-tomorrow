import React,{useState} from 'react'
import Cards from './components/Cards'
import Pagination from '@mui/material/Pagination';
import { usePosts } from './context/PostContext.jsx'

const ITEMS_PER_PAGE = 6; 

export default function App() {
    const { posts, loading, removePost } = usePosts();
    const [page, setPage] = useState(1);
  
    if(loading)  return <p className='flex text-center items-center'>Loading....</p>;
    
    const totalPages = Math.ceil(posts.length / ITEMS_PER_PAGE);
  
    const start = (page - 1) * ITEMS_PER_PAGE;
    const currentPosts = posts.slice(start, start + ITEMS_PER_PAGE);
    
  return (
    <>
    <h1 className='Heading flex align-center justify-center text-5xl m-2 font-extrabold'>List of posts</h1>
    
    <div className='grid grid-cols-3 gap-4 m-26'>
    {currentPosts.map(post => (
    <Cards 
    key={post.id}
    id={post.id}
    image={post.image}
    title={post.title}
    body={post.body}
    removePost={removePost}
    />))}
    </div>

    <div className='flex justify-center items-center gap-2'>
    <button disabled={page === 1} onClick={() => setPage(page - 1)} className='px-3 py-1 border rounded-full disabled:opacity-40'>
      previous
    </button>

    {Array.from({ length: totalPages }, (_, i) => i+1).map(num => (
      <button
      key={num}
      onClick={() => setPage(num)}
      className={`px-3 py-1 border rounded ${page === num ? "bg-white text-black" : "bg-black"}`}
      >
        {num}
      </button>
    ))}

    <button disabled={page === totalPages} onClick={() => setPage(page + 1)} className='px-3 py-1 border rounded-full disabled:opacity-40'>
      next
    </button>

    </div>

    </>
  )
}
