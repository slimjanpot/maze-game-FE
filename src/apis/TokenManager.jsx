
import { jwtDecode } from "jwt-decode";
/*
const userData = {
    accessToken: undefined,
    claims: undefined
}

const TokenManager = {
    getAccessToken: () => userData.accessToken,
    getClaims: () => {
        if (!userData.claims) {
            return undefined;
        }
        return userData.claims;
    },
    setAccessToken: (token) => {
        userData.accessToken = token;
        const claims = jwtDecode(token);
        userData.claims = claims;
        console.error(claims);
        return claims;
    },
    clear: () => {
        userData.accessToken = undefined;
        userData.claims = undefined;
    }
}*/

const TokenManager = {
    getAccessToken: () => sessionStorage.getItem("accessToken"),
    getClaims: () => {
        if (!sessionStorage.getItem("claims")) {
            return undefined;
        }
        return JSON.parse(sessionStorage.getItem("claims"));
    },
    setAccessToken: (token) => {
        console.log(token);
        sessionStorage.setItem("accessToken", token);
        const claims = jwtDecode(token);
        console.log(claims);
        sessionStorage.setItem("claims", JSON.stringify(claims));
        return claims;
    },
    clear: () => {
        sessionStorage.removeItem("accessToken");
        sessionStorage.removeItem("claims");
    }
}
export default TokenManager;