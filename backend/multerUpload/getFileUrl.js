import { stripUrl } from "../utility/stripUrl.js";

const getFileUrl = (file) => {
  if (file.url) return stripUrl(file.url);
  return process.env.BACKEND_HOST + process.env.BASE_URL + "/" + file.path;
};
export default getFileUrl;
