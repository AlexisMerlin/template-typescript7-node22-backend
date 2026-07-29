export default {
    '*.{js,mjs,cjs,ts,mts,cts}': ['eslint --fix', 'prettier --write'],
    '*.{json,jsonc,md,yml,yaml}': ['prettier --write'],
};
