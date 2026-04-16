// Configuration
const config = {
  sass: {
    src: ["./src/styles/*.scss", "./src/components/**/*.scss"],
    options: {
      outputStyle: "compressed",
    },
    dest: "./public/css",
  },
  scripts: {
    src: ["./src/scripts/*.js", "./src/components/**/*.js"],
    dest: "./public/js",
  },
  images: {
    src: "./src/images/*.{png,jpg,jpeg,gif,svg}",
    dest: "./public/images",
  },
  fonts: {
    src: "./src/fonts/*.{woff,woff2,ttf}",
    dest: "./public/fonts",
  },
  docs: {
    src: "./docs/styles/*.css",
    dest: "./public/css",
  },
  tokens: {
    src: ["./src/tokens/base/*.json", "./src/tokens/theme/**/*.json"],
  },
};

// Dependencies
import { execSync } from "child_process";
import gulp from "gulp";
import gulpSass from "gulp-sass";
import * as dartSass from "sass";
import sassGlob from "gulp-sass-glob";
import sassLint from "gulp-sass-lint";
import sourcemaps from "gulp-sourcemaps";
import autoprefixer from "gulp-autoprefixer";
import minify from "gulp-minify";
import concat from "gulp-concat";
import babel from "gulp-babel";


// Configure gulp-sass with the Dart Sass compiler
const sass = gulpSass(dartSass);

// Compile Sass
function compileSass() {
  return gulp
    .src(config.sass.src)
    .pipe(sassGlob())
    .pipe(sourcemaps.init())
    .pipe(
      sass({
        quietDeps: true,
        outputStyle: "compressed",
        deprecationWarnings: false,
        silenceDeprecations: ["legacy-js-api", "import", "global-builtin", "if-function"],
      }).on("error", function (err) {
        console.error("\n⚠️  Sass Error:", err.messageOriginal);
        console.error("File:", err.file);
        console.error("Line:", err.line);
        this.emit("end");
      })
    )
    .pipe(autoprefixer())
    .pipe(sourcemaps.write("./"))
    .pipe(gulp.dest(config.sass.dest));
}

// Compile Scripts
function compileScripts() {
  return gulp
    .src(config.scripts.src)
    .pipe(sourcemaps.init())
    .pipe(
      babel({
        presets: ["@babel/preset-env"],
      }).on("error", function (err) {
        console.error("⚠️ Babel Error:", err.message);
        this.emit("end");
      })
    )
    .pipe(concat("main.js"))
    .pipe(minify())
    .pipe(sourcemaps.write("./"))
    .pipe(gulp.dest(config.scripts.dest));
}

// Process Images
function processImages() {
  return gulp
    .src(config.images.src, { encoding: false })
    .pipe(gulp.dest(config.images.dest));
}

// Process Fonts
function processFonts() {
  return gulp
    .src(config.fonts.src, { encoding: false })
    .pipe(gulp.dest(config.fonts.dest));
}

// Process Docs CSS
function processDocs() {
  return gulp
    .src(config.docs.src)
    .pipe(gulp.dest(config.docs.dest));
}

// Build Tokens + Docs
function buildTokens(cb) {
  execSync("node ./src/tokens/tokens-config.js", { stdio: "inherit" });
  execSync("node ./docs/scripts/docs-build.js", { stdio: "inherit" });
  cb();
}

// Lint Sass
function lintSass() {
  return gulp
    .src(config.sass.src)
    .pipe(sassLint())
    .pipe(sassLint.format());
}

// Watch Files
function watch() {
  gulp.watch(["./src/styles/**/*.scss", "./src/components/**/*.scss"], compileSass);
  gulp.watch(config.scripts.src, compileScripts);
  gulp.watch(config.images.src, processImages);
  gulp.watch(config.fonts.src, processFonts);
  gulp.watch(config.docs.src, processDocs);
  gulp.watch(config.tokens.src, gulp.series(buildTokens, compileSass));
}

// Build Task
function build(cb) {
  return gulp.series(compileSass, compileScripts, processImages, processFonts, processDocs)(cb);
}

// Exports
export { compileSass, compileScripts, processImages, processFonts, processDocs, buildTokens, lintSass, watch, build };

export default watch;
