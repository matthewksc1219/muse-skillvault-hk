#!/usr/bin/env python3
"""AgentVault HK daily scanner (技能寶庫 SkillVault zone).

Reads ONLY metadata: upstream JSON indexes, GitHub repo trees, and the
YAML frontmatter (name/description) at the top of SKILL.md files.
Never downloads or executes third-party scripts. Never installs anything.
On HTTP 429 / rate-limit for a source: stop that source, record it, move on.
Output: data/skills.json, data/meta.json, data/history.json
"""
import json, re, sys, time, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
HKT = timezone(timedelta(hours=8))
UA = {"User-Agent": "AgentVaultHK-scanner/1.4 (metadata only)"}
CAUTION = ["api key", "apikey", "password", "credential", "secret token",
           "private key", "shell command", "execute code", "run scripts",
           "install script", "download and run", "bypass", "scraping",
           "payment", "trading", "wallet", "delete files", "sudo"]
CAT_KEYWORDS = [
    ("security", ["security", "owasp", "vulnerab", "pentest", "threat"]),
    ("video", ["video", "ffmpeg", "subtitle", "animation", "film"]),
    ("education", ["education", "tutor", "exam", "learning", "teach", "student", "sen "]),
    ("media-news", ["news", "journal", "media", "broadcast"]),
    ("web-development", ["web", "frontend", "react", "css", "html", "ui/", "ux"]),
    ("development", ["code", "api", "database", "git", "devops", "programming", "software"]),
    ("ai-research", ["llm", "agent", "rag", "machine learning", "model", "prompt"]),
    ("business-marketing", ["marketing", "seo", "sales", "business", "brand"]),
    ("productivity", ["productivity", "notes", "task", "calendar", "email", "document"]),
    ("scientific", ["science", "research", "data analysis", "statistics", "bio"]),
    ("creative-design", ["design", "illustration", "typography", "creative"]),
    ("everyday-assistant", ["travel", "meal", "habit", "daily", "personal"]),
]

def fetch(url, max_bytes=8_000_000, range_bytes=None):
    headers = dict(UA)
    if range_bytes:
        headers["Range"] = f"bytes=0-{range_bytes-1}"
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read(max_bytes)

def infer_category(name, desc, path=""):
    text = f"{name} {desc} {path}".lower()
    for cat, kws in CAT_KEYWORDS:
        if any(k in text for k in kws):
            return cat
    return "utilities"

def safety_flags(name, desc, review, installed):
    text = f"{name} {desc}".lower()
    hits = [k for k in CAUTION if k in text]
    if installed:
        level = "installed-local"
    elif hits:
        level = "caution-keywords"
    elif review in ("source-curated", "source-claimed-scanned"):
        level = review
    else:
        level = "not-deep-checked"
    return level, hits[:4]

def norm_name(n):
    return re.sub(r"[^a-z0-9]+", "-", (n or "").lower()).strip("-")

# v1.4 three-axis classification: platforms[] / format / compatibility / kind.
# Judged from source, path and frontmatter only. Unknown stays "unverified";
# sharing the SKILL.md format never proves every platform can run a skill.
SOURCE_CLASS = {
    "local-installed": (["muse", "universal"], "skill-md", "native", "skill"),
    "awesome-muse-originals": (["muse", "universal"], "skill-md", "universal", "skill"),
    "awesome-muse-imports": (["universal"], "skill-md", "unverified", "skill"),
    "anthropics-skills": (["claude", "universal"], "skill-md", "native", "skill"),
    "vercel-agent-skills": (["vercel", "universal"], "skill-md", "universal", "skill"),
    "openai-skills": (["codex", "universal"], "skill-md", "native", "skill"),
    "microsoft-skills": (["microsoft", "copilot", "universal"], "skill-md", "native", "skill"),
    "gemini-skills": (["gemini", "universal"], "skill-md", "native", "skill"),
    "huggingface-skills": (["huggingface", "universal"], "skill-md", "universal", "skill"),
    "claude-code-templates": (["claude"], "skill-md", "native", "skill"),
    "harshsinghmp-skills": (["universal"], "skill-md", "unverified", "skill"),
    "voltagent-awesome": (["universal", "claude", "codex", "gemini", "cursor",
                           "copilot", "opencode", "windsurf"], "skill-md", "universal", "skill"),
    "github-awesome-copilot": (["copilot", "universal"], "skill-md", "native", "skill"),
    "awesome-cursorrules": (["cursor"], "cursor-rules", "native", "rule"),
    "mcp-registry": (["universal", "claude", "cursor", "copilot", "gemini",
                      "windsurf", "opencode"], "mcp-server", "unverified", "mcp"),
    "mcp-reference": (["universal", "claude", "cursor", "copilot", "gemini",
                       "windsurf", "opencode"], "mcp-server", "native", "mcp"),
}
FORMAT_BY_SUFFIX = [(".instructions.md", "copilot-instructions", "instruction"),
                    (".mdc", "cursor-rules", "rule"),
                    ("skill.md", "skill-md", "skill"),
                    ("agents.md", "agents-md", "instruction"),
                    ("gemini.md", "gemini-md", "instruction"),
                    ("claude.md", "claude-md", "instruction")]

