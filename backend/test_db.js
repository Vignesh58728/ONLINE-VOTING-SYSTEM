const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const test = async () => {
   try {
      console.log('Connecting to Mongo...');
      await mongoose.connect(process.env.MONGO_URI);
      console.log('Connected.');

      const userSchema = new mongoose.Schema({ name: String });
      const User = mongoose.model('TestUser', userSchema);

      console.log('Creating user...');
      const user = await User.create({ name: 'Test' });
      console.log('User created:', user);

      await mongoose.disconnect();
      console.log('Done.');
   } catch (err) {
      console.error('Error:', err);
   }
};

test();
