export default function parseUrl(input) {
    const urlObj = new URL(input, "https://example.com/"); // base required for relative URL
  
    // remove leading "/" or "./"
    const id = urlObj.pathname.replace(/^\/|^\.\//, "");
  
    const params = {};
    urlObj.searchParams.forEach((value, key) => {
      params[key] = value;
    });
  
    return { id, params };
}