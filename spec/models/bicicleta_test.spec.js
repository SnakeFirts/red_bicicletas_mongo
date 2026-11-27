var mongoose = require('mongoose');
var Bicicleta = require('../../models/bicicleta');

describe('Testing Bicicletas (con persistencia)', function () {
  beforeAll(async function () {
    await mongoose.connect('mongodb://127.0.0.1:27017/testdb');
  });

  afterEach(async function () {
    await Bicicleta.deleteMany({});
  });

  afterAll(async function () {
    await mongoose.disconnect();
  });

  describe('Bicicleta.createInstance', function () {
    it('crea una instancia de Bicicleta', function () {
      var bici = Bicicleta.createInstance(1, 'verde', 'urbana', [14.07, -87.19]);

      expect(bici.code).toBe(1);
      expect(bici.color).toBe('verde');
      expect(bici.modelo).toBe('urbana');
      expect(bici.ubicacion[0]).toBe(14.07);
      expect(bici.ubicacion[1]).toBe(-87.19);
    });
  });

  describe('Bicicleta.allBicis', function () {
    it('comienza vacía', async function () {
      var bicis = await Bicicleta.allBicis();
      expect(bicis.length).toBe(0);
    });
  });

  describe('Bicicleta.add', function () {
    it('agrega solo una bici', async function () {
      var bici = Bicicleta.createInstance(1, 'verde', 'urbana', [14.07, -87.19]);
      await Bicicleta.add(bici);

      var bicis = await Bicicleta.allBicis();
      expect(bicis.length).toBe(1);
      expect(bicis[0].code).toBe(bici.code);
    });
  });

  describe('Bicicleta.findByCode', function () {
    it('devuelve la bici con code 1', async function () {
      await Bicicleta.add(Bicicleta.createInstance(1, 'verde', 'urbana', [14.07, -87.19]));
      await Bicicleta.add(Bicicleta.createInstance(2, 'roja', 'montaña', [14.08, -87.18]));

      var target = await Bicicleta.findByCode(1);
      expect(target.code).toBe(1);
      expect(target.color).toBe('verde');
      expect(target.modelo).toBe('urbana');
    });

    it('devuelve null si no existe', async function () {
      var target = await Bicicleta.findByCode(99);
      expect(target).toBeNull();
    });
  });

  describe('Bicicleta.removeByCode', function () {
    it('elimina la bici con code 1', async function () {
      await Bicicleta.add(Bicicleta.createInstance(1, 'verde', 'urbana', [14.07, -87.19]));
      await Bicicleta.add(Bicicleta.createInstance(2, 'roja', 'montaña', [14.08, -87.18]));

      await Bicicleta.removeByCode(1);

      var bicis = await Bicicleta.allBicis();
      expect(bicis.length).toBe(1);
      expect(bicis[0].code).toBe(2);
    });
  });
});
