const MOTORDB = process.env.MOTORDB;

if (MOTORDB === 'mysql'){
    const models = {
        ParqueoComentarios: require('./mysql/parqueo_comentarios'),
        ParqueoParqueaderos: require('./mysql/parqueo_parqueaderos'),
        estadosModels: require('./mysql/estados'),
        ParqueoHorarios: require('./mysql/parqueo_horarios'),
        usuariosModels: require('./mysql/usuarios'),
        tokensModels: require('./mysql/tokenMsn'),
        ParqueoLugar: require('./mysql/parqueo_lugar'),
        ParqueoRenta: require('./mysql/parqueo_renta'),
        ParqueoReservas: require('./mysql/parqueo_reservas'),
        TipoVehiculos: require('./mysql/tipo_vehiculos'),
        Vehiculos: require('./mysql/vehiculos'),
    };

    module.exports = models
}