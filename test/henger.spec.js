///a henger felszíne tesztelés
/// r: 30 és magassag: 35 teszt 12252.211349000194 cm2
/// r: 45 és magassag: 20 teszt 18378.31702350029 cm2
/// r: 12 és magassag: 7 teszt 1432.5662500369458 cm2
/// r: 0 és magassag: 40 teszt hiba kell, hogy legyen

///is good tesztesetek
/// 35 > true
/// 30 > true
/// 30.4 > true
/// 30a > false
/// abc > false



import { expect } from "chai";
import { calcSurface, isGoodInput } from '../src/tools.js';

describe('calcSurface() fügvény tesztelése', () => {
    it('30 és 35 bemenetre ', () => {
        const radius = 30;
        const height = 35;
        const expected = 12252.21;
        const actual = calcSurface(radius, height);
        expect(actual).to.closeTo(expected, 0.01, "Csak 0.01 század eltérés engedett a megengedett");
    })

    it('45 és 20 bemenetre ', () => {
        const radius = 45;
        const height = 20;
        const expected = 18378.31;
        const actual = calcSurface(radius, height);
        expect(actual).to.closeTo(expected, 0.01, "Csak 0.01 század eltérés engedett a megengedett");
    })

    it('12 és 7 bemenetre ', () => {
        const radius = 12;
        const height = 7;
        const expected = 1432.56;
        const actual = calcSurface(radius, height);
        expect(actual).to.closeTo(expected, 0.01, "Csak 0.01 század eltérés engedett a megengedett");
    })

    it('0 és 40 bemenetre ', () => {
        const radius = 0;
        const height = 40;
        const expected = 0;
        const actual = calcSurface(radius, height);
        expect(actual).to.closeTo(expected, 0.01, "Csak 0.01 század eltérés engedett a megengedett");
    })
})




describe('isGoodInput fügvény tesztelése', () => {
    let String = isGoodInput;
    it('35 bemenetre hiba', () => {
        const input = 35;
        const actual = isGoodInput(input);
        expect(actual).to.equal(true);
    })
    it('abc-re false', () => {
        const input = "abc";
        const actual = isGoodInput(input);
        expect(actual).to.equal(false);
    })
    it('30a-ra false', () => {
        const input = "30a";
        const actual = isGoodInput(input);
        expect(actual).to.equal(false);
    })


    it('35 bemenetre ', () => {
        const input = 35;
        const actual = isGoodInput(input);
        expect(actual).to.equal(expected);
    })


    if(radius <= 0 || height <= 0) {
        throw new Error("Hiba! Túl kicsi szám!");
    }    

    let surface = 
        2 * Math.PI * Math.pow(radius, 2) +
        2 * Math.PI * radius * height;
    return surface;    
    
});