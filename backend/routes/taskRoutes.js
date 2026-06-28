const express = require("express");

const Task = require("../models/Task");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post(
  "/create",
  authMiddleware,

  async (req, res) => {
    try {
      const { title, description } = req.body;

      const task = await Task.create({
        title,
        description,

        user: req.user.id,
      });

      res.status(201).json(task);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  },
);

router.get(
  "/all",
  authMiddleware,

  async (req, res) => {
    try {
      const tasks = await Task.find({
        user: req.user.id,
      }).sort({
        createdAt: -1,
      });

      res.status(200).json(tasks);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  },
);

router.put(
  "/update/:id",
  authMiddleware,

  async (req, res) => {
    try {
      const task = await Task.findByIdAndUpdate(
        req.params.id,

        req.body,

        {
          new: true,
        },
      );

      res.status(200).json(task);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  },
);

router.delete(
  "/delete/:id",
  authMiddleware,

  async (req, res) => {
    try {
      await Task.findByIdAndDelete(req.params.id);

      res.status(200).json({
        message: "Task Deleted Successfully",
      });
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  },
);

router.put(
  "/toggle/:id",
  authMiddleware,

  async (req, res) => {
    try {
      const task = await Task.findById(req.params.id);

      if (!task) {
        return res.status(404).json({
          message: "Task Not Found",
        });
      }

      task.completed = !task.completed;

      await task.save();

      res.status(200).json(task);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  },
);

router.get(
  "/stats",
  authMiddleware,

  async (req, res) => {
    try {
      const totalTasks = await Task.countDocuments({
        user: req.user.id,
      });

      const completedTasks = await Task.countDocuments({
        user: req.user.id,

        completed: true,
      });

      const pendingTasks = await Task.countDocuments({
        user: req.user.id,

        completed: false,
      });

      res.status(200).json({
        totalTasks,

        completedTasks,

        pendingTasks,
      });
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  },
);

router.get(
  "/search",
  authMiddleware,

  async (req, res) => {
    try {
      const keyword = req.query.keyword;

      const tasks = await Task.find({
        user: req.user.id,

        title: {
          $regex: keyword,

          $options: "i",
        },
      });

      res.status(200).json(tasks);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  },
);


router.put("/update/:id", authMiddleware, async (req, res) => {

  try {

    const { title, description } = req.body;

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: "Task Not Found"
      });
    }

    task.title = title;
    task.description = description;

    await task.save();

    res.status(200).json({
      message: "Task Updated Successfully",
      task
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


module.exports = router;
