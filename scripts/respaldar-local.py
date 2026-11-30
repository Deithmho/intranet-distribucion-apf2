#!/usr/bin/env python3
"""Crea un respaldo privado de la base final o comprueba su restauración aislada."""
import argparse
from datetime import datetime
import os
from pathlib import Path
import secrets
import shutil
import subprocess

root = Path(__file__).resolve().parents[1]
pg = Path(os.environ.get("PG_BIN") or (Path(shutil.which("pg_dump")).parent if shutil.which("pg_dump") else "/opt/homebrew/opt/postgresql@17/bin"))
parser = argparse.ArgumentParser()
parser.add_argument("--verificar", action="store_true")
args = parser.parse_args()
os.umask(0o077)
env = os.environ.copy()
config = dict(line.split("=", 1) for line in (root / ".env").read_text().splitlines() if "=" in line and not line.startswith("#"))
env.update(PGHOST="127.0.0.1", PGPORT="55434", PGUSER=config["DB_USERNAME"], PGPASSWORD=config["DB_PASSWORD"])
folder = root / ".runtime" / "respaldos"
folder.mkdir(exist_ok=True)
dump = folder / (datetime.now().strftime("%Y%m%d-%H%M%S") + "-" + secrets.token_hex(3) + ".dump")

def run(name, *argv):
    return subprocess.check_output([str(pg / name), *argv], env=env, text=True)

run("pg_dump", "-Fc", "--no-owner", "--file", str(dump), "intranet")
print("Respaldo privado:", dump.name)
if args.verificar:
    testdb = "verificacion_" + secrets.token_hex(5)
    run("createdb", testdb)
    try:
        run("pg_restore", "--exit-on-error", "--no-owner", "-d", testdb, str(dump))
        for table in ["productos", "existencias", "movimientos", "flyway_schema_history"]:
            sql = "SELECT count(*) FROM " + table
            restored = run("psql", "-XAt", "-d", testdb, "-c", sql).strip()
            live = run("psql", "-XAt", "-d", "intranet", "-c", sql).strip()
            if restored != live:
                raise SystemExit("El contenido cambió o las cuentas difieren en " + table)
            print(table, restored)
    finally:
        run("dropdb", testdb)

