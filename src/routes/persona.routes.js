const express = require("express");
const router = express.Router();
const {
    getPersonas,
    createPersona,
    updatePersona,
    deletePersona,
} = require("../controllers/persona.controller");

router.get("/", getPersonas);
router.post("/", createPersona);
router.put("/:id", updatePersona);
router.delete("/:id", deletePersona);

module.exports = router;