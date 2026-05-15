import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { getMemberWithNaverCode } from "../../api/naverApi";
import useCustomLogin from "../../hooks/useCustomLogin";

const NaverRedirectPage = () => {
  const [searchParams] = useSearchParams();
  const { moveToPath, saveAsCookie } = useCustomLogin();
  const authCode = searchParams.get("code");
  const state = searchParams.get("state");

  useEffect(() => {
    if (authCode && state) {
      getMemberWithNaverCode(authCode, state).then((memberInfo) => {
        console.log("naver memberInfo:", memberInfo);
        saveAsCookie(memberInfo);
        if (memberInfo && !memberInfo.social) {
          moveToPath("/");
        } else {
          moveToPath("/member/modify");
        }
      });
    }
  }, [authCode]);

  return (
    <div>
      <div>Naver Login Redirect</div>
      <div>{authCode}</div>
    </div>
  );
};

export default NaverRedirectPage;
