
// Gulp File Nov 5th 2022

import gulp from 'gulp';
import { src, dest, series, parallel } from "gulp";
import del from "del";
import autoPrefixer from "gulp-autoprefixer";
import babel from "gulp-babel";
import { create as createBrowserSync } from "browser-sync";
const browserSync = createBrowserSync();
import gulpCache from "gulp-cache";
const cache = gulpCache;
import concat from "gulp-concat";
import cssnano from "gulp-cssnano";
import dartSass from "gulp-dart-sass";
import htmlmin from "gulp-htmlmin";
import debug from 'gulp-debug';
import notify from "gulp-notify";
import plumber from "gulp-plumber";
import rename from "gulp-rename";
import sourcemaps from "gulp-sourcemaps";
import uglify from "gulp-uglify";
import zip from "gulp-zip";

const filesPath = {
  sass: "./src/sass/**/*.scss",
  css: "./dist/css/**/*.css",
  html: "./src/**/*.html",
  js: "./src/js/**/*.js",
  image: "./src/img/*"
}

async function sassTask(){
  return src(filesPath.sass)
    .pipe(plumber({errorHandler: notify.error}))
    .pipe(sourcemaps.init())
    .pipe(dartSass({outputStyle: 'expanded'}).on('error', dartSass.logError)) // compile SCSS to CSS first
    .pipe(autoPrefixer()) // then apply the autoprefixer
    .pipe(sourcemaps.write("."))
    .pipe(plumber.stop())
    .pipe(dest("./dist/css"));
}

async function cssTask(){
  return src(["./dist/css/**/*.css", "!./dist/css/**/*.min.css"])
    .pipe(plumber({errorHandler: notify.error}))
    .pipe(cssnano())
    .pipe(plumber.stop())
    .pipe(rename(path => path.basename += ".min"))
    .pipe(dest("./dist/css"));
}

async function jsTask() {
  return src(["./src/js/project.js"])
    .pipe(plumber({errorHandler: notify.error}))
    .pipe(babel({ presets: ["@babel/env"] }))
    .pipe(concat("project.js"))
    .pipe(uglify())
    .pipe(rename({ suffix: ".min" }))
    .pipe(dest("./dist/js"));
}

async function htmlTask() {
  return src(filesPath.html)
    .pipe(plumber({errorHandler: notify.error}))
    .pipe(htmlmin({ collapseWhitespace: true }))
    .pipe(plumber.stop())
    .pipe(dest("./dist"));
}

async function copyHtmlTask() {
  return src('dist/*.html')
    .pipe(dest('./'));
}

// imageTssk no longer needed all images optimized off project and introuiced manually.

async function build() {
  await series(sassTask, cssTask, jsTask, htmlTask, copyHtmlTask)();
}

function watch() {
  browserSync.init({ server: { baseDir: "dist" }, browser: "firefox" });
  // cssTask minifies whatever sassTask just wrote to ./dist/css, so it must run
  // AFTER sassTask finishes, not alongside it — parallel() let cssTask read a
  // half-written or stale main.css. jsTask/htmlTask/copyHtmlTask are genuinely
  // independent of the sass/css pair, so they can still run alongside it.
  gulp.watch([filesPath.sass, filesPath.html, filesPath.js],
    parallel(series(sassTask, cssTask), jsTask, htmlTask, copyHtmlTask))
    .on("change", browserSync.reload);
}

async function clearCache() {
  return cache.clearAll();
}

async function zipTask() {
  return src(["./**/*", "!./node_modules/**/*"])
    .pipe(zip("This_Is_Gulp.zip"))
    .pipe(dest("./"));
}

async function clean() {
  return del(["./dist/**/*", "!./dist/fonts/*"]);
}

export {
  sassTask,
  cssTask,
  jsTask,
  htmlTask,
  copyHtmlTask,
  watch,
  build,
  clearCache,
  zipTask,
  clean
};

export default series(parallel(series(sassTask, cssTask), jsTask, htmlTask), watch);