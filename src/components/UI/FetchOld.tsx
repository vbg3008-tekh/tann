import React, { useEffect, useState } from "react";
import { fetchPosts } from "../../utils/api/api";
import toast from "react-hot-toast";

const FetchOld = () => {
  const [posts, setPosts] = useState([]);

  const getPosts = async () => {
    try {
      const res = await fetchPosts();

      console.log(res.data);
      res.status===200 ? setPosts(res.data) : setPosts([])
    } catch (error) {
      toast.dismiss();
      toast.error("failed with api");
    }
  };
  useEffect(() => {
    getPosts();
  }, []);

  return (
    <div className="flex align-middle justify-center h-[80vh]">
      <div className="post-grid">
      {posts?.map((post:any) => (
        <div className="post-card" key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
    </div>
  );
};

export default FetchOld;
