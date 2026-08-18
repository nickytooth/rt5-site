import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const DIR = "public/members";
const translit = {
  "Емил Лазаров": "emil-lazarov",
  "Димитър Венков": "dimitar-venkov",
  "Георги Пейчинов": "georgi-peychinov",
  "Добрин Добрев": "dobrin-dobrev",
  "Димитър Василев": "dimitar-vasilev",
  "Алекс Пейчев": "alex-peychev",
  "Джунейт Вахид": "juneyt-vahid",
  "Иван Куртлаков": "ivan-kurtlakov",
  "Ивелин Христов": "ivelin-hristov",
  "Красен Попов": "krasen-popov",
  "Михаил Желязков": "mihail-zhelyazkov",
  "Николай Георгиев": "nikolay-georgiev",
  "Николай Димитров": "nikolay-dimitrov",
  "Христиан Каназирев": "hristian-kanazirev",
  "Емилиан Диков": "emilian-dikov",
  "Искрен Георгиев": "iskren-georgiev",
  "Красимир Тодоров": "krasimir-todorov",
  "Николай Балачев": "nikolay-balachev",
  "Радослав Кичуков": "radoslav-kichukov",
};

const files = fs.readdirSync(DIR).filter((f) => /\.(png|jpe?g)$/i.test(f));
for (const file of files) {
  const base = file.replace(/\.(png|jpe?g)$/i, "");
  const name = base.split(" - ")[0].trim();
  const slug = translit[name];
  if (!slug) {
    console.log("SKIP (no map):", file, "=>", name);
    continue;
  }
  const src = path.join(DIR, file);
  const out = path.join(DIR, `${slug}.jpg`);
  const buf = await sharp(src)
    .rotate()
    .resize(1000, 1250, { fit: "cover", position: "top" })
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();
  fs.writeFileSync(out, buf);
  fs.unlinkSync(src);
  console.log("ok", name, "->", `${slug}.jpg`);
}
