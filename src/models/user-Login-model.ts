import { DataTypes, Model } from "sequelize";
import { sequelize } from "../plugins/sequelize";

class userLoginModel extends Model {
    userPassword: string | undefined;
    userId: any;
    userEmail: any;
    userName: any;
}

userLoginModel.init({
    userId: {
        type: DataTypes.UUID, 
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    userEmail: {
        type: DataTypes.STRING,
        allowNull: false
    },
    userPassword: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
    sequelize,
});

export default userLoginModel;
