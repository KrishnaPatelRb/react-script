const path = require("path");
// const HtmlWebpackPlugin = require('html-webpack-plugin');
// const MiniCssExtractPlugin = require('mini-css-extract-plugin');

module.exports = {
  entry: "./src/index.tsx",
  devtool: false,
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "chat-widget.js",
    library: "ChatWidget",
    libraryTarget: "umd",
    libraryExport: "default",
    globalObject: "this",
  },
  module: {
    rules: [
      // {
      //   test: /\.jsx?$/,
      //   exclude: /node_modules/,
      //   use: {
      //     loader: "babel-loader",
      //     options: {
      //       presets: ["@babel/preset-react"],
            
      //     },
      //   },
      // },
      {
        test: /\.(ts|tsx)$/,
        exclude: /node_modules/,
         use: {
          loader: "babel-loader",
          options: {
            presets: ["@babel/preset-react", "@babel/preset-typescript"],
            
          },
        },
      },
      {
        test: /\.css$/,
        use: [
          "style-loader",
          {
            loader: "css-loader",
            options: { modules: false },
          },
        ],
      },
      {
        test: /\.(png|jpe?g|gif|svg)$/i,
        type: "asset/resource",
      },
      {
        test: /\.svg$/i,
        type: "asset/resource",
        // issuer: /\.[jt]sx?$/,
        // use: ["@svgr/webpack"],
      },
    ],
  },
  plugins: [
    // new HtmlWebpackPlugin({
    //   template: './test/index.html',
    //   filename: 'test.html'
    // }),
    // new MiniCssExtractPlugin({
    //   filename: 'ChatWidget.css', // <-- output css file name
    // }),
  ],
  devServer: {
    static: "./dist",
    port: 8000,
    open: true,
  },
  resolve: {
    extensions: ['.ts', '.tsx', '.js'],
  }
};
