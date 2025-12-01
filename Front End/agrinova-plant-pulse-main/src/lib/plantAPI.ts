// src/lib/plantApi.ts

const API_BASE = "http://localhost:3000"; // same backend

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
 * Create a Plant
 * POST /api/v1/plants
 * req.body:
 *  name, type, ph, humidity, Nitrogen, Phosphorus, Potassium, userId
 *
 * Response example:
 * {
 *   "status": "success",
 *   "data": {
 *     "name": "Tomato Plant",
 *     "type": "Tomato",
 *     "ph": 6.5,
 *     "humidity": 65,
 *     "Nitrogen": 150,
 *     "Phosphorus": 100,
 *     "Potassium": 200,
 *     "userId": "691463ca52a772c56d4a687b",
 *     "_id": "692c041e4e6364b545256f92",
 *     "__v": 0
 *   }
 * }
 */
export async function createPlant(body: {
  name: string;
  type: string;
  ph: number;
  humidity: number;
  Nitrogen: number;
  Phosphorus: number;
  Potassium: number;
  userId: string;
}) {
  const res = await fetch(`${API_BASE}/api/v1/plants`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  return handleResponse(res);
}

/**
 * Get ALL plants
 * GET /api/v1/plants
 * Response example:
 * {
 *   "status": "success",
 *   "results": 2,
 *   "data": [ { ...plant }, { ...plant } ]
 * }
 */
export async function getAllPlants() {
  const res = await fetch(`${API_BASE}/api/v1/plants`, {
    method: "GET",
  });

  return handleResponse(res);
}

/**
 * Get ONE plant by id
 * GET /api/v1/plants/:id
 * Response:
 * {
 *   "status": "success",
 *   "data": { ...plant }
 * }
 */
export async function getPlant(id: string) {
  const res = await fetch(`${API_BASE}/api/v1/plants/${id}`, {
    method: "GET",
  });

  return handleResponse(res);
}

/**
 * Update ONE plant by id
 * PUT /api/v1/plants/:id
 * body can be: name, type, ph, humidity, Nitrogen, Phosphorus, Potassium, userId
 * Response:
 * {
 *   "status": "success",
 *   "data": { ...updatedPlant }
 * }
 */
export async function updatePlant(
  id: string,
  body: Partial<{
    name: string;
    type: string;
    ph: number;
    humidity: number;
    Nitrogen: number;
    Phosphorus: number;
    Potassium: number;
    userId: string;
  }>
) {
  const res = await fetch(`${API_BASE}/api/v1/plants/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  return handleResponse(res);
}

/**
 * Delete ONE plant by id
 * DELETE /api/v1/plants/:id
 * Response:
 * {
 *   "status": "success",
 *   "message": "Plant deleted successfully"
 * }
 */
export async function deletePlant(id: string) {
  const res = await fetch(`${API_BASE}/api/v1/plants/${id}`, {
    method: "DELETE",
  });

  return handleResponse(res);
}

 export async function getPlantsByUser(userId: string) {
  const res = await fetch(
    `${API_BASE}/api/v1/plants?userId=${encodeURIComponent(userId)}`,
    { method: "GET" }
  );

  return handleResponse(res);
}

/**
 * Detect Disease
 * POST /api/v1/plant-disease-detection
 * req.body: form-data with field name "img"
 * Response example:
 * {
 *   "prediction": "['Tomato with Leaf Mold (94.0%)', ...]",
 *   "advice": "Disease detected: Tomato with Leaf Mold. Apply targeted treatment."
 * }
 */
export async function detectPlantDisease(file: File) {
  const formData = new FormData();
  formData.append("img", file); // VERY IMPORTANT: field name must be "img"

  const res = await fetch(`${API_BASE}/api/v1/plant-disease-detection`, {
    method: "POST",
    body: formData,
  });

 


  return handleResponse(res);
}
