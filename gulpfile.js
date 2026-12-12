'use strict';

const gulp          =   require('gulp'),
  gulpSass          =   require('gulp-sass')(require('sass')),
  gulpSassGlob      =   require('gulp-sass-glob'),
  gulpCleanCSS      =   require('gulp-clean-css');

  gulp.task("styles", function() {
    return gulp.src("./assets/sass/main.scss", { sourcemaps: true })
      .pipe(gulpSassGlob())
      .pipe(gulpSass().on('error', gulpSass.logError))
      .pipe(gulpCleanCSS())
      .pipe(gulp.dest("./assets/css", { sourcemaps: "maps" }));
  });
  gulp.task('default', gulp.series("styles"));
