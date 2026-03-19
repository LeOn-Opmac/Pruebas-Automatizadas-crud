import { jest } from '@jest/globals';
import request from "supertest";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import app from "../app.js";

jest.setTimeout(30000);

let mongoServer;
let productoId;

beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    await mongoose.connect(uri);
});

afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
});

describe("CRUD Productos", () => {

    test("POST /api/productos - crear producto", async () => {
        const res = await request(app)
            .post("/api/productos")
            .send({
                codigo: 1,
                nombre: "Zapatos",
                precio: 200000,
                categoria: "Calzado"
            });

        expect(res.statusCode).toBe(201);
        expect(res.body.nombre).toBe("Zapatos");

        productoId = res.body._id;
    });

    test("GET /api/productos - obtener todos", async () => {
        const res = await request(app)
            .get("/api/productos");

        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
    });

    test("GET /api/productos/:id - obtener uno", async () => {
        const res = await request(app)
            .get(`/api/productos/${productoId}`);

        expect(res.statusCode).toBe(200);
        expect(res.body._id).toBe(productoId);
    });

    test("PUT /api/productos/:id - actualizar", async () => {
        const res = await request(app)
            .put(`/api/productos/${productoId}`)
            .send({ precio: 250000 });

        expect(res.statusCode).toBe(200);
        expect(res.body.producto.precio).toBe(250000);
    });

    test("DELETE /api/productos/:id - eliminar", async () => {
        const res = await request(app)
            .delete(`/api/productos/${productoId}`);

        expect(res.statusCode).toBe(200);
    });

});