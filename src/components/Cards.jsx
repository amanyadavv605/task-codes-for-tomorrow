import React, { useState } from "react";
import { usePosts } from "../context/PostContext.jsx";

export default function Cards({ title, body, image, id }) {
  const { removePost } = usePosts();

  return (
    <>
      <div className="bg-zinc-300 w-[20rem] p-6 rounded-2xl">
      <button className="w-full flex justify-end text-red-600 items-end text-2xl p-1" onClick={() => removePost(id)}>X</button>
        <img
          className="w-full h-48 object-cover rounded-xl mb-2"
          src={image}
          alt=""
        />
        <h1 className="text-black font-bold mb-2">{title}</h1>
        <p className="text-blue-950">{body}</p>
      </div>
    </>
  );
}
