import express from "express";
import Projects from "../models/Project";
import { authMiddleware } from "../utils/auth";

const router = express.Router();

router.use(authMiddleware);