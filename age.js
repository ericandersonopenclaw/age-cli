#!/usr/bin/env node

// age - Calculate age from birthdate
// Usage: age <YYYY-MM-DD>

const args = process.argv.slice(2);

if (!args[0] || args.includes('--help')) {
  console.log(`age 🎂 - Calculate age

Usage: age <YYYY-MM-DD>

Examples:
  age 1990-05-15
  age 2000-01-01
`);
  process.exit(0);
}

const birthDate = new Date(args[0]);
const today = new Date();

if (isNaN(birthDate.getTime())) {
  console.log('Invalid date format. Use YYYY-MM-DD');
  process.exit(1);
}

let years = today.getFullYear() - birthDate.getFullYear();
const m = today.getMonth() - birthDate.getMonth();

if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
  years--;
}

console.log(`\n🎂 ${args[0]} → ${years} years old\n`);