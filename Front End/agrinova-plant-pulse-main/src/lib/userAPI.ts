// src/lib/userApi.ts

const API_BASE = "http://localhost:3000"; // make sure this matches your backend

// Helper to parse JSON safely & surface backend errors
async function handleResponse(res: Response) {
  const text = await res.text();

  let data: any = {};
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = { raw: text };
    }
  }

  if (!res.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `Request failed with status ${res.status}`;
    throw new Error(message);
  }

  return data;
}

/**
 * Create a user
 * POST /api/v1/users
 * req.body: { firstName, lastName, email, password }
 * Response example from spec:
 *  {
 *    "status": "success",
 *    "data": {
 *      "_id": "...",
 *      "firstName": "John",
 *      "lastName": "Doe",
 *      "email": "john.doe@example.com",
 *      "isDarkMode": false,
 *      "plants": [...]
 *    }
 *  }
 */
export async function createUser(body: {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}) {
  const res = await fetch(`${API_BASE}/api/v1/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  return handleResponse(res);
}

/**
 * Login user (your friend's bcrypt controller)
 * POST /api/v1/users/login
 * req.body: { email, password }
 * Response:
 *  { status: "success", message: "Login successful", id: "<userId>" }
 */
export async function loginUser(email: string, password: string) {
  const res = await fetch(`${API_BASE}/api/v1/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  return handleResponse(res);
}

/**
 * Get ALL users
 * GET /api/v1/users
 * Response:
 *  {
 *    "status": "success",
 *    "results": 1,
 *    "data": [ { ...user } ]
 *  }
 */
export async function getAllUsers() {
  const res = await fetch(`${API_BASE}/api/v1/users`, {
    method: "GET",
  });

  return handleResponse(res);
}

/**
 * Get ONE user by id
 * GET /api/v1/users/:id
 * Response:
 *  {
 *    "status": "success",
 *    "data": { ...user }
 *  }
 */
export async function getUser(id: string) {
  const res = await fetch(`${API_BASE}/api/v1/users/${id}`, {
    method: "GET",
  });

  return handleResponse(res);
}

/**
 * Update ONE user by id
 * PUT /api/v1/users/:id
 * body can include: firstName, lastName, email, isDarkMode, password
 * Response:
 *  {
 *    "status": "success",
 *    "data": { ...updatedUser }
 *  }
 */
export async function updateUser(
  id: string,
  body: Partial<{
    firstName: string;
    lastName: string;
    email: string;
    isDarkMode: boolean;
    password: string;
  }>
) {
  const res = await fetch(`${API_BASE}/api/v1/users/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  return handleResponse(res);
}

/**
 * Delete ONE user by id
 * DELETE /api/v1/users/:id
 * Response:
 *  {
 *    "status": "success",
 *    "message": "User deleted successfully"
 *  }
 */
export async function deleteUser(id: string) {
  const res = await fetch(`${API_BASE}/api/v1/users/${id}`, {
    method: "DELETE",
  });

  return handleResponse(res);
}
