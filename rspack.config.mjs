import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "@rspack/cli";
import HtmlRspackPlugin from "html-rspack-plugin";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  mode: process.env.NODE_ENV || "development",
  entry: { main: "./src/index.js" },

  // Debe ser ruta ABSOLUTA; por defecto es <cwd>/dist, aquí lo explicitamos.
  // (Rspack sigue el esquema de Webpack para output.path)
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "[name].[contenthash].js",
    clean: true,
    assetModuleFilename: "assets/[hash][ext][query]",
  },

  devtool: "source-map",

  module: {
    rules: [
      // Archivos CSS
      { test: /\.css$/i, use: ["style-loader", "css-loader"] },

      // Archivos SASS/SCSS
      { test: /\.s[ac]ss$/i, use: ["style-loader", "css-loader", "sass-loader"] },

      // Imágenes
      {
        test: /\.(png|jpe?g|gif|svg|webp|ico)$/i,
        type: "asset",
        parser: { dataUrlCondition: { maxSize: 10 * 1024 } },
      },

      // Fuentes
      { test: /\.(woff2?|ttf|otf|eot)$/i, type: "asset/resource" },
    ],
  },

  plugins: [
    new HtmlRspackPlugin({
      template: "./public/index.html",
      inject: "body",
    }),
  ],

  devServer: {
    static: { directory: path.resolve(__dirname, "public") },
    port: 5173,
    open: true,
    hot: true,
  },
});
