export interface CreateStudentDTO {
    full_name: string;
    phone_number: string;
    profession: string;
    parent_name: string;
    parent_number: string;
    image_url: string;
}
export interface UpdateStudentDTO {
    full_name?: string;
    phone_number?: string;
    profession?: string;
    parent_name?: string;
    parent_number?: string;
    image_url?: string;
    joinedAt?: Date;
    leftAt?: Date;
}
//# sourceMappingURL=student.dto.d.ts.map