import bcrypt from "bcryptjs";

const users = [
  ["ivan@example.com", "Ivan123!"],
  ["maria@example.com", "Maria123!"],
  ["admin1@example.com", "Admin1!"],
  ["admin2@example.com", "Admin2!"],
];

for (const [email, pass] of users) {
  const h = await bcrypt.hash(pass, 10);
  const ok = await bcrypt.compare(pass, h);
  console.log(`-- ${email} / ${pass} (compare: ${ok})`);
  console.log(`UPDATE users SET password_hash = '${h}' WHERE email = '${email}';`);
  console.log("");
}