/** The small copy of a picture, made by scripts/small-images.sh: "/a/b.webp" -> "/a/small/b.webp". */
export const smallImage = (src: string) => src.replace(/[^/]+$/, "small/$&");
