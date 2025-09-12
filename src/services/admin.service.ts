import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import type { IGlobalResponse, TGlobalResponse } from "../interfaces/global.interface.js";
import type { ILoginResponse } from "../interfaces/global.interface.js";
import { emitWarning } from "process";
import { UGenerateToken } from "../utils/token.js";

const prisma = new PrismaClient();
interface CreateAdminDTO {
    username: string;
    password: string;
    email: string;
    name: string;
}

export const SCreateAdmin = async (
    data: CreateAdminDTO
): Promise<TGlobalResponse> => {
    const hashedPassword = await bcrypt.hash(data.password, 10);

    const admin = await prisma.admin.create({
        data: {
            username: data.username,
            password: hashedPassword,
            email: data.email,
            name: data.name,
        },
    });

    return {
        status: true,
        message: "Admin created successfully!",
        data: {
            username: admin.username,
            password: admin.password,
            email: admin.email,
            name: admin.name,
            isActive: admin.isActive
        },
    };

};

// update admin
interface UpdateAdminDTO {
  id: number;
  username?: string;
  password?: string;
  email?: string;
  name?: string;
}

export const SUpdateAdmin = async (
  data: UpdateAdminDTO
): Promise<TGlobalResponse> => {
  const { id, username, password, email, name } = data;

  const existing = await prisma.admin.findUnique({ where: { id } });
  if (!existing) {
    return {
      status: false,
      message: "Admin not found",
    };
  }

  const updateData: any = {}; // kumpulin field yang ada

  if (username !== undefined) updateData.username = username;
  if (email !== undefined) updateData.email = email;
  if (name !== undefined) updateData.name = name;
  if (password !== undefined) {
    updateData.password = await bcrypt.hash(password, 10);
  }

  const updated = await prisma.admin.update({
    where: { id },
    data: updateData,
  });

  return {
    status: true,
    message: "Admin updated successfully",
    data: {
      id: updated.id,
      username: updated.username,
      email: updated.email,
      name: updated.name,
      isActive: updated.isActive,
    },
  };
};

// delete admin
export const SDeleteAdmin = async (
  id: number
): Promise<TGlobalResponse> => {
  const admin = await prisma.admin.update({
    where: { id },
    data: { isActive: false, deletedAt: new Date() } // kalau kamu juga ada deletedAt
  });

  return {
    status: true,
    message: "Admin deactivated successfully!",
    data: {
      id: admin.id,
      username: admin.username,
      email: admin.email,
      name: admin.name,
      isActive: admin.isActive,
      deletedAt: admin.deletedAt
    }
  };
};


