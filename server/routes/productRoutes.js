const express = require("express");
const multer = require("multer");
const router = express.Router();
const { getProducts, createProduct, updateProduct, deleteProduct ,getProductById} = require("../controllers/productController");

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

router.get("/", getProducts);
router.post("/", upload.single("image"), createProduct);
router.put("/:id", upload.single("image"), updateProduct);
router.delete("/:id", deleteProduct);
router.get("/:id", getProductById);
module.exports = router;
