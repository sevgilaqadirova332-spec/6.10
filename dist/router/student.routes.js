import { Router } from "express";
import { addStudents, DeleteStudents, getAllStudents, leftStudent, statistics, UpdateStudents } from "../controller/student.ctr.js";
const studentRouter = Router();
studentRouter.get("/get_all_students", getAllStudents);
studentRouter.post("/add_student", addStudents);
studentRouter.put("/left_student", leftStudent);
studentRouter.put("/update_students", UpdateStudents);
studentRouter.get("/statistics", statistics);
studentRouter.delete("/delete_students", DeleteStudents);
export default studentRouter;
//# sourceMappingURL=student.routes.js.map