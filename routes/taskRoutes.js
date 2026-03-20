import express from "express";
import Task from "../models/Task";
import { authMiddleware } from "../utils/auth";

const router = express.Router();

router.use(authMiddleware);