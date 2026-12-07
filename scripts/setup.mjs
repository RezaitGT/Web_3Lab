import { randomBytes, scryptSync } from 'node:crypto';
import { writeFileSync, existsSync } from 'node:fs';
if (existsSync('.env.local')) {
  console.error('Файл .env.local уже существует. Текущие настройки сохранены.');
  process.exit(1);
}
const settings = ['AUTH_URL=http://localhost:3000','AUTH_SECRET=' + randomBytes(48).toString('base64url')];
const logins = [];
for (const name of ['user','admin']) {
  const password = randomBytes(12).toString('base64url');
  const salt = randomBytes(16).toString('hex');
  const hash = scryptSync(password, salt, 64).toString('hex');
  settings.push(name.toUpperCase() + '_HASH=' + salt + '.' + hash);
  logins.push(name + '   ' + password);
}
writeFileSync('.env.local',settings.join('\n')+'\n',{flag:'wx',mode:0o600});
console.log('Сохраните логины и пароли для демонстрации:\n'+logins.join('\n'));

