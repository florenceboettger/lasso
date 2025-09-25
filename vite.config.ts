import { defineConfig, UserConfigExport } from 'vite';
import { resolve } from 'path';
import pugPlugin from 'vite-plugin-pug';
import glsl from 'vite-plugin-glsl';

const root = resolve(__dirname, '.');
const source = resolve(__dirname, 'src');
const outDir = resolve(__dirname, 'dist');
const websiteDir = resolve(__dirname, 'website');

const pug_options = { localImports: true }
const pug_locals = {
    name: "Lasso Demo",
    base: '/'
}

export default defineConfig( ({ mode }) => {
    const config: UserConfigExport = {
        root
    };

    switch (mode) {
        case 'development':
        default:
            config.build = {
                outDir,
                lib: {
                    entry: resolve(source, 'lasso.ts'),
                    name: 'lasso',
                    formats: ['cjs', 'umd', 'es']
                },
                sourcemap: 'hidden',
                commonjsOptions: { transformMixedEsModules: true },
            };
            break;
    }

    config.plugins = [
        glsl(),
        pugPlugin(pug_options, pug_locals)
    ];

    return config;
});
