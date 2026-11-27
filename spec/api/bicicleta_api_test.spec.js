var mongoose = require('mongoose');
var app = require('../../app');
var Bicicleta = require('../../models/bicicleta');

var base = 'http://127.0.0.1:3001/api/bicicletas';
var headers = { 'Content-Type': 'application/json' };

describe('Bicicleta API', function () {
  var server;

  beforeAll(async function () {
    await mongoose.connect('mongodb://127.0.0.1:27017/testdb');
    server = app.listen(3001);
  });

  afterEach(async function () {
    await Bicicleta.deleteMany({});
  });

  afterAll(async function () {
    server.close();
    await mongoose.disconnect();
  });

  describe('GET /api/bicicletas', function () {
    it('devuelve status 200 y la lista vacía', async function () {
      var res = await fetch(base);
      var body = await res.json();

      expect(res.status).toBe(200);
      expect(body.bicicletas.length).toBe(0);
    });

    it('devuelve las bicis guardadas', async function () {
      await Bicicleta.add(Bicicleta.createInstance(1, 'rojo', 'urbana', [14.07, -87.19]));

      var res = await fetch(base);
      var body = await res.json();

      expect(res.status).toBe(200);
      expect(body.bicicletas.length).toBe(1);
      expect(body.bicicletas[0].color).toBe('rojo');
    });
  });

  describe('POST /api/bicicletas/create', function () {
    it('devuelve status 200 y guarda la bici en la base', async function () {
      var res = await fetch(base + '/create', {
        method: 'POST',
        headers: headers,
        body: JSON.stringify({ code: 10, color: 'rojo', modelo: 'urbana', lat: 14.07, lng: -87.19 })
      });
      expect(res.status).toBe(200);

      var bici = await Bicicleta.findByCode(10);
      expect(bici.color).toBe('rojo');
      expect(bici.modelo).toBe('urbana');
      expect(bici.ubicacion[0]).toBe(14.07);
      expect(bici.ubicacion[1]).toBe(-87.19);
    });
  });

  describe('PUT /api/bicicletas/update', function () {
    it('devuelve status 200 y actualiza la bici', async function () {
      await Bicicleta.add(Bicicleta.createInstance(10, 'rojo', 'urbana', [14.07, -87.19]));

      var res = await fetch(base + '/update', {
        method: 'PUT',
        headers: headers,
        body: JSON.stringify({ code: 10, color: 'azul', modelo: 'montaña', lat: 14.08, lng: -87.18 })
      });
      expect(res.status).toBe(200);

      var bici = await Bicicleta.findByCode(10);
      expect(bici.color).toBe('azul');
      expect(bici.modelo).toBe('montaña');
      expect(bici.ubicacion[0]).toBe(14.08);
    });

    it('devuelve status 404 si la bici no existe', async function () {
      var res = await fetch(base + '/update', {
        method: 'PUT',
        headers: headers,
        body: JSON.stringify({ code: 99, color: 'azul', modelo: 'montaña', lat: 14.08, lng: -87.18 })
      });
      expect(res.status).toBe(404);
    });
  });

  describe('DELETE /api/bicicletas/delete', function () {
    it('devuelve status 204 y elimina la bici', async function () {
      await Bicicleta.add(Bicicleta.createInstance(10, 'rojo', 'urbana', [14.07, -87.19]));

      var res = await fetch(base + '/delete', {
        method: 'DELETE',
        headers: headers,
        body: JSON.stringify({ code: 10 })
      });
      expect(res.status).toBe(204);

      var bicis = await Bicicleta.allBicis();
      expect(bicis.length).toBe(0);
    });

    it('devuelve status 404 si la bici no existe', async function () {
      var res = await fetch(base + '/delete', {
        method: 'DELETE',
        headers: headers,
        body: JSON.stringify({ code: 99 })
      });
      expect(res.status).toBe(404);
    });
  });
});
