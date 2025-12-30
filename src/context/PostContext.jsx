import { createContext, useContext, useEffect, useState } from "react";

const PostContext = createContext();

export const PostProvider = ({ children }) => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
    const startTime = Date.now();


        fetch("https://jsonplaceholder.typicode.com/posts")
        .then(res => res.json())
        .then(data => {
            const updatedPosts = data.slice(0, 100).map(post => ({
                ...post,
                image: `https://picsum.photos/200?random=${post.id}`
            }))

            const elapsed = Date.now() - startTime;
            const remainingTime = Math.max(5000 - elapsed, 0);

            setTimeout(() => {
                setPosts(updatedPosts);
                setLoading(false);
            }, remainingTime);
        })
    }, []);

    const removePost = (id) => {
        setPosts(posts.filter(post => post.id !== id));
    }

    return(
        <PostContext.Provider value={{ posts, loading, removePost }}>
            {children}
        </PostContext.Provider>
    )
}

export const usePosts = () =>  useContext(PostContext);
