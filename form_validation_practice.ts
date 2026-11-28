export interface SignupInput {
  email: string;
  password: string;
  age: number;
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

export function validateSignup(input: SignupInput): ValidationResult {
  const errors: string[] = [];
  const trimmedEmail = input.email.trim();

  if (!trimmedEmail) {
    errors.push("Email is required.");
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.push("Email format is invalid.");
  }

  if (input.password.length < 8) {
    errors.push("Password must be at least 8 characters.");
  }

  if (!Number.isFinite(input.age) || !Number.isInteger(input.age)) {
    errors.push("Age must be a whole number.");
  } else if (input.age < 18 || input.age > 120) {
    errors.push("Age must be between 18 and 120.");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

// --- Verification & Edge-Case Checks ---
const checks: { name: string; input: SignupInput; expectValid: boolean }[] = [
  {
    name: "Valid user at lower age boundary (18)",
    input: { email: "luc@example.com", password: "StrongPassword1", age: 18 },
    expectValid: true,
  },
  {
    name: "Short password (under 8 chars)",
    input: { email: "luc@example.com", password: "short", age: 22 },
    expectValid: false,
  },
  {
    name: "Underage user (17)",
    input: { email: "luc@example.com", password: "StrongPassword1", age: 17 },
    expectValid: false,
  },
  {
    name: "Age above upper boundary (121)",
    input: { email: "luc@example.com", password: "StrongPassword1", age: 121 },
    expectValid: false,
  },
  {
    name: "Blank email & whitespace-only check",
    input: { email: "   ", password: "StrongPassword1", age: 25 },
    expectValid: false,
  },
];

let failures = 0;

for (const check of checks) {
  const result = validateSignup(check.input);
  const passed = result.valid === check.expectValid;
  if (!passed) {
    failures += 1;
    console.error(`FAIL: ${check.name}`, { result });
  } else {
    console.log(`PASS: ${check.name}`, result);
  }
}

if (failures > 0) {
  throw new Error(`${failures} validation check(s) failed.`);
}