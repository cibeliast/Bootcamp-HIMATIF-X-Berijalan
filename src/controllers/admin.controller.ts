import type { NextFunction, Request, Response } from "express";
import bcrypt from "bcrypt";
import type { TGlobalResponse } from "../interfaces/global.interface.js";
import { PrismaClient } from "@prisma/client";
import { SCreateAdmin } from "../services/admin.service.js";
import { SUpdateAdmin } from "../services/admin.service.js";
import { SDeleteAdmin } from "../services/admin.service.js";

const prisma = new PrismaClient();

export const CCreateAdmin = async (req: Request, res: Response<TGlobalResponse>, next: NextFunction) => {
    try {
        const {username, password, email, name } = req.body;

        const result = await SCreateAdmin({ username, password, email, name})

        res.status(201).json(result);
    } catch (error) {
        next(error);
    }
}

export const CUpdateAdmin = async (
  req: Request,
  res: Response<TGlobalResponse>,
  next: NextFunction
) => {
  try {
    const { id } = req.params; // ambil id dari URL
    const { username, password, email, name } = req.body;

    const result = await SUpdateAdmin({
      id: Number(id),
      username,
      password,
      email,
      name,
    });

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const CDeleteAdmin = async (req: Request, res: Response<TGlobalResponse>, next: NextFunction) => {
  try {
    const id = Number(req.params.id);

    const result = await SDeleteAdmin(id);

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};