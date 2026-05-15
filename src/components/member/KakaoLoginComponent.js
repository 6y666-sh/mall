import { Link } from "react-router-dom";
import { getKakaoLoginLink } from "../../api/kakaoApi";

const KakaoLoginComponent = () => {
  const link = getKakaoLoginLink();

  return (
    <div className="flex justify-center mt-2 w-full">
      <Link
        to={link}
        className="flex justify-center items-center py-3 w-3/4 text-sm font-bold text-gray-900 bg-yellow-400 rounded-xl shadow-sm transition-colors hover:bg-yellow-300"
      >
        <span className="mr-3 text-xl">💬</span>
        카카오로 로그인
      </Link>
    </div>
  );
};

export default KakaoLoginComponent;
