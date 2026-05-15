import { Link } from "react-router-dom";
import { getNaverLoginLink } from "../../api/naverApi";

const NaverLoginComponent = () => {
  const link = getNaverLoginLink();

  return (
    <div className="flex justify-center mt-2 w-full">
      <Link
        to={link}
        className="flex justify-center items-center py-3 w-3/4 text-sm font-bold text-white bg-green-500 rounded-xl shadow-sm transition-colors hover:bg-green-400"
      >
        <span className="mr-3 text-xl font-extrabold text-white">N</span>
        네이버로 로그인
      </Link>
    </div>
  );
};

export default NaverLoginComponent;
