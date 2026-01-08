// obtiene el tiempo actual
function getTimestamp(){
    return Date.now();
}

// obtiene la fecha en formato largo
function getLongTime(locale = 'es'){
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
        timeZoneName: 'short'
    };

    return new Date().toLocaleDateString(locale, options);
}

//se exportan las funciones
module.exports = {
    getTimestamp,
    getLongTime
};