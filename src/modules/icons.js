function importAll(r) {
  const images = {};
  r.keys().forEach((key) => {
    const fileName = key.replace("./", "");
    const baseName = fileName.substring(0, fileName.lastIndexOf("."));
    const mod = r(key);
    images[baseName] = mod.default || mod;
  });
  return images;
}

const ctx = require.context("../images", false, /\.(png)$/i);
const icons = importAll(ctx);

export default icons;
