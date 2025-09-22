import React, { useEffect, useState } from "react";
import { fetchPosts } from "../../utils/api/api";
import toast from "react-hot-toast";
import { keepPreviousData, QueryClient, useMutation, useQuery } from "@tanstack/react-query";
import { Link, NavLink } from "react-router-dom";

const FetchRQ = () => {
  const [page, setPage] = useState(0);

  const getPosts = async () => {
    try {
      const res = await fetchPosts(page);

      return res.status === 200 ? res.data : [];
    } catch (error) {
      toast.dismiss();
      toast.error("failed with api");
    }
  };
  // useEffect(() => {
  //   getPosts();
  // }, []);

  const { data, isError, isFetched, error, status, isPending } = useQuery({
    queryKey: ["posts", page], //page here is query key
    queryFn: getPosts,
    staleTime: 10000,
    //garbage collection
    // gcTime:1000,  garbage collection time
    //stale time
    // staleTime:100000     // after how much time we need to call actual API. //kind of expiry time
    //pooling requests
    // refetchInterval: 100, // refetch continuosly like stock market
    // refetchIntervalInBackground: true, // refetch even if in background
    placeholderData: keepPreviousData, //to hide loading state it stores the last data
  });


  const deletePost = async(id:number) => {
     let a = await confirm("hi delete post " + id)
     return a
     
  }

  // for Deleting useMutatuin
  const deleteMutation = useMutation({
    mutationFn: (id:number) =>  deletePost(id),
    onSuccess(data, variables, onMutateResult, context) {
      console.log(data)
      QueryClient.setQueryData([])
    },
    onError(error, variables, onMutateResult, context) {
      console.log(error)
    },
  });

  if (isError) return <p>Something error</p>;
  if (isPending) return <p>loadingggggggggggggggggggggggggggggggggg</p>;
  return (
    <div className="flex align-middle justify-center h-[80vh]">
      <div className="post-grid">
        {data?.map((post: any) => (
          <>
            <div className="post-card" key={post.id}>
              <NavLink to={`/rq/${post.id}`}>
                <h4 className="text-red-700 text-4xl">{post.id}</h4>
                <h3>{post.title}</h3>
                <p>{post.body}</p>
              </NavLink>
              <button
                className="text-2xl border-2 w-full text-amber-900"
                onClick={() => deleteMutation.mutate(post.id)}
              >
                Delete
              </button>
            </div>
          </>
        ))}

        <button
          onClick={() => setPage(page - 6)}
          disabled={page <= 0}
          className="bg-amber-300 hover:bg-amber-500 border text-3xl disabled:bg-red-700"
        >
          Prev
        </button>
        <h2 className="text-3xl text-center">{page / 6}</h2>
        <button
          onClick={() => setPage(page + 6)}
          className="bg-amber-300 hover:bg-amber-500 border text-3xl"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default FetchRQ;
