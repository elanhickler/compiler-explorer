#!/usr/bin/env python3
import argparse
import html
import io
import os.path
import re
import sys
import urllib.request

import pdfminer.high_level
import pdfminer.layout


PDF_URL = "https://www.amd.com/content/dam/xilinx/support/documents/sw_manuals/xilinx2021_2/ug984-vivado-microblaze-ref.pdf"
DOCS_BASE_URL = "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref"


class Instruction:
    def __init__(self, mnemonic, title, description, slug):
        self.mnemonic = mnemonic
        self.title = title
        self.description = description
        self.slug = slug


# Keep a small seed set so the generator remains useful if AMD's PDF endpoint is temporarily unavailable.
SEED_INSTRUCTIONS = [
    Instruction(
        "ADD",
        "Add",
        "The contents of register rA are added to the contents of register rB; the result is placed into register rD.\n\nThe carry flag is affected by the execution of the instruction.",
        "add",
    ),
    Instruction(
        "ADDC",
        "Add with Carry",
        "The contents of register rA, register rB, and the carry flag are added; the result is placed into register rD.\n\nThe carry flag is affected by the execution of the instruction.",
        "add",
    ),
    Instruction(
        "ADDK",
        "Add and Keep Carry",
        "The contents of register rA are added to the contents of register rB; the result is placed into register rD.\n\nThe carry flag keeps its previous value regardless of the outcome of the instruction.",
        "add",
    ),
    Instruction(
        "ADDKC",
        "Add with Carry and Keep Carry",
        "The contents of register rA, register rB, and the carry flag are added; the result is placed into register rD.\n\nThe carry flag keeps its previous value regardless of the outcome of the instruction.",
        "add",
    ),
]

CHAPTER_HEADER = "Chapter 5:  MicroBlaze Instruction Set Architecture"


def main():
    args = get_arguments()
    instructions = {instruction.mnemonic: instruction for instruction in SEED_INSTRUCTIONS}

    try:
        docs = get_docs_as_string(args.pdf_url)
        instructions.update(parse_docs(docs))
    except Exception as err:
        log_message(f"warning: could not fetch or parse PDF ({err}); writing seed instruction set")

    write_script(args.output, instructions)


def get_arguments():
    parser = argparse.ArgumentParser()
    relative_path = "../../../../lib/asm-docs/generated/asm-docs-microblaze.ts"
    script_path = os.path.realpath(__file__)
    script_dir = os.path.dirname(script_path)
    default_path = os.path.normpath(script_dir + relative_path)
    parser.add_argument("-o", "--output", help="the location to which the script will be written", default=default_path)
    parser.add_argument("--pdf-url", help="UG984 PDF source URL", default=PDF_URL)
    return parser.parse_args()


def get_docs_as_string(url):
    log_message(f"reading PDF from {url}...")
    request = urllib.request.Request(url, headers={"User-Agent": "Compiler Explorer docenizer"})
    with urllib.request.urlopen(request, timeout=120) as u:
        pdf_bytes = u.read()
    with io.BytesIO(pdf_bytes) as pdf_io:
        pdf_params = pdfminer.layout.LAParams(boxes_flow=None)
        log_message("extracting text from PDF...")
        return pdfminer.high_level.extract_text(pdf_io, laparams=pdf_params)


def parse_docs(docs):
    instructions = {}

    chapter = get_32_bit_instruction_chapter(docs)
    for section in split_instruction_sections(chapter):
        heading, table, description = section
        mnemonics = parse_mnemonics(table, heading)
        if not mnemonics:
            continue
        slug = mnemonics[0][0].lower()
        for mnemonic, title in mnemonics:
            instructions[mnemonic.upper()] = Instruction(mnemonic.upper(), title, description, slug)

    return instructions


def get_32_bit_instruction_chapter(docs):
    starts = [match.start() for match in re.finditer("MicroBlaze 32-bit Instructions", docs)]
    if not starts:
        raise ValueError("could not find MicroBlaze 32-bit instruction section")
    start = starts[-1]
    end = docs.find("MicroBlaze 64-bit Instructions", start)
    if end < 0:
        raise ValueError("could not find MicroBlaze 64-bit instruction section")
    return docs[start:end]


def split_instruction_sections(chapter):
    for match in re.finditer(r"\nDescription\n", chapter):
        pre = chapter[: match.start()]
        header_start = pre.rfind(CHAPTER_HEADER)
        if header_start < 0:
            continue
        table_text = pre[header_start + len(CHAPTER_HEADER) :]
        heading, table = find_heading_and_table(table_text)
        if not heading:
            continue
        description_end = find_description_end(chapter, match.end())
        yield (heading, table, normalize_text(chapter[match.end() : description_end]))


