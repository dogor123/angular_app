const { sql, getPool } = require("../config/db");

const getPersonas = async (req, res) => {
    try {
        const pool = getPool();
        const result = await pool.request().query("SELECT * FROM Personas");
        res.json(result.recordset);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener personas", error: error.message });
    }
};

const createPersona = async (req, res) => {
    const { nombre, correo, telefono } = req.body;

    if (!nombre) {
        return res.status(400).json({ message: "El nombre es requerido." });
    }

    try {
        const pool = getPool();
        const result = await pool.request()
            .input("nombre", sql.NVarChar, nombre)
            .input("correo", sql.NVarChar, correo || null)
            .input("telefono", sql.NVarChar, telefono || null)
            .query(`INSERT INTO Personas (nombre, correo, telefono)
              VALUES (@nombre, @correo, @telefono);
              SELECT SCOPE_IDENTITY() AS id;`);

        res.status(201).json({ id: result.recordset[0].id });
    } catch (error) {
        console.error("ERROR CREATE:", error.message);
        res.status(500).json({ message: "Error al crear persona", error: error.message });
    }
};

const updatePersona = async (req, res) => {
    const id = parseInt(req.params.id, 10);
    const { nombre, correo, telefono } = req.body;

    if (isNaN(id) || !nombre) {
        return res.status(400).json({ message: "ID válido y nombre son requeridos." });
    }

    try {
        const pool = getPool();
        await pool.request()
            .input("id", sql.Int, id)
            .input("nombre", sql.NVarChar, nombre)
            .input("correo", sql.NVarChar, correo || null)
            .input("telefono", sql.NVarChar, telefono || null)
            .query(`UPDATE Personas
              SET nombre = @nombre, correo = @correo, telefono = @telefono
              WHERE id = @id`);

        res.json({ id });
    } catch (error) {
        console.error("ERROR UPDATE:", error.message);
        res.status(500).json({ message: "Error al actualizar persona", error: error.message });
    }
};

const deletePersona = async (req, res) => {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id)) {
        return res.status(400).json({ message: "ID válido es requerido." });
    }

    try {
        const pool = getPool();
        await pool.request()
            .input("id", sql.Int, id)
            .query("DELETE FROM Personas WHERE id = @id");

        res.status(204).end();
    } catch (error) {
        console.error("ERROR DELETE:", error.message);
        res.status(500).json({ message: "Error al eliminar persona", error: error.message });
    }
};

module.exports = { getPersonas, createPersona, updatePersona, deletePersona };