def classify(item, source_id):
    platforms, fmt, compat, kind = SOURCE_CLASS.get(
        source_id, (["universal"], "skill-md", "unverified", "skill"))
    path = (item.get("path") or "").lower()
    for suffix, f, k in FORMAT_BY_SUFFIX:
        if path.endswith(suffix):
            fmt, kind = f, k
            break
    if fmt == "copilot-instructions":
        platforms, compat = ["copilot"], "native"
    elif fmt == "cursor-rules":
        platforms, compat = ["cursor"], "native"
    elif fmt == "agents-md":
        platforms, compat = ["universal", "codex", "cursor", "copilot", "windsurf"], "universal"
    elif fmt == "gemini-md":
        platforms, compat = ["gemini"], "native"
    elif fmt == "claude-md":
        platforms, compat = ["claude"], "native"
    # A declared frontmatter compatibility note is evidence, not proof:
    # keep the source-based grade, just record the note.
    item["platforms"] = list(platforms)
    item["format"] = fmt
    item["compatibility"] = compat
    item["kind"] = kind
    return item

def scan_json_source(src):
    raw = json.loads(fetch(src["url"]))
    items = raw if isinstance(raw, list) else raw.get("skills", [])
    out = []
    for it in items:
        if not isinstance(it, dict) or not it.get("name"):
            continue
        out.append({
            "name": str(it["name"]).strip(),
            "description": str(it.get("description", "")).strip()[:600],
            "category": str(it.get("category") or infer_category(it["name"], it.get("description", ""))),
            "source": src["id"], "repo": src["repo"],
            "author": str(it.get("author") or it.get("source_repo") or src["repo"].split("/")[0]),
            "license": str(it.get("license") or "See source"),
            "url": str(it.get("github_url") or it.get("url") or f"https://github.com/{src['repo']}"),
            "path": str(it.get("path", "")),
        })
    return out

def parse_frontmatter(text):
    m = re.match(r"---\s*\n(.*?)\n---", text, re.S)
    if not m:
        return {}
    fm, key = {}, None
    for line in m.group(1).splitlines():
        mm = re.match(r"^(\w[\w-]*):\s*(.*)$", line)
        if mm:
            key = mm.group(1)
            fm[key] = mm.group(2).strip().strip('"').strip("'")
        elif key and line.startswith((" ", "\t")):
            fm[key] = (fm[key] + " " + line.strip()).strip()
    return fm

