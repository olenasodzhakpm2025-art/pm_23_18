const {
    src,
    dest,
    series,
    parallel,
    watch
} = require('gulp');

const fileInclude = require('gulp-file-include');
const sass = require('gulp-sass')(require('sass'));
const cleanCSS = require('gulp-clean-css');
const concat = require('gulp-concat');
const uglify = require('gulp-uglify');
const browserSync = require('browser-sync').create();


// 1. HTML: об'єднання компонентів
function html() {
    return src('src/app/index.html')
        .pipe(fileInclude({
            prefix: '@@',
            basepath: '@file'
        }))
        .pipe(dest('dist'))
        .pipe(browserSync.stream());
}


// 2. SCSS: компіляція та мініфікація CSS
function styles() {
    return src('src/app/scss/style.scss')
        .pipe(sass().on('error', sass.logError))
        .pipe(cleanCSS())
        .pipe(concat('index.min.css'))
        .pipe(dest('dist/css'))
        .pipe(browserSync.stream());
}


// 3. JavaScript: об'єднання та мініфікація
function scripts() {
    return src('src/app/js/**/*.js')
        .pipe(concat('main.js'))
        .pipe(uglify())
        .pipe(dest('dist/js'))
        .pipe(browserSync.stream());
}


// 4. Копіювання Bootstrap CSS
function bootstrapCss() {
    return src('node_modules/bootstrap/dist/css/bootstrap.min.css')
        .pipe(dest('dist/css'));
}


// 5. Копіювання Bootstrap JavaScript
function bootstrapJs() {
    return src('node_modules/bootstrap/dist/js/bootstrap.bundle.min.js')
        .pipe(dest('dist/js'));
}


// 6. Копіювання зображень
function images() {
    return src('src/app/imgs/**/*')
        .pipe(dest('dist/imgs'));
}


// 7. Відстеження змін і BrowserSync
function serve() {

    browserSync.init({
        server: {
            baseDir: './dist'
        },
        port: 3000
    });

    watch('src/app/**/*.html', html);
    watch('src/app/scss/**/*.scss', styles);
    watch('src/app/js/**/*.js', scripts);
    watch('src/app/imgs/**/*', images);
}


// Загальна збірка
const build = parallel(
    html,
    styles,
    scripts,
    bootstrapCss,
    bootstrapJs,
    images
);


// Експорт завдань
exports.html = html;
exports.styles = styles;
exports.scripts = scripts;
exports.bootstrapCss = bootstrapCss;
exports.bootstrapJs = bootstrapJs;
exports.images = images;
exports.build = build;


// Завдання за замовчуванням
exports.default = series(
    build,
    serve
);
