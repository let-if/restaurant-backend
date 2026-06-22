const express = require("express");

const router = express.Router();

const upload =
 require("../middleware/uploadMiddleware");

const verifyToken =
 require("../middleware/authMiddleware");

const {
 login,
 addFood,
 getAllFoods,
 updateFood,
 deleteFood
}
=
require("../controllers/adminController");
router.post(
 "/login",
 login
);

// router.get(
//  "/foods",
//  verifyToken,
//  getAllFoods
// );
router.get(
 "/foods",
 getAllFoods
);

router.post(
 "/foods",
 verifyToken,
 upload.single("image"),
 addFood
);

router.put(
 "/foods/:id",
 verifyToken,
 updateFood
);

// router.delete(
//  "/foods/:id",
//  verifyToken,
//  deleteFood
// );
router.delete(
  "/foods/:id",
  deleteFood
);
module.exports = router;