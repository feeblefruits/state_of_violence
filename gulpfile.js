'use strict';

const path          =   require('path'),
  { Transform }     =   require('stream'),
  { globSync }      =   require('glob'),
  gulp              =   require('gulp'),
  gulpSass          =   require('gulp-sass')(require('sass')),
  gulpCleanCSS      =   require('gulp-clean-css');

// Expand glob imports such as `@import "modules/**/*";` into one
// `@import` per matching .scss/.sass file, in alphabetical order.
const IMPORT_RE = /^([ \t]*)@import\s+["']([^"']*\*[^"']*)["'];?/gm;

function sassGlob() {
  return new Transform({
    objectMode: true,
    transform(file, _enc, done) {
      const base = path.dirname(file.path);
      const contents = file.contents.toString('utf8').replace(IMPORT_RE, (_rule, indent, pattern) =>
        globSync(pattern, { cwd: base, nodir: true, posix: true })
          .filter((f) => /\.s[ac]ss$/i.test(f) && path.resolve(base, f) !== file.path)
          .sort()
          .map((f) => `${indent}@import "${f}";`)
          .join('\n')
      );
      file.contents = Buffer.from(contents);
      done(null, file);
    }
  });
}

gulp.task("styles", function() {
  return gulp.src("./assets/sass/main.scss", { sourcemaps: true })
    .pipe(sassGlob())
    .pipe(gulpSass().on('error', gulpSass.logError))
    .pipe(gulpCleanCSS())
    .pipe(gulp.dest("./assets/css", { sourcemaps: "maps" }));
});
gulp.task('default', gulp.series("styles"));