def scan_tree_source(src):
    repo = src["repo"]
    info = json.loads(fetch(f"https://api.github.com/repos/{repo}"))
    branch = info.get("default_branch", "main")
    lic = ((info.get("license") or {}).get("spdx_id")) or "See source"
    tree = json.loads(fetch(
        f"https://api.github.com/repos/{repo}/git/trees/{branch}?recursive=1"))
    suffixes = tuple(src.get("patterns") or ["skill.md"])
    paths = [t["path"] for t in tree.get("tree", [])
             if t.get("type") == "blob" and t["path"].lower().endswith(suffixes)
             and not t["path"].lower().startswith("docs/")]
    truncated = bool(tree.get("truncated"))

    def one(path):
        url = f"https://raw.githubusercontent.com/{repo}/{branch}/{path}"
        try:
            text = fetch(url, max_bytes=8192, range_bytes=8192).decode("utf-8", "replace")
        except Exception:
            text = ""
        fm = parse_frontmatter(text)
        folder = path.rsplit("/", 2)[-2] if "/" in path else path
        base = path.rsplit("/", 1)[-1]
        stem = re.sub(r"\.(instructions\.md|mdc|md)$", "", base, flags=re.I)
        name = fm.get("name") or (stem if base.lower() != "skill.md" else folder)
        desc = fm.get("description", "")
        return {
            "name": name.strip(), "description": desc.strip()[:600],
            "category": fm.get("category") or infer_category(name, desc, path),
            "source": src["id"], "repo": repo, "author": repo.split("/")[0],
            "license": lic,
            "url": f"https://github.com/{repo}/blob/{branch}/" + path,
            "path": path,
            "compat_note": (fm.get("compatibility") or "")[:200],
        }
    with ThreadPoolExecutor(max_workers=12) as ex:
        out = list(ex.map(one, paths))
    return out, {"branch": branch, "license": lic, "tree_truncated": truncated}


def scan_readme_list(src):
    """Curated README bullet list: - **[owner/name](url)** - description.
    Metadata only; the linked repos are never fetched or executed."""
    text = fetch(src["url"], max_bytes=2_000_000).decode("utf-8", "replace")
    out, seen = [], set()
    for name, url, desc in re.findall(
            r"^\s*[-*]\s+\*\*\[([^\]]+)\]\((https://github\.com/[^)]+)\)\*\*\s*[-–—]\s*(.+)$",
            text, re.M):
        desc = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", desc).strip()
        desc = re.sub(r"[*_`]", "", desc)[:600]
        key = norm_name(name)
        if key in seen:
            continue
        seen.add(key)
        out.append({"name": name.strip(), "description": desc,
                    "category": infer_category(name, desc),
                    "source": src["id"], "repo": src["repo"],
                    "author": name.split("/")[0] if "/" in name else src["repo"].split("/")[0],
                    "license": "See source", "url": url, "path": ""})
    if not out:
        raise ValueError("readme list parse found 0 entries")
    return out

def scan_mcp_registry(src):
    """Official MCP Registry API (metadata only). The registry holds many
    thousands of servers, so we catalogue the most recently published
    `limit` entries and say so in the source label; nothing is connected."""
    import urllib.parse
    limit = int(src.get("limit", 500))
    out, cursor = [], None
    while len(out) < limit:
        url = "https://registry.modelcontextprotocol.io/v0/servers?limit=100"
        if cursor:
            url += "&cursor=" + urllib.parse.quote(cursor)
        data = json.loads(fetch(url))
        for entry in data.get("servers", []):
            srv = entry.get("server") or {}
            meta = (entry.get("_meta") or {}).get(
                "io.modelcontextprotocol.registry/official") or {}
            if meta.get("isLatest") is False or not srv.get("name"):
                continue
            repo = (srv.get("repository") or {}).get("url") or srv.get("websiteUrl") or ""
            out.append({"name": srv.get("title") or srv["name"],
                        "description": (srv.get("description") or "")[:600],
                        "category": infer_category(srv.get("title") or srv["name"],
                                                   srv.get("description") or ""),
                        "source": src["id"], "repo": "registry.modelcontextprotocol.io",
                        "author": srv["name"].split("/")[0],
                        "license": "See source", "url": repo,
                        "path": srv["name"]})
        cursor = (data.get("metadata") or {}).get("nextCursor")
        if not cursor:
            break
    return out[:limit]

