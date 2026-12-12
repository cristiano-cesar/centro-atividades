
var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var equipamentosRouter = require('./routes/equipamentos');
var indexRouter = require('./routes/index');
var reservasRouter = require('./routes/reservas');

var app = express();

const { engine } = require('express-handlebars');

// Configuração do Handlebars
app.set('views', path.join(__dirname, 'views'));

app.engine('hbs', engine({
    extname: '.hbs',
    defaultLayout: 'layout',
    layoutsDir: path.join(__dirname, 'views')
}));

app.set('view engine', 'hbs');

// Middlewares
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Rotas
app.use('/', indexRouter);
app.use('/equipamentos', equipamentosRouter);
app.use('/reservas', reservasRouter);

// Tratamento de página não encontrada
app.use(function(req, res, next) {
    next(createError(404));
});

// Tratamento de erros
app.use(function(err, req, res, next) {
    res.locals.message = err.message;
    res.locals.error = req.app.get('env') === 'development' ? err : {};

    res.status(err.status || 500);
    res.render('error');
});

module.exports = app;
