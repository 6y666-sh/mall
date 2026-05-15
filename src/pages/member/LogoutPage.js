import { useEffect } from "react";
import useCustomLogin from "../../hooks/useCustomLogin";

const LogoutComponent = () => {
  const { doLogout, moveToPath } = useCustomLogin();

  useEffect(() => {
    doLogout();
    alert("로그아웃되었습니다.");
    moveToPath("/");
  }, []);

  return <div>로그아웃 처리 중...</div>;
};

export default LogoutComponent;
