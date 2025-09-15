const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const User = require("./User");

const PasswordToken = sequelize.define("PasswordToken", {
    token: {
        type: DataTypes.STRING,
        allowNull: false
    },
    type: {
        type: DataTypes.ENUM("RESET", "EMAIL_OTP"),
        defaultValue: "RESET"
    },
    expires_at: {
        type: DataTypes.DATE,
        allowNull: false
    },
    used: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
}, {
    tableName: "password_tokens",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: false
});

// Quan hệ: Mỗi token thuộc về một user
PasswordToken.belongsTo(User, { foreignKey: "user_id", onDelete: "CASCADE" });

module.exports = PasswordToken;
