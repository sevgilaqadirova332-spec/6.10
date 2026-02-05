import type { NextFunction, Request, Response } from "express"
import { Student } from "../model/student.model.js"
import type { CreateStudentDTO, UpdateStudentDTO } from "../dto/student.dto.js"
import { parse } from "node:path"
import { Op } from "sequelize"
import sequelize from "../config/config.js"

Student.sync({force: false})

export const getAllStudents = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const page = parseInt(req.query.page as string) || 1
        const limit = parseInt(req.query.limit as string) || 10

        const offset = (page - 1) * limit

        const search = String(req.query.search as string)?.trim() || ""
        let whereClause = {}

        if (search) {
            whereClause = {
                [Op.or]: [
                    {full_name: {[Op.iLike]: `%${search}%`}},
                    {phone_number: {[Op.iLike]: `%${search}%`}},
                    {profession: {[Op.iLike]: `%${search}%`}},
                    {parent_name: {[Op.iLike]: `%${search}%`}},
                ]
            }
        }

        const {count, rows: students} = await Student.findAndCountAll({
            where: whereClause,
            limit,
            offset,
            raw: true
        })

        const totalPages = Math.ceil(count / limit)
        res.status(200).json({
            totalPages,
            prev: page > 1 ? {page: page - 1, limit}: undefined,
            next: totalPages > page ? {page: page +1, limit}: undefined,
            students
        })
    }catch (error: any) {
        res.status(500).send({message: error.message})
    } 
}

export const statistics = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const stat = await Student.findAll({
            attributes: [
                [sequelize.literal(`DATE_TRUNC('month', "joinedAt")`),"month", ],
                [
                    sequelize.fn("COUNT", sequelize.col("id")),
                    "totalJoined",
                ],
                [
                    sequelize.literal(
                        `SUM(CASE WHEN "leftAt" IS NOT NULL THEN 1 ELSE 0 END)`),
                        "totalLeft",
                ],
            ],
            group: [
                sequelize.literal(`DATE_TRUNC('month', "joinedAt")`),

            ] as any,
            order: [
               [ sequelize.literal(`DATE_TRUNC('month', "joinedAt")`), "ASC"] as any
            ],
            raw: true
        })

        res.status(200).json({stat})
    }catch (error: any) {
        res.status(500).send({message: error.message})
    } 
}


export const addStudents = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const {full_name, phone_number, profession, parent_name, parent_number, image_url,} = req.body as CreateStudentDTO
        
        await Student.create({full_name, phone_number, profession, parent_name, parent_number, image_url, joinedAt: new Date()})
        res.status(201).json({message: "Student created successfully"})
    }catch (error: any) {
        res.status(500).send({message: error.message})
    } 
}

export const UpdateStudents = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const {id} = req.params 
        const {full_name, phone_number, profession, parent_name, parent_number, image_url} = req.body as UpdateStudentDTO

        const newId = Number (id as string)
        const foundedSstudent = await Student.findByPk(newId)

        if(!foundedSstudent){
            return res.status(404).json({message: "Student not found"})
        }

        await Student.update({full_name, phone_number, profession, parent_name, parent_number, image_url}, {where: {id: newId}})

        res.status(200).json({message: "Updated successfully"})
    }catch (error: any) {
        res.status(500).send({message: error.message})
    } 
}


export const leftStudent = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const {id} = req.params 
        const newId = Number (id as string)
        const foundedSstudent = await Student.findByPk(newId)

        if(!foundedSstudent){
            return res.status(404).json({message: "Student not found"})
        }

        await Student.update({leftAt: new Date()}, {where: {id: newId}}) 

        res.status(200).json({message: "Left student successfully"})
    }catch (error: any) {
        res.status(500).send({message: error.message})
    } 
}

export const DeleteStudents = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const {id} = req.params

        const newId = Number (id as string)

        const foundedstudent = await Student.findByPk(newId)

        if(!foundedstudent){
            return res.status(404).json({message: "Student not found"})
        }
        await Student.destroy({where: {id: newId}})

        res.status(200).json({message: "Deleted successfully"})
    }catch (error: any) {
        res.status(500).send({message: error.message})
    } 
}
