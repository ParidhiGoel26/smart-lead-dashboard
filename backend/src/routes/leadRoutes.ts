import express from "express";

import {
  createLead,
  deleteLead,
  getLeads,
  getLeadById,
  updateLead,
} from "../controllers/leadController";

import { protect } from "../middlewares/authMiddleware";

const router = express.Router();

router.get(
  "/",
  protect,
  getLeads
);

router.get(
  "/:id",
  protect,
  getLeadById
);

router.post(
  "/",
  protect,
  createLead
);

router.put(
  "/:id",
  protect,
  updateLead
);

router.delete(
  "/:id",
  protect,
  deleteLead
);

export default router;