from pathlib import Path
import json
root = Path(__file__).resolve().parent

def read(name):
    return (root / name).read_text(encoding="utf8")

data = json.loads(read("data/metrics.json"))
report = read("src/template.html").replace("__DATA__", json.dumps(data, ensure_ascii=False))
report = report.replace("</style>", read("src/feed.css") + "\n</style>")
report = report.replace("function render(){", read("src/landscape.js") + "\n" + read("src/feed.js") + "\nfunction render(){")
(root / "docs").mkdir(exist_ok=True)
(root / "docs/index.html").write_text(report + read("src/prototype.js"), encoding="utf8")
