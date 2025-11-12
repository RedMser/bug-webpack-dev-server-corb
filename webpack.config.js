import * as path from 'path';

export default {
    devServer: {
        static: {
            directory: path.resolve(import.meta.dirname, 'dist'),
        },
        // Uncomment this to fix loading iframe script.
        // allowedHosts: ['localhost'],
    },
    mode: 'development',
    entry: './src/index.js',
    context: import.meta.dirname,
    output: {
        filename: 'main.js',
        path: path.resolve(import.meta.dirname, 'dist'),
    },
    module: {
        rules: [
            {
                test: /iframe\.js$/,
                type: 'asset/resource',
                generator: {
                    filename: 'custom-assets/[contenthash].js',
                },
            },
        ],
    },
};
