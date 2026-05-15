import axios from "axios";
import { API_SERVER_HOST } from "./todoApi";

const client_id = `Lrt3cN6jZhcqgviXAMmT`;
const redirect_uri = `http://localhost:3000/member/naver`;
const auth_code_path = `https://nid.naver.com/oauth2.0/authorize`;

export const getNaverLoginLink = () => {
  const state = "RANDOM_STATE_STRING";
  const naverURL = `${auth_code_path}?client_id=${client_id}&redirect_uri=${redirect_uri}&response_type=code&state=${state}`;
  return naverURL;
};

export const getMemberWithNaverCode = async (code, state) => {
  const res = await axios.get(
    `${API_SERVER_HOST}/api/member/naver?code=${code}&state=${state}`,
  );
  return res.data;
};
