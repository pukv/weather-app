const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");

module.exports = (env, argv) => {
  const isProd = argv.mode === "production";

  return {
    entry: "./src/index.js",

    output: {
      path: path.resolve(__dirname, "dist"),
      filename: isProd
        ? "assets/js/[name].[contenthash].js"
        : "assets/js/[name].js",
      assetModuleFilename: "assets/media/[name].[hash][ext][query]",
      clean: true, // wipes /dist on each build
    },

    mode: isProd ? "production" : "development",
    devtool: isProd ? "source-map" : "eval-cheap-module-source-map",

    devServer: {
      static: path.resolve(__dirname, "dist"),
      open: true,
      hot: true,
      port: 5173, // change if you prefer
    },

    module: {
      rules: [
        // CSS: in dev injects styles, in prod extracts to a file
        {
          test: /\.css$/i,
          use: [
            isProd ? MiniCssExtractPlugin.loader : "style-loader",
            "css-loader",
          ],
        },

        // Images & other assets (png/jpg/svg/gif/webp/avif…)
        {
          test: /\.(png|jpe?g|gif|svg|webp|avif)$/i,
          type: "asset", // inlines small files, emits larger ones
          parser: {
            dataUrlCondition: { maxSize: 8 * 1024 }, // 8kb threshold
          },
        },

        // Fonts (always emit files)
        {
          test: /\.(woff2?|ttf|eot|otf)$/i,
          type: "asset/resource",
          generator: { filename: "assets/fonts/[name].[hash][ext]" },
        },
      ],
    },

    plugins: [
      new HtmlWebpackPlugin({
        template: "./src/index.html",
        inject: "body",
      }),
      ...(isProd
        ? [
            new MiniCssExtractPlugin({
              filename: "assets/css/[name].[contenthash].css",
            }),
          ]
        : []),
    ],

    performance: { hints: false },
  };
};
