import { DataTypes, Model } from "sequelize";
import { sequelize } from "../plugins/sequelize";

class userRegisterModel extends Model {
    userId: any;
    userPassword: string | undefined;
    userEmail: any;
    userName: any;
    user_cartItems: any;
}

userRegisterModel.init({
    userId: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    userName: {
        type: DataTypes.STRING,
        allowNull: false
    },
    userEmail: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    userPassword: {
        type: DataTypes.STRING,
        allowNull: false
    },
    modified_on: {
        type: DataTypes.DATE,
        allowNull: true
    },
    created_on: {
        type: DataTypes.DOUBLE,
        allowNull: true,
    },
    is_enabled: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
    },
    is_deleted: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    }
}, {
    sequelize,
    tableName: "users"
}
);

export default userRegisterModel;
