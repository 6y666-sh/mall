import axios from "axios";
import { API_SERVER_HOST } from "./todoApi";

const client_id = process.env.REACT_APP_GOOGLE_CLIENT_ID;
const redirect_uri = process.env.REACT_APP_GOOGLE_REDIRECT_URI;
const auth_code_path = `https://accounts.google.com/o/oauth2/v2/auth`;

export const getGoogleLoginLink = () => {
  const scope = "email profile";
  const googleURL = `${auth_code_path}?client_id=${client_id}&redirect_uri=${redirect_uri}&response_type=code&scope=${scope}`;
  return googleURL;
};

export const getMemberWithGoogleCode = async (code) => {
  const res = await axios.get(
    `${API_SERVER_HOST}/api/member/google?code=${code}`,
  );
  return res.data;
};
