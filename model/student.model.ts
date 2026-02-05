import { DataTypes, Model } from "sequelize";
import sequelize from "../config/config.js";

export class Student extends Model {
    full_name!: string;
    phone_number!: string;
    profession!: string;
    parent_name!: string;
    parent_number!: string;
    image_url!: string;
    leftAt?: Date | null;
    joinedAt!: Date;

}

Student.init({
    id: {
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
     full_name: {
        type:DataTypes.STRING,
        allowNull:false
    },
     phone_number: {
        type:DataTypes.STRING,
        allowNull:false
    },
     profession: {
        type:DataTypes.STRING,
        allowNull:false
    },
     parent_name: {
        type:DataTypes.STRING,
        allowNull:false
    },
     parent_number: {
        type:DataTypes.STRING,
        allowNull:false
    },
     image_url: {
        type:DataTypes.STRING,
        allowNull:false
    },
        leftAt: {
        type:DataTypes.DATE,
        allowNull:true,
        defaultValue:null
    },
     joinedAt: {
        type:DataTypes.DATE,
        allowNull:false,
        defaultValue:DataTypes.NOW
    }
},{
    tableName: "students",
    timestamps: true,
    sequelize
})

