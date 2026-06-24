#!/usr/bin/env python3
import argparse
import json
import sys
import urllib.error
import urllib.request


DEFAULT_BASE_URL = "http://localhost:10240"


def main():
    args = get_args()
    base_url = args.base_url.rstrip("/")

    checks = [
        Check("old mips missing-docs path", f"{base_url}/api/asm/mips/add", 404, "No documentation for 'mips'"),
        Check("microblaze add docs", f"{base_url}/api/asm/microblaze/add", 200, "Add"),
        Check("microblaze addkc docs", f"{base_url}/api/asm/microblaze/addkc", 200, "Add with Carry and Keep Carry"),
        Check("microblaze branch docs", f"{base_url}/api/asm/microblaze/bri", 200, "Branch Immediate"),
        Check("microblaze load docs", f"{base_url}/api/asm/microblaze/lw", 200, "Load Word"),
        Check("microblaze cache docs", f"{base_url}/api/asm/microblaze/wdc.flush", 200, "Write to Data Cache"),
        Check("microblaze floating-point docs", f"{base_url}/api/asm/microblaze/fadd", 200, "Add"),
    ]

    failures = 0
    for check in checks:
        if run_check(check):
            print(f"PASS {check.name}")
        else:
            failures += 1
            print(f"FAIL {check.name}")

    if failures:
        print(f"\n{failures} check(s) failed", file=sys.stderr)
        return 1

    print("\nMicroBlaze assembly documentation endpoint is wired.")
    return 0


def get_args():
    parser = argparse.ArgumentParser(description="Verify local Compiler Explorer MicroBlaze assembly docs endpoints.")
    parser.add_argument("--base-url", default=DEFAULT_BASE_URL, help=f"Compiler Explorer base URL (default: {DEFAULT_BASE_URL})")
    return parser.parse_args()


class Check:
    def __init__(self, name, url, expected_status, expected_text):
        self.name = name
        self.url = url
        self.expected_status = expected_status
        self.expected_text = expected_text


def run_check(check):
    status, body = fetch_json(check.url)
    print(f"\n{check.name}")
    print(f"  URL: {check.url}")
    print(f"  HTTP: {status}")
    print(f"  Body: {json.dumps(body, ensure_ascii=False)}")

    if status != check.expected_status:
        return False

    return check.expected_text in json.dumps(body, ensure_ascii=False)


def fetch_json(url):
    request = urllib.request.Request(url, headers={"Accept": "application/json"})
    try:
        with urllib.request.urlopen(request, timeout=10) as response:
            return response.status, json.loads(response.read().decode("utf-8"))
    except urllib.error.HTTPError as err:
        return err.code, json.loads(err.read().decode("utf-8"))


if __name__ == "__main__":
    raise SystemExit(main())
