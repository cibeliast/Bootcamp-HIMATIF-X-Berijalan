import type { NextFunction, Request, Response } from 'express';
import type { IGlobalResponse } from '../interfaces/global.interface.js';

export const MErrorHandled = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.log("Error: ", err);

  const isDevelopment = process.env.NODE_ENV === "development";

  if (err instanceof Error) {
    const response: IGlobalResponse = {
      status: false,
      message: err.message,
    };

    const errorObj: any = { message: err.message };

    if (err.name) {
      errorObj.name = err.name;
    }

    if (isDevelopment && err.stack) {
      errorObj.detail = err.stack;
    }

    response.error = errorObj;

    res.status(400).json(response);
  } else {
    const response: IGlobalResponse = {
      status: false,
      message: "An unexpected error occurred",
      error: {
        message: "Internal server error",
        ...(isDevelopment && { detail: typeof err === 'object' && err !== null && 'stack' in err ? (err as any).stack : undefined }),
      },
    };

    res.status(500).json(response);
  }
};