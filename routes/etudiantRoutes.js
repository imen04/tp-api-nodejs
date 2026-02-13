// Importer Express et créer un routeur
const express = require('express');
const router = express.Router();

// Importer toutes les fonctions du contrôleur
const {
    getAllEtudiants,
    getEtudiantById,
    createEtudiant,
    updateEtudiant,
    deleteEtudiant,
    getEtudiantsByFiliere,
    searchEtudiants,
    getEtudiantsDesactives
} = require('../controllers/etudiantController');

// ============================================
// DÉFINITION DES ROUTES
// ============================================

// 🔍 Recherche par nom ou prénom
// GET /api/etudiants/search?q=ahmed
router.get('/search', searchEtudiants);

// 🗑️ Étudiants désactivés (soft delete)
// GET /api/etudiants/desactives
router.get('/desactives', getEtudiantsDesactives);

// 📋 Liste des étudiants (actifs seulement)
// POST → Créer un étudiant
router.route('/')
    .get(getAllEtudiants)
    .post(createEtudiant);

// 🎓 Filtrer par filière
// GET /api/etudiants/filiere/:filiere
router.get('/filiere/:filiere', getEtudiantsByFiliere);

// 📌 Étudiant par ID
// GET    → Détails
// PUT    → Modifier
// DELETE → Soft delete
router.route('/:id')
    .get(getEtudiantById)
    .put(updateEtudiant)
    .delete(deleteEtudiant);

// Exporter le routeur
module.exports = router;