def find_heading_and_table(table_text):
    raw_lines = [line.strip() for line in table_text.splitlines()]
    lines = [(idx, line) for idx, line in enumerate(raw_lines) if line]
    heading = ""
    heading_line = -1
    for pos, (idx, line) in enumerate(lines):
        if not is_heading_line(line):
            continue
        if pos > 0 and is_table_content_line(lines[pos - 1][1]):
            continue
        lookahead = [candidate for _, candidate in lines[pos + 1 : pos + 5]]
        if any(is_mnemonic(candidate) for candidate in lookahead):
            heading = normalize_text(line)
            heading_line = idx
    if not heading:
        return "", ""
    return heading, "\n".join(raw_lines[heading_line + 1 :])


def find_description_end(chapter, start):
    candidates = []
    for marker in ("\nPseudocode", "\nRegisters Altered", "\nLatency", "\nNote", "\nNotes"):
        index = chapter.find(marker, start)
        if index >= 0:
            candidates.append(index)
    return min(candidates) if candidates else len(chapter)


def parse_mnemonics(table, fallback_title):
    lines = [line.strip() for line in table.splitlines() if line.strip()]
    mnemonics = []
    i = 0
    while i < len(lines):
        line = lines[i]
        if is_mnemonic(line):
            mnemonic = line
            j = i + 1
            if j < len(lines) and lines[j] == mnemonic:
                j += 1
            title = ""
            while j < len(lines):
                if is_mnemonic(lines[j]) or is_encoding_line(lines[j]):
                    break
                if is_title_line(lines[j]):
                    title = lines[j]
                j += 1
            mnemonics.append((mnemonic, normalize_text(title or fallback_title)))
            i = j
        else:
            i += 1
    return dedupe_mnemonics(mnemonics)


def is_mnemonic(line):
    return len(line) > 1 and re.fullmatch(r"[a-z][a-z0-9_.]*", line) is not None


def is_heading_line(line):
    if not re.fullmatch(r"[A-Z][A-Za-z0-9 /-]+", line):
        return False
    return line not in {"Latency", "Note", "Notes", "Registers", "Altered", "Pseudocode"}


def is_encoding_line(line):
    return re.fullmatch(r"[01KCD F]+", line) is not None


def is_title_line(line):
    if "," in line:
        return False
    if re.search(r"\br[A-Z]\b|\bIMM\b|\bFSR\b|\bMSR\b|\bPC\b|\bESR\b|\bBTR\b|\bEDR\b|\bEAR\b", line):
        return False
    return bool(re.search(r"[A-Z]", line)) and not is_encoding_line(line)


def is_table_content_line(line):
    return is_mnemonic(line) or is_encoding_line(line) or "," in line or re.search(r"\br[A-Z]\b|\bIMM\b", line) is not None


def dedupe_mnemonics(mnemonics):
    result = []
    seen = set()
    for mnemonic, title in mnemonics:
        if mnemonic in seen:
            continue
        seen.add(mnemonic)
        result.append((mnemonic, title))
    return result


def normalize_text(text):
    text = re.sub(
        r"\b\d+\s+MicroBlaze Processor Reference Guide\s+UG984 \(v[0-9.]+\) [A-Za-z]+ \d{1,2}, \d{4}\s+www\.xilinx\.com\s+Send Feedback\s+Chapter 5:\s+MicroBlaze Instruction Set Architecture",
        " ",
        text,
    )
    text = re.sub(r"\s+", " ", text)
    text = text.replace(" ,", ",").replace(" .", ".")
    return text.strip()


def write_script(filename, instructions):
    log_message(f"writing {len(instructions)} opcodes to {filename}...")
    with open(filename, "w", encoding="utf-8") as script:
        script.write("import type {AssemblyInstructionInfo} from '../../../types/assembly-docs.interfaces.js';\n")
        script.write("\n")
        script.write("export function getAsmOpcode(opcode: string | undefined): AssemblyInstructionInfo | undefined {\n")
        script.write("    if (!opcode) return;\n")
        script.write("    switch (opcode.toUpperCase()) {\n")
        for mnemonic in sorted(instructions):
            instruction = instructions[mnemonic]
            script.write(f'        case "{instruction.mnemonic}":\n')
            script.write("            return {\n")
            script.write(f'                "html": "{as_html(instruction.description)}",\n')
            script.write(f'                "tooltip": "{escape_string(instruction.title)}",\n')
            script.write(f'                "url": "{DOCS_BASE_URL}/{instruction.slug}",\n')
            script.write("            };\n")
            script.write("\n")
        script.write("    }\n")
        script.write("}\n")


def as_html(description):
    paragraphs = [paragraph.strip() for paragraph in description.split("\n\n") if paragraph.strip()]
    return escape_string("".join(f"<p>{html.escape(paragraph)}</p>" for paragraph in paragraphs))


def escape_string(value):
    return value.replace("\\", "\\\\").replace('"', '\\"')


def log_message(msg):
    print(f"{sys.argv[0]}: {msg}", file=sys.stderr)


if __name__ == "__main__":
    main()
