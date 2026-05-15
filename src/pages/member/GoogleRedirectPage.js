import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { getMemberWithGoogleCode } from "../../api/googleApi";
import useCustomLogin from "../../hooks/useCustomLogin";

const GoogleRedirectPage = () => {
  const [searchParams] = useSearchParams();
  const { moveToPath, saveAsCookie } = useCustomLogin();
  const authCode = searchParams.get("code");

  useEffect(() => {
    if (authCode) {
      getMemberWithGoogleCode(authCode).then((memberInfo) => {
        console.log("google memberInfo:", memberInfo);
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
      <div>Google Login Redirect</div>
      <div>{authCode}</div>
    </div>
  );
};

export default GoogleRedirectPage;
