const path = require('path')
const VueLoaderPlugin = require('vue-loader/lib/plugin')

module.exports = {
  entry: {
    app: './src/plugin.js'
  },
  module: {
    rules: [
      {
        test: /\.s[ac]ss$/i,
        use: [
          // Creates `style` nodes from JS strings
          'style-loader',
          // Translates CSS into CommonJS
          'css-loader',
          // Compiles Sass to CSS
          'sass-loader'
        ]
      },
      // use babel-loader for js files (config is in .babelrc)
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: 'babel-loader'
      },
      // use vue-loader for .vue files
      { test: /\.vue$/, use: 'vue-loader' }
    ]
  },
  // Use the application's Vue instead of bundling a copy
  externals: {
    vue: {
      root: 'Vue',
      commonjs: 'vue',
      commonjs2: 'vue',
      amd: 'vue'
    }
  },
  context: __dirname,
  output: {
    path: path.resolve(__dirname, './dist/'),
    filename: '[name].js',
    library: 'SlimUI',
    libraryTarget: 'umd'
  },
  devtool: 'source-map',
  plugins: [
    new VueLoaderPlugin()
  ]
}
