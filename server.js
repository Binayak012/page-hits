const express = require("express");
const Datastore = require("nedb-promises");

const app = express();
const PORT = process.env.PORT || 3000;

const db = Datastore.create({
  filename: "hits.db",
  autoload: true,
});

app.get("/hits/:page", async (req, res) => {
  const page = req.params.page;

  if (!["home", "page1", "page2"].includes(page)) {
    return res.status(404).send("No such page");
  }

  let doc = await db.findOne({ page });

  if (!doc) {
    doc = await db.insert({ page, hits: 1 });
  } else {
    doc = await db.update(
      { page },
      { $set: { hits: doc.hits + 1 } },
      { returnUpdatedDocs: true }
    );

    if (Array.isArray(doc)) {
      doc = doc[1];
    }
  }

  res.send(String(doc.hits));
});

app.use(express.static("public"));

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});