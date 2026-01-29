import { DataTypes } from "sequelize";
import { connection } from "../database/database.js";


const Resposta = connection.define("respostas",{
    corpo: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    perguntaId: {
        type: DataTypes.INTEGER,
        allowNull: false

    }
})
export default Resposta