function calcSurface(radius, height) {
    let surface =
        2 * Math.PI * Math.pow(radius, 2) +
        2 * Math.PI * radius * height;
    return surface;
}

function isGoodInput(input) {
    let inputStr = String(input);
    if(inputStr.match(/^[0-9.]+$/)) {
        return true;
    }else {
        return false;
    }
}

export { calcSurface, isGoodInput };