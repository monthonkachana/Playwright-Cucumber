module.exports = {
    default: {
        paths: ["feature/**/*.feature"],
        require: ["src/support/**/*.ts", "src/steps/*.ts"],
        requireModule: ["ts-node/register"],
        format: ["progress", "json:reports/cucumber-report.json"],
        timeout: 60000,
        publishQuiet: true,
        parallel: 2,
    }
};
