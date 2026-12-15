const CONFIG = {
    URL_APPS_SCRIPT: 'https://script.google.com/macros/s/AKfycbwwlZblJQ9NFqh3Si7yssHamcld74Km-B0xuTi8a0KQ-pxxGNHbWVjLoUXZ5LvhCIPA/exec'
};
function normalizarDatos(datos) {
    const limpios = {};
    for (let key in datos) {
        const valor = datos[key];
        limpios[key] = (valor === undefined || valor === null) ? "" : valor;
    }
    return limpios;
}
