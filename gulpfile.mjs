// Configuration
const config = {
  sass: {
    src: ["./styles/*.scss", "./components/**/*.scss"],
    options: {
      outputStyle: "compressed",
    },
    dest: "./public/css",
  },
  scripts: {
    src: ["./scripts/*.js", "./components/**/*.js"],
    dest: "./public/js",
  },
  images: {
    src: "./images/*.{png,jpg,jpeg,gif,svg}",
    dest: "./public/images",
  },
};

// Dependencies
import gulp from "gulp";
import gulpSass from "gulp-sass";
import dartSass from "sass";
import sassGlob from "gulp-sass-glob";
import sassLint from "gulp-sass-lint";
import sourcemaps from "gulp-sourcemaps";
import autoprefixer from "gulp-autoprefixer";
import minify from "gulp-minify";
import concat from "gulp-concat";
import babel from "gulp-babel";
import copy from "gulp-copy";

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
        silenceDeprecations: ["legacy-js-api"],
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
    .src(config.images.src)
    .pipe(copy('public'));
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
  gulp.watch(["./styles/**/*.scss", "./components/**/*.scss"], compileSass);
  gulp.watch(config.scripts.src, compileScripts);
  gulp.watch(config.images.src, processImages);
}

// Build Task
function build(cb) {
  return gulp.series(compileSass, compileScripts, processImages)(cb);
}

// Exports
export { compileSass, compileScripts, processImages, lintSass, watch, build };

export default watch;
