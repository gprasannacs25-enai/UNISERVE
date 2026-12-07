require('dotenv').config();
const mongoose = require('mongoose');
let bcrypt;
try { bcrypt = require('bcryptjs'); } catch { bcrypt = require('bcrypt'); }

const [target, newPassword] = process.argv.slice(2);

async function main() {
  if (!target || !newPassword || newPassword.length < 8) {
    return console.log('Usage: node changepass.js <email or role> <password of 8+ characters>');
  }
  await mongoose.connect(process.env.MONGO_URI);
  // an email changes one user; a role such as "student" changes all with that role
  const filter = target.includes('@') ? { email: target } : { role: target };
  const result = await mongoose.connection.collection('users').updateMany(filter,
    { $set: { password: await bcrypt.hash(newPassword, 10), updatedAt: new Date() } });
  console.log(`Matched: ${result.matchedCount}, Changed: ${result.modifiedCount}`);
}

main()
  .catch(err => { console.error(err.message); process.exitCode = 1; })
  .finally(() => mongoose.disconnect());
