const mongoose = require("mongoose");
const Trip = mongoose.model("trips");

const tripsList = async (req, res) => {
  Trip.find({})
    .exec()
    .then((trips) => {
      if (!trips) {
        return res.status(404).json({
          message: "Trips not found",
        });
      }

      return res.status(200).json(trips);
    })
    .catch((error) => {
      return res.status(500).json(error);
    });
};

const tripsFindByCode = async (req, res) => {
  Trip.find({
    code: req.params.tripCode,
  })
    .exec()
    .then((trip) => {
      if (!trip || trip.length === 0) {
        return res.status(404).json({
          message: "Trip not found",
        });
      }

      return res.status(200).json(trip);
    })
    .catch((error) => {
      return res.status(500).json(error);
    });
};

const tripsAddTrip = async (req, res) => {
  try {
    const newTrip = await Trip.create({
      code: req.body.code,
      name: req.body.name,
      length: req.body.length,
      start: req.body.start,
      resort: req.body.resort,
      perPerson: req.body.perPerson,
      image: req.body.image,
      description: req.body.description,
    });

    return res.status(201).json(newTrip);
  } catch (error) {
    return res.status(400).json(error);
  }
};

const tripsUpdateTrip = async (req, res) => {
  try {
    const updatedTrip = await Trip.findOneAndUpdate(
      { code: req.params.tripCode },
      {
        code: req.body.code,
        name: req.body.name,
        length: req.body.length,
        start: req.body.start,
        resort: req.body.resort,
        perPerson: req.body.perPerson,
        image: req.body.image,
        description: req.body.description,
      },
      { new: true },
    ).exec();

    if (!updatedTrip) {
      return res.status(404).json({
        message: "Trip not found",
      });
    }

    return res.status(200).json(updatedTrip);
  } catch (error) {
    return res.status(400).json(error);
  }
};

module.exports = {
  tripsList,
  tripsFindByCode,
  tripsAddTrip,
  tripsUpdateTrip,
};
