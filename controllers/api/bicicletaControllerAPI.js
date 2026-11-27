var Bicicleta = require('../../models/bicicleta');

exports.bicicleta_list = async function (req, res) {
  try {
    var bicis = await Bicicleta.allBicis();
    res.status(200).json({ bicicletas: bicis });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.bicicleta_create = async function (req, res) {
  try {
    var bici = Bicicleta.createInstance(
      req.body.code, req.body.color, req.body.modelo,
      [Number(req.body.lat), Number(req.body.lng)]
    );
    await Bicicleta.add(bici);
    res.status(200).json({ bicicleta: bici });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.bicicleta_update = async function (req, res) {
  try {
    var bici = await Bicicleta.findOneAndUpdate(
      { code: req.body.code },
      {
        color: req.body.color,
        modelo: req.body.modelo,
        ubicacion: [Number(req.body.lat), Number(req.body.lng)]
      },
      { returnDocument: 'after' }
    );
    if (!bici) {
      return res.status(404).json({ error: 'No existe una bicicleta con el code ' + req.body.code });
    }
    res.status(200).json({ bicicleta: bici });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.bicicleta_delete = async function (req, res) {
  try {
    var result = await Bicicleta.removeByCode(req.body.code);
    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'No existe una bicicleta con el code ' + req.body.code });
    }
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
