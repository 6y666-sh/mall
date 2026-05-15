import { useEffect, useRef, useState } from "react";
import { deleteOne, getOne, putOne } from "../../api/productsApi";
import { API_SERVER_HOST } from "../../api/todoApi";
import useCustomMove from "../../hooks/useCustomMove";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import FetchingModal from "../common/FetchingModal";
import ResultModal from "../common/ResultModal";

const initState = {
  pno: 0,
  pname: "",
  pdesc: "",
  price: 0,
  delFlag: false,
  uploadFileNames: [],
};

const host = API_SERVER_HOST;

const ModifyComponent = ({ pno }) => {
  const queryClient = useQueryClient();

  const delMutation = useMutation({ mutationFn: (pno) => deleteOne(pno) });
  const modMutation = useMutation({
    mutationFn: (product) => putOne(pno, product),
  });

  //이동용 함수
  const { moveToRead, moveToList } = useCustomMove();

  const [product, setProduct] = useState(initState);

  const [fetching, setFetching] = useState(false);

  const [result, setResult] = useState();

  const uploadRef = useRef();

  const query = useQuery({
    queryKey: ["products", pno],
    queryFn: () => getOne(pno),
    staleTime: Infinity,
  });

  useEffect(() => {
    if (query.isSuccess) {
      setProduct(query.data);
    }
  }, [pno, query.data, query.isSuccess]);

  const handleChangeProduct = (e) => {
    product[e.target.name] = e.target.value;

    setProduct({ ...product });
  };

  const deleteOldImages = (imageName) => {
    const resultFileNames = product.uploadFileNames.filter(
      (fileName) => fileName !== imageName,
    );

    product.uploadFileNames = resultFileNames;

    setProduct({ ...product });
  };

  const handleClickModify = () => {
    const files = uploadRef.current.files;

    const formData = new FormData();

    for (let i = 0; i < files.length; i++) {
      formData.append("files", files[i]);
    }

    //other data
    formData.append("pname", product.pname);
    formData.append("pdesc", product.pdesc);
    formData.append("price", product.price);
    formData.append("delFlag", product.delFlag);

    for (let i = 0; i < product.uploadFileNames.length; i++) {
      formData.append("uploadFileNames", product.uploadFileNames[i]);
    }
    modMutation.mutate(formData);
  };

  const handleClickDelete = () => {
    delMutation.mutate(pno);
  };

  const closeModal = () => {
    if (delMutation.isSuccess) {
      queryClient.invalidateQueries(["products", pno]);
      queryClient.invalidateQueries(["products/list"]);
      moveToList();
    }

    if (modMutation.isSuccess) {
      queryClient.invalidateQueries(["products", pno]);
      queryClient.invalidateQueries(["products/list"]);
      moveToRead(pno);
    }
  };

  return (
    <div className="p-4 m-2 mt-10 border-2 border-sky-200">
      {query.isFetching || delMutation.isPending || modMutation.isPending ? (
        <FetchingModal />
      ) : (
        <></>
      )}

      {delMutation.isSuccess || modMutation.isSuccess ? (
        <ResultModal
          title={"처리 결과"}
          content={"정상적으로 처리되었습니다."}
          callbackFn={closeModal}
        ></ResultModal>
      ) : (
        <></>
      )}

      <div className="flex justify-center">
        <div className="flex relative flex-wrap items-stretch mb-4 w-full">
          <div className="p-6 w-1/5 font-bold text-right">Product Name</div>
          <input
            className="p-6 w-4/5 rounded-r border border-solid shadow-md border-neutral-300"
            name="pname"
            type={"text"}
            value={product.pname}
            onChange={handleChangeProduct}
          ></input>
        </div>
      </div>
      <div className="flex justify-center">
        <div className="flex relative flex-wrap items-stretch mb-4 w-full">
          <div className="p-6 w-1/5 font-bold text-right">Desc</div>
          <textarea
            className="p-6 w-4/5 rounded-r border border-solid shadow-md resize-y border-neutral-300"
            name="pdesc"
            rows="4"
            onChange={handleChangeProduct}
            value={product.pdesc}
          >
            {product.pdesc}
          </textarea>
        </div>
      </div>
      <div className="flex justify-center">
        <div className="flex relative flex-wrap items-stretch mb-4 w-full">
          <div className="p-6 w-1/5 font-bold text-right">Price</div>
          <input
            className="p-6 w-4/5 rounded-r border border-solid shadow-md border-neutral-300"
            name="price"
            type={"number"}
            value={product.price}
            onChange={handleChangeProduct}
          ></input>
        </div>
      </div>

      <div className="flex justify-center">
        <div className="flex relative flex-wrap items-stretch mb-4 w-full">
          <div className="p-6 w-1/5 font-bold text-right">DELETE</div>
          <select
            name="delFlag"
            value={product.delFlag}
            onChange={handleChangeProduct}
            className="p-6 w-4/5 rounded-r border border-solid shadow-md border-neutral-300"
          >
            <option value={false}>사용</option>
            <option value={true}>삭제</option>
          </select>
        </div>
      </div>

      <div className="flex justify-center">
        <div className="flex relative flex-wrap items-stretch mb-4 w-full">
          <div className="p-6 w-1/5 font-bold text-right">Files</div>
          <input
            ref={uploadRef}
            className="p-6 w-4/5 rounded-r border border-solid shadow-md border-neutral-300"
            type={"file"}
            multiple={true}
          ></input>
        </div>
      </div>
      <div className="flex justify-center">
        <div className="flex relative flex-wrap items-stretch mb-4 w-full">
          <div className="p-6 w-1/5 font-bold text-right">Images</div>
          <div className="flex flex-wrap justify-center items-start w-4/5">
            {product.uploadFileNames.map((imgFile, i) => (
              <div className="flex flex-col justify-center w-1/3" key={i}>
                <button
                  className="text-3xl text-white bg-blue-500"
                  onClick={() => deleteOldImages(imgFile)}
                >
                  DELETE
                </button>
                <img alt="img" src={`${host}/api/products/view/s_${imgFile}`} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-end p-4">
        <button
          type="button"
          className="p-4 m-2 w-32 text-xl text-white bg-red-500 rounded"
          onClick={handleClickDelete}
        >
          Delete
        </button>

        <button
          type="button"
          className="inline-block p-4 m-2 w-32 text-xl text-white bg-orange-500 rounded"
          onClick={handleClickModify}
        >
          Modify
        </button>

        <button
          type="button"
          className="p-4 m-2 w-32 text-xl text-white bg-blue-500 rounded"
          onClick={moveToList}
        >
          List
        </button>
      </div>
    </div>
  );
};

export default ModifyComponent;
