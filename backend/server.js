const path = require("path");
const express = require("express");
const { getPermission } = require("./permissionService");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "frontend")));

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/students/:id/permission", (req, res) => {
  const { id } = req.params;
  const permission = getPermission(id);

  if (!permission.ok) {
    return res.status(400).json({
      student_id: id,
      error: permission.error,
      message: permission.message
    });
  }

  return res.status(200).json(permission.result);
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

module.exports = app;
