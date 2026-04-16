"use strict";

const path = require("path");
const siteConfig = require("./site.config.js");
const fractal = (module.exports = require("@frctl/fractal").create());

// Project configuration
fractal.set("project.title", siteConfig.title);
fractal.docs.set("path", path.join(__dirname, "docs"));
fractal.components.set("path", path.join(__dirname, "src/components"));
fractal.web.set("static.path", path.join(__dirname, "public"));
fractal.web.set("builder.dest", path.join(__dirname, "export"));
fractal.web.set("server.port", 3333);
fractal.web.set("server.watch", true);

/*
 * Require the Twig adapter
 */
const twigAdapter = require("@frctl/twig")({
  functions: {
    bem: function (base, element, modifiers, extras) {
      var modifier = "";
      var extra = "";
      if (element) {
        var base = base + "__" + element;
      }
      if (modifiers) {
        if (Array.isArray(modifiers)) {
          for (var modifier_item of modifiers.values()) {
            modifier += " " + base + "--" + modifier_item;
          }
        } else {
          modifier += " " + base + "--" + modifiers;
        }
      }
      if (extras) {
        if (Array.isArray(extras)) {
          for (var extra_item of extras.values()) {
            extra += " " + extra_item;
          }
        } else {
          extra += " " + extras;
        }
      }
      return base + modifier + extra;
    },
    attributes: function (attributes) {
      var attribute = "";
      if (attributes) {
        for (var key in attributes) {
          if (key != "_keys") {
            attribute += " " + key + '="' + attributes[key] + '"';
          }
        }
      }
      return attribute;
    },
  },
});
fractal.components.engine(twigAdapter);
fractal.components.set("ext", ".twig");

/*
 * Theme
 */
const mandelbrot = require("@frctl/mandelbrot");
const theme = mandelbrot({
    skin: {
        name: "default",
        accent: "#333",
        complement: "#FFFFFF",
        links: "#151515",
    },
    information: [
        {
            label: "Version",
            value: require("./package.json").version,
        },
        {
            label: "Built on",
            value: new Date(),
            type: "time",
            format: (value) => value.toLocaleDateString("en"),
        },
    ],
    format: "json",
    favicon: siteConfig.favicon,
    styles: ["default", "/css/theme.css", "/css/docs.css"],
});

fractal.web.theme(theme);