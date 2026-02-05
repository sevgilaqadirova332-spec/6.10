import { Router, type RequestHandler } from "express";
import { addStudents, DeleteStudents, getAllStudents, leftStudent, statistics, UpdateStudents } from "../controller/student.ctr.js";

const studentRouter: Router = Router();

studentRouter.get("/get_all_students", getAllStudents as RequestHandler);
studentRouter.post("/add_student", addStudents as RequestHandler);
studentRouter.put("/left_student", leftStudent as RequestHandler);
studentRouter.put("/update_students", UpdateStudents as RequestHandler);
studentRouter.get("/statistics", statistics as RequestHandler);
studentRouter.delete("/delete_students", DeleteStudents as RequestHandler);
export default studentRouter;