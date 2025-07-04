"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("users", {
      // 'users' is the table name
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.DataTypes.INTEGER,
      },
      email: {
        type: Sequelize.DataTypes.STRING(255),
        allowNull: false,
        unique: true,
      },
      password_hash: {
        // Matches 'passwordHash' in model due to underscored: true
        type: Sequelize.DataTypes.STRING(255),
        allowNull: false,
      },
      company_id: {
        // Matches 'companyId' in model due to underscored: true
        type: Sequelize.DataTypes.INTEGER,
        allowNull: true, // Allow null initially, users might not have a company right away
        // For foreign key, add it here once 'companies' table exists:
        // references: {
        //   model: 'companies',
        //   key: 'id',
        // },
        // onDelete: 'SET NULL',
      },
      created_at: {
        // Matches 'createdAt'
        allowNull: false,
        type: Sequelize.DataTypes.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
      updated_at: {
        // Matches 'updatedAt'
        allowNull: false,
        type: Sequelize.DataTypes.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("users");
  },
};
