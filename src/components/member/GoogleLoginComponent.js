import { Link } from "react-router-dom";
import { getGoogleLoginLink } from "../../api/googleApi";

const GoogleLoginComponent = () => {
  const link = getGoogleLoginLink();

  return (
    <div className="flex justify-center mt-2 w-full">
      <Link
        to={link}
        className="flex justify-center items-center py-3 w-3/4 text-sm font-bold text-gray-700 bg-white rounded-xl border border-gray-300 shadow-sm transition-colors hover:bg-gray-50"
      >
        <span className="mr-2 text-lg">G</span>
        Google로 로그인
      </Link>
    </div>
  );
};

export default GoogleLoginComponent;
