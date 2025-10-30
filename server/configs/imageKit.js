import { URLEndpoints } from "@imagekit/nodejs/resources/accounts/url-endpoints.js";
import ImageKit from "imagekit";

var imageKit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});

export default imageKit;
