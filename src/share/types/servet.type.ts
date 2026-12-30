import type { NextFunction, Request, Response } from "express";

export type ErrorHandler = (
	error: unknown,
	ctx: { req: Request; res: Response; next: NextFunction },
) => void;
