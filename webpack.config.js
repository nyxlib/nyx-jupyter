/*--------------------------------------------------------------------------------------------------------------------*/

import {VueLoaderPlugin} from 'vue-loader';

import NyxPlugin from 'nyx-webpack-plugin';

/*--------------------------------------------------------------------------------------------------------------------*/

// noinspection JSUnusedGlobalSymbols
export default {
    mode: 'production',
    entry: './src/plugin.js',
    output: {
        clean: true,
    },
    module: {
        rules: [
            {
                test: /\.vue$/,
                loader: 'vue-loader',
            },
            {
                test: /\.svg$/,
                type: 'asset/source',
            },
        ],
    },
    plugins: [
        new VueLoaderPlugin(),
        new NyxPlugin('nyx-jupyter'),
    ],
};

/*--------------------------------------------------------------------------------------------------------------------*/
