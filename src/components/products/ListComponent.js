import { useEffect, useState } from "react";
import { getList } from "../../api/productsApi";
import useCustomMove from "../../hooks/useCustomMove";
import FetchingModal from "../common/FetchingModal";

import { API_SERVER_HOST } from "../../api/todoApi";
import PageComponent from "../common/PageComponent";
import useCustomLogin from "../../hooks/useCustomLogin";
import { useQuery, useQueryClient } from "@tanstack/react-query";

const host = API_SERVER_HOST;

const ListComponent = () => {
  const queryClient = useQueryClient();

  const { page, size, refresh, moveToList, moveToRead } = useCustomMove();

  const { exceptionHandle, moveToLoginReturn } = useCustomLogin();

  const handleClickPage = (pageParam) => {
    // if(pageParam.page === parseInt(page)){
    //   queryClient.invalidateQueries("products/list")
    // }
    moveToList(pageParam);
  };

  const { data, isFetching, error, isError } = useQuery({
    queryKey: ["products/list", { page, size, refresh }],
    queryFn: () => getList({ page, size }),
    staleTime: 1000 * 60,
  });

  if (isError) {
    return moveToLoginReturn();
  }

  if (isFetching) {
    return <FetchingModal />;
  }

  const serverData = data;

  return (
    <div className="mt-10 mr-2 ml-2 border-2 border-blue-100">
      <div className="flex flex-wrap p-6 mx-auto">
        {serverData.dtoList.map((product) => (
          <div
            key={product.pno}
            className="p-1 w-1/2 rounded border-2 shadow-md"
            onClick={() => moveToRead(product.pno)}
          >
            <div className="flex flex-col h-full">
              <div className="p-2 w-full text-2xl font-extrabold">
                {product.pno}
              </div>
              <div className="flex flex-col p-2 m-1 w-full text-1xl">
                <div className="overflow-hidden w-full">
                  <img
                    alt="product"
                    className="m-auto w-60 rounded-md"
                    src={`${host}/api/products/view/s_${product.uploadFileNames[0]}`}
                  />
                </div>

                <div className="bottom-0 font-extrabold bg-white">
                  <div className="p-1 text-center">이름: {product.pname}</div>
                  <div className="p-1 text-center">가격: {product.price}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <PageComponent
        serverData={serverData}
        movePage={handleClickPage}
      ></PageComponent>
    </div>
  );
};

export default ListComponent;
