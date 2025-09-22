import { useQueries, useQuery } from "@tanstack/react-query";
import React from "react";
import { useParams } from "react-router-dom";
import { fetchSingle } from "../../utils/api/api";

const SingleElement = () => {
  const param = useParams();
  const id = param.id;

  const { data, isPending, isError } = useQuery<any>({
    queryKey: ["post",id], //query keys it fetched when id changes
    queryFn: () => fetchSingle(id),
        enabled: !!id,

  });

  if (isError) return <p>some error</p>;
  if (isPending) return <p>loadinggggggggggggg</p>;

  return (
    <div>
        <div className="post-card w-7xl h-1/2" key={data.id}>
          <h4>{data.id}</h4>
          <h3>{data.title}</h3>
          <p>{data.body}</p>
        </div>
    </div>
  );
};

export default SingleElement;
