const sequelize = require('./config/database');
const Task = require('./models/Task');

async function run() {
  try {
    // 1. Test database connection
    await sequelize.authenticate();
    console.log('✅ Connected to PostgreSQL database successfully.');

    // 2. Sync models with database
    await sequelize.sync({ alter: true });
    console.log('✅ Task model synchronized with database.');

    // 3. Create operations
    console.log('\n--- Creating Tasks ---');
    const task1 = await Task.create({
      title: 'Set up PostgreSQL database',
      description: 'Install PostgreSQL locally and create task_manager_db.',
      status: 'completed',
    });
    console.log('Created Task 1:', task1.toJSON());

    const task2 = await Task.create({
      title: 'Connect Sequelize in Node.js',
      description: 'Configure Sequelize instance, define Task model, and run CRUD operations.',
      status: 'in-progress',
    });
    console.log('Created Task 2:', task2.toJSON());

    // 4. Fetch operations
    console.log('\n--- Fetching All Tasks ---');
    const allTasks = await Task.findAll();
    console.log(JSON.stringify(allTasks, null, 2));

    console.log('\n--- Fetching Single Task by Primary Key ---');
    const singleTask = await Task.findByPk(task1.id);
    console.log(singleTask ? singleTask.toJSON() : 'Task not found');
  } catch (error) {
    console.error('❌ Database error:', error);
  } finally {
    await sequelize.close();
    console.log('\n🔒 Database connection closed.');
  }
}

run();