def scan_mcp_reference(src):
    """Official MCP reference servers: one entry per src/<name> folder."""
    repo = src["repo"]
    info = json.loads(fetch(f"https://api.github.com/repos/{repo}"))
    branch = info.get("default_branch", "main")
    tree = json.loads(fetch(
        f"https://api.github.com/repos/{repo}/git/trees/{branch}?recursive=1"))
    names = sorted({t["path"].split("/")[1] for t in tree.get("tree", [])
                    if t["path"].startswith("src/") and len(t["path"].split("/")) > 2})
    out = []
    for name in names:
        desc = ""
        try:
            text = fetch(f"https://raw.githubusercontent.com/{repo}/{branch}/src/{name}/README.md",
                         max_bytes=4096, range_bytes=4096).decode("utf-8", "replace")
            for line in text.splitlines():
                line = line.strip().strip("*_`")
                if line and not line.startswith(("#", "!", "[", "<", "|", "-")):
                    desc = line[:600]
                    break
        except Exception:
            pass
        out.append({"name": f"mcp-server-{name}", "description": desc,
                    "category": infer_category(name, desc),
                    "source": src["id"], "repo": repo, "author": "modelcontextprotocol",
                    "license": "See source",
                    "url": f"https://github.com/{repo}/tree/{branch}/src/{name}",
                    "path": f"src/{name}"})
    return out

def scan_local():
    base = Path.home() / "workspace" / "custom-skills"
    out = []
    if not base.exists():
        return out
    for d in sorted(base.iterdir()):
        f = d / "SKILL.md"
        if not f.is_file():
            continue
        fm = parse_frontmatter(f.read_text(encoding="utf-8", errors="replace")[:8192])
        out.append({
            "name": fm.get("name") or d.name,
            "description": (fm.get("description") or "")[:600],
            "category": infer_category(d.name, fm.get("description", "")),
            "source": "local-installed", "repo": "local",
            "author": "Kenny / Muse 本地版", "license": "Local",
            "url": "", "path": f"custom-skills/{d.name}",
        })
    return out

