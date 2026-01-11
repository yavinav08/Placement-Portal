export const stripUrl = (url) => {

    let newUrl = ``;
    const n = url.length;
    for(let i = 0; i<n-4; i++) {
        if (url[i] === '?') {
            return newUrl;
        }
        else {
            newUrl+=url[i];
        }
    }

    return newUrl;
}