'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
   
      await queryInterface.bulkInsert('Students', [
        { name: 'John Doe',     email: 'john.doe@gmail.com',     age: 27, isActive: true,  createdAt: new Date(), updatedAt: new Date() },
        { name: 'Jane Smith',   email: 'jane.smith@gmail.com',   age: 22, isActive: true,  createdAt: new Date(), updatedAt: new Date() },
        { name: 'Alice Brown',  email: 'alice.brown@gmail.com',  age: 25, isActive: false, createdAt: new Date(), updatedAt: new Date() },
        { name: 'Bob Johnson',  email: 'bob.johnson@gmail.com',  age: 30, isActive: true,  createdAt: new Date(), updatedAt: new Date() },
        { name: 'Charlie Lee',  email: 'charlie.lee@gmail.com',  age: 19, isActive: true,  createdAt: new Date(), updatedAt: new Date() }
      ]);
    
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Students', null, {});
  }
};