def main():
    today = datetime.now(HKT).strftime("%Y-%m-%d")
    registry = json.loads((ROOT / "scripts" / "sources.json").read_text())
    prev = {}
    prev_items = []
    for part in ("skills-1.json", "skills-2.json"):
        pf = DATA / part
        if pf.exists():
            try:
                prev_items += json.loads(pf.read_text()).get("skills", [])
            except Exception:
                pass
    if not prev_items and (DATA / "skills.json").exists():
        try:
            prev_items = json.loads((DATA / "skills.json").read_text()).get("skills", [])
        except Exception:
            prev_items = []
    for s in prev_items:
        prev[(s["source"], norm_name(s["name"]))] = s
    local = scan_local()
    local_names = {norm_name(s["name"]) for s in local}
    all_skills, source_status = [], []
    for s in local:
        classify(s, "local-installed")
        s["installed"] = True
        s["safety"], s["caution"] = safety_flags(s["name"], s["description"], "local", True)
        all_skills.append(s)
    source_status.append({"id": "local-installed", "label": "我哋已裝（本地自訂）",
                          "repo": "local", "count": len(local), "status": "ok",
                          "license": "Local", "review": "installed-local", "error": ""})
    for src in registry["sources"]:
        started = time.time()
        try:
            if src["kind"] == "json":
                items, extra = scan_json_source(src), {}
            elif src["kind"] == "readme-list":
                items, extra = scan_readme_list(src), {}
            elif src["kind"] == "mcp-registry":
                items, extra = scan_mcp_registry(src), {}
            elif src["kind"] == "mcp-reference":
                items, extra = scan_mcp_reference(src), {}
            else:
                items, extra = scan_tree_source(src)
            seen = set()
            kept = []
            for it in items:
                k = norm_name(it["name"])
                if k in seen:
                    continue
                seen.add(k)
                classify(it, src["id"])
                it["installed"] = k in local_names and it.get("kind") == "skill"
                it["safety"], it["caution"] = safety_flags(
                    it["name"], it["description"], src["review"], it["installed"])
                kept.append(it)
            all_skills.extend(kept)
            source_status.append({"id": src["id"], "label": src["label"], "repo": src["repo"],
                                  "count": len(kept), "status": "ok",
                                  "license": extra.get("license", "Per skill"),
                                  "review": src["review"], "error": "",
                                  "seconds": round(time.time() - started, 1)})
            print(f"OK {src['id']}: {len(kept)}")
        except Exception as e:
            if isinstance(e, urllib.error.HTTPError):
                msg = f"HTTP {e.code}" + (" rate-limited, stopped this source" if e.code in (403, 429) else "")
            else:
                msg = str(e)[:200]
            # A failed source is unknown, not empty: carry over its previous
            # entries so a rate limit never wipes the catalog or fakes removals.
            carried = [dict(s) for (sid, _), s in prev.items() if sid == src["id"]]
            for s in carried:
                s.pop("first_seen", None)
                classify(s, src["id"])  # backfill v1.4 fields on old data
                s["installed"] = (norm_name(s["name"]) in local_names
                                  and s.get("kind") == "skill")
                s["safety"], s["caution"] = safety_flags(
                    s["name"], s["description"], src["review"], s["installed"])
            all_skills.extend(carried)
            if carried:
                msg += f"; kept previous {len(carried)} entries"
            source_status.append({"id": src["id"], "label": src["label"], "repo": src["repo"],
                                  "count": len(carried), "status": "failed", "license": "—",
                                  "review": src["review"], "error": msg})
            print(f"FAIL {src['id']}: {msg}", file=sys.stderr)
    # first_seen + diff
    added = removed = 0
    current_keys = set()
    for s in all_skills:
        k = (s["source"], norm_name(s["name"]))
        current_keys.add(k)
        old = prev.get(k)
        s["first_seen"] = old.get("first_seen", today) if old else today
        if prev and not old:
            added += 1
    if prev:
        removed = len(set(prev) - current_keys)
    baseline = not prev
    cats, plats, fmts, kinds = {}, {}, {}, {}
    for s in all_skills:
        cats[s["category"]] = cats.get(s["category"], 0) + 1
        for pl in s.get("platforms", []):
            plats[pl] = plats.get(pl, 0) + 1
        fmts[s.get("format", "skill-md")] = fmts.get(s.get("format", "skill-md"), 0) + 1
        kinds[s.get("kind", "skill")] = kinds.get(s.get("kind", "skill"), 0) + 1
    meta = {
        "generated_at": datetime.now(HKT).isoformat(timespec="seconds"),
        "date": today, "baseline": baseline,
        "total": len(all_skills),
        "unique_names": len({norm_name(s["name"]) for s in all_skills}),
        "categories": dict(sorted(cats.items(), key=lambda x: -x[1])),
        "platforms": dict(sorted(plats.items(), key=lambda x: -x[1])),
        "formats": dict(sorted(fmts.items(), key=lambda x: -x[1])),
        "kinds": dict(sorted(kinds.items(), key=lambda x: -x[1])),
        "sources": source_status,
        "added_today": 0 if baseline else added,
        "removed_today": 0 if baseline else removed,
        "installed_count": len(local),
    }
    DATA.mkdir(exist_ok=True)
    # Split into two halves: a single file outgrew the GitHub snapshot
    # push size limit at ~7k entries. The site loads and merges both.
    half = (len(all_skills) + 1) // 2
    for i, chunk in enumerate((all_skills[:half], all_skills[half:]), 1):
        (DATA / f"skills-{i}.json").write_text(json.dumps(
            {"meta": meta, "skills": chunk}, ensure_ascii=False, separators=(",", ":")))
    (DATA / "meta.json").write_text(json.dumps(meta, ensure_ascii=False, indent=1))
    hist_file = DATA / "history.json"
    history = []
    if hist_file.exists():
        try:
            history = json.loads(hist_file.read_text())
        except Exception:
            history = []
    entry = {"date": today, "total": meta["total"], "baseline": baseline,
             "added": meta["added_today"], "removed": meta["removed_today"],
             "sources": [{"id": s["id"], "count": s["count"], "status": s["status"],
                          "error": s["error"]} for s in source_status]}
    history = [h for h in history if h["date"] != today] + [entry]
    hist_file.write_text(json.dumps(history[-90:], ensure_ascii=False, indent=1))
    print(json.dumps({k: meta[k] for k in
          ("total", "unique_names", "added_today", "removed_today", "installed_count")}))
    return 0

if __name__ == "__main__":
    sys.exit(main())
