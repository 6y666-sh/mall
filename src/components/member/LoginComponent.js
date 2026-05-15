import { useState } from "react";
import useCustomLogin from "../../hooks/useCustomLogin";
import KakaoLoginComponent from "./KakaoLoginComponent";
import NaverLoginComponent from "./NaverLoginComponent";
import GoogleLoginComponent from "./GoogleLoginComponent";

const initState = {
  email: "",
  pw: "",
};

const LoginComponent = () => {
  const [loginParam, setLoginParam] = useState({ ...initState });

  const { doLogin, moveToPath } = useCustomLogin();

  const handleChange = (e) => {
    loginParam[e.target.name] = e.target.value;

    setLoginParam({ ...loginParam });
  };

  const handleClickLogin = (e) => {
    doLogin(loginParam) // loginSlice의 비동기 호출
      .then((data) => {
        console.log(data);

        if (data.error) {
          alert("이메일과 패스워드를 다시 확인하세요");
        } else {
          alert("로그인 성공");
          moveToPath("/");
        }
      });
  };

  return (
    <div className="p-4 m-2 mt-10 border-2 border-sky-200">
      <div className="flex justify-center">
        <div className="p-4 m-4 text-4xl font-extrabold text-blue-500">
          Login Component
        </div>
      </div>
      <div className="flex justify-center">
        <div className="flex relative flex-wrap items-stretch mb-4 w-full">
          <div className="p-3 w-full font-bold text-left">Email</div>
          <input
            className="p-3 w-full rounded-r border border-solid shadow-md border-neutral-500"
            name="email"
            type={"text"}
            value={loginParam.email}
            onChange={handleChange}
          ></input>
        </div>
      </div>
      <div className="flex justify-center">
        <div className="flex relative flex-wrap items-stretch mb-4 w-full">
          <div className="p-3 w-full font-bold text-left">Password</div>
          <input
            className="p-3 w-full rounded-r border border-solid shadow-md border-neutral-500"
            name="pw"
            type={"password"}
            value={loginParam.pw}
            onChange={handleChange}
          ></input>
        </div>
      </div>
      <div className="flex justify-center">
        <div className="flex relative justify-center mb-4 w-full">
          <div className="flex justify-center p-6 w-2/5 font-bold">
            <button
              className="p-4 w-36 text-xl text-white bg-blue-500 rounded"
              onClick={handleClickLogin}
            >
              LOGIN
            </button>
          </div>
        </div>
      </div>
      <div className="mt-6 mb-2 text-sm text-center text-gray-600">
        계정과 비밀번호 입력없이 로그인 해보세요.
      </div>
      <KakaoLoginComponent />
      <NaverLoginComponent />
      <GoogleLoginComponent />
    </div>
  );
};

export default LoginComponent;
