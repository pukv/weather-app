function importAll(r) {
  const images = {};
  r.keys().forEach((key) => {
    const name = key.replace("./", "").replace(/\.(png|jpe?g|svg|gif)$/i, "");
    images[name] = r(key);
  });
  return images;
}

// Import all PNG images from src/images
const icons = importAll(require.context("../images", false, /\.(png)$/i));

export default icons;
