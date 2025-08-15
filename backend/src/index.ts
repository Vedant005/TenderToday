import express from "express";
import dotenv from "dotenv";
import { z } from "zod";
import { PrismaClient } from "@prisma/client";

dotenv.config();
const prisma = new PrismaClient();
const app = express();

app.use(express.json());

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
