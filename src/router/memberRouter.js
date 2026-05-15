import { Suspense, lazy } from "react";

const Loading = <div>Loading....</div>;

const Login = lazy(() => import("../pages/member/LoginPage"));

const LogoutPage = lazy(() => import("../pages/member/LogoutPage"));

const KakaoRedirect = lazy(() => import("../pages/member/KakaoRedirectPage"));

const MemberModify = lazy(() => import("../pages/member/ModifyPage"));

const NaverRedirect = lazy(() => import("../pages/member/NaverRedirectPage"));

const GoogleRedirect = lazy(() => import("../pages/member/GoogleRedirectPage"));

const memberRouter = () => {
  return [
    {
      path: "login",
      element: (
        <Suspense fallback={Loading}>
          <Login />
        </Suspense>
      ),
    },
    {
      path: "logout",
      element: (
        <Suspense fallback={Loading}>
          <LogoutPage />
        </Suspense>
      ),
    },
    {
      path: "kakao",
      element: (
        <Suspense fallback={Loading}>
          <KakaoRedirect />
        </Suspense>
      ),
    },
    {
      path: "modify",
      element: (
        <Suspense fallback={Loading}>
          <MemberModify />
        </Suspense>
      ),
    },
    {
      path: "naver",
      element: (
        <Suspense fallback={Loading}>
          <NaverRedirect />
        </Suspense>
      ),
    },
    {
      path: "google",
      element: (
        <Suspense fallback={Loading}>
          <GoogleRedirect />
        </Suspense>
      ),
    },
  ];
};

export default memberRouter;
