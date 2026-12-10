const { src, dest, watch, series, parallel } = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const concat = require('gulp-concat');
const cssnano = require('gulp-cssnano');
const uglify = require('gulp-uglify');
const imagemin = require('gulp-imagemin');
const rename = require('gulp-rename');
const del = require('del');

function clean() {
    return del(['dist']);
}

function html() {
    return src('src/*.html')
        .pipe(dest('dist'));
}

function styles() {
    return src('src/scss/*.scss')
        .pipe(sass())
        .pipe(concat('style.css'))
        .pipe(cssnano())
        .pipe(rename({ suffix: '.min' }))
        .pipe(dest('dist/css'));
}

function scripts() {
    return src('src/js/*.js')
        .pipe(concat('script.js'))
        .pipe(uglify())
        .pipe(rename({ suffix: '.min' }))
        .pipe(dest('dist/js'));
}

function images() {
    return src('src/image/*')
        .pipe(imagemin())
        .pipe(dest('dist/image'));
}

function watching() {
    watch('src/*.html', html);
    watch('src/scss/*.scss', styles);
    watch('src/js/*.js', scripts);
    watch('src/image/*', images);
}

exports.default = series(
    clean,
    parallel(html, styles, scripts, images),
    watching
);