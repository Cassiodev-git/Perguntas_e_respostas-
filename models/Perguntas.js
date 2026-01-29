import { DataTypes } from "sequelize";
import { connection } from "../database/database.js";

const Perguntas = connection.define("perguntas", {
    titulo: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    descricao: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
});


export default Perguntas;
