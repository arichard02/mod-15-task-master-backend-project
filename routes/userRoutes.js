import express from "express";
import Users from "../models/Users.js";
import { authMiddleware } from "../utils/auth";

const router = express.Router();

router.use(authMiddleware);