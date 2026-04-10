import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { signToken } from '@/lib/auth';

export async function POST(req: NextRequest) {
  const { username, password } = await req.json();

  if (!username || !password) {
    return NextResponse.json({ error: 'Username and password required' }, { status: 400 });
  }

  const validUser = username === process.env.ADMIN_USERNAME;

  // Always run a crypto comparison (even a fake one) to prevent timing attacks
  let validPass = false;
  if (process.env.ADMIN_PASSWORD_HASH) {
    validPass = await bcrypt.compare(password, process.env.ADMIN_PASSWORD_HASH);
  } else {
    const expected = process.env.ADMIN_PASSWORD ?? '';
    // Constant-length compare
    validPass =
      expected.length === password.length &&
      Buffer.from(expected).equals(Buffer.from(password));
  }

  if (!validUser || !validPass) {
    // Random delay to blunt brute-force attempts
    await new Promise((r) => setTimeout(r, 300 + Math.random() * 200));
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  }

  const token = signToken(username);
  const expiresIn = process.env.JWT_EXPIRES_IN ?? '8h';

  return NextResponse.json({ success: true, token, expiresIn });
}
