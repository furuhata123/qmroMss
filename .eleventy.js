module.exports = function (eleventyConfig) {
    eleventyConfig.addPassthroughCopy("public/assets");

    eleventyConfig.addFilter("date", (value, format = "yyyy-MM-dd") => {
        if (!(value instanceof Date)) {
            return "Invalid Date";
        }
        return DateTime.fromJSDate(value, { zone: "utc" }).toFormat(format);
    });

	return {
        pathPrefix: "/qmroMss/",
        dir: {
            input: "src",
            includes: "_includes",
            output: "docs",
        }

    };
};