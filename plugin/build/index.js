"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_plugins_1 = require("@expo/config-plugins");
exports.default = (config, props = {}) => {
    const currentSchemes = config.ios?.infoPlist?.LSApplicationQueriesSchemes;
    return (0, config_plugins_1.withAndroidManifest)({
        ...config,
        android: {
            ...config.android,
            ...(props.enableBase64ShareAndroid
                ? {
                    permissions: [
                        ...new Set([
                            ...(config.android?.permissions ?? []),
                            'android.permission.WRITE_EXTERNAL_STORAGE',
                        ]),
                    ],
                }
                : {}),
        },
        ios: {
            ...config.ios,
            infoPlist: {
                ...config.ios?.infoPlist,
                LSApplicationQueriesSchemes: [
                    ...new Set([
                        ...(Array.isArray(currentSchemes) ? currentSchemes : []),
                        ...(props.ios ?? []),
                    ]),
                ],
            },
        },
    }, (modConfig) => {
        if (!props.android?.length)
            return modConfig;
        const queries = (modConfig.modResults.manifest.queries ??= []);
        const packages = new Set(queries.flatMap((query) => (query.package ?? []).map((item) => item.$['android:name'])));
        if (!queries.length)
            queries.push({});
        for (const packageName of props.android) {
            if (!packages.has(packageName)) {
                (queries[0].package ??= []).push({
                    $: { 'android:name': packageName },
                });
                packages.add(packageName);
            }
        }
        return modConfig;
    });
};
