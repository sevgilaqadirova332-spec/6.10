import type { NextFunction, Request, Response } from "express";
export declare const getAllStudents: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const statistics: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const addStudents: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const UpdateStudents: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const leftStudent: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const DeleteStudents: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=student.ctr.d.ts.map