import type {AssemblyInstructionInfo} from '../../../types/assembly-docs.interfaces.js';

export function getAsmOpcode(opcode: string | undefined): AssemblyInstructionInfo | undefined {
    if (!opcode) return;
    switch (opcode.toUpperCase()) {
        case "ADD":
            return {
                "html": "<p>The sum of the contents of registers rA and rB, is placed into register rD. Bit 3 of the instruction (labeled as K in the figure) is set to one for the mnemonic addk. Bit 4 of the instruction (labeled as C in the figure) is set to one for the mnemonic addc. Both bits are set to one for the mnemonic addkc. When an add instruction has bit 3 set (addk, addkc), the carry flag will Keep its previous value regardless of the outcome of the execution of the instruction. If bit 3 is cleared (add, addc), then the carry flag will be affected by the execution of the instruction. When bit 4 of the instruction is set to one (addc, addkc), the content of the carry flag (MSR[C]) affects the execution of the instruction. When bit 4 is cleared (add, addk), the content of the carry flag does not affect the execution of the instruction (providing a normal addition).</p>",
                "tooltip": "Add",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/add",
            };

        case "ADDC":
            return {
                "html": "<p>The sum of the contents of registers rA and rB, is placed into register rD. Bit 3 of the instruction (labeled as K in the figure) is set to one for the mnemonic addk. Bit 4 of the instruction (labeled as C in the figure) is set to one for the mnemonic addc. Both bits are set to one for the mnemonic addkc. When an add instruction has bit 3 set (addk, addkc), the carry flag will Keep its previous value regardless of the outcome of the execution of the instruction. If bit 3 is cleared (add, addc), then the carry flag will be affected by the execution of the instruction. When bit 4 of the instruction is set to one (addc, addkc), the content of the carry flag (MSR[C]) affects the execution of the instruction. When bit 4 is cleared (add, addk), the content of the carry flag does not affect the execution of the instruction (providing a normal addition).</p>",
                "tooltip": "Add with Carry",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/add",
            };

        case "ADDI":
            return {
                "html": "<p>The sum of the contents of registers rA and the value in the IMM field, sign-extended to 32 bits, is placed into register rD. Bit 3 of the instruction (labeled as K in the figure) is set to one for the mnemonic addik. Bit 4 of the instruction (labeled as C in the figure) is set to one for the mnemonic addic. Both bits are set to one for the mnemonic addikc. When an addi instruction has bit 3 set (addik, addikc), the carry flag will keep its previous value regardless of the outcome of the execution of the instruction. If bit 3 is cleared (addi, addic), then the carry flag will be affected by the execution of the instruction. When bit 4 of the instruction is set to one (addic, addikc), the content of the carry flag (MSR[C]) affects the execution of the instruction. When bit 4 is cleared (addi, addik), the content of the carry flag does not affect the execution of the instruction (providing a normal addition).</p>",
                "tooltip": "Add Immediate",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/addi",
            };

        case "ADDIC":
            return {
                "html": "<p>The sum of the contents of registers rA and the value in the IMM field, sign-extended to 32 bits, is placed into register rD. Bit 3 of the instruction (labeled as K in the figure) is set to one for the mnemonic addik. Bit 4 of the instruction (labeled as C in the figure) is set to one for the mnemonic addic. Both bits are set to one for the mnemonic addikc. When an addi instruction has bit 3 set (addik, addikc), the carry flag will keep its previous value regardless of the outcome of the execution of the instruction. If bit 3 is cleared (addi, addic), then the carry flag will be affected by the execution of the instruction. When bit 4 of the instruction is set to one (addic, addikc), the content of the carry flag (MSR[C]) affects the execution of the instruction. When bit 4 is cleared (addi, addik), the content of the carry flag does not affect the execution of the instruction (providing a normal addition).</p>",
                "tooltip": "Add Immediate with Carry",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/addi",
            };

        case "ADDIK":
            return {
                "html": "<p>The sum of the contents of registers rA and the value in the IMM field, sign-extended to 32 bits, is placed into register rD. Bit 3 of the instruction (labeled as K in the figure) is set to one for the mnemonic addik. Bit 4 of the instruction (labeled as C in the figure) is set to one for the mnemonic addic. Both bits are set to one for the mnemonic addikc. When an addi instruction has bit 3 set (addik, addikc), the carry flag will keep its previous value regardless of the outcome of the execution of the instruction. If bit 3 is cleared (addi, addic), then the carry flag will be affected by the execution of the instruction. When bit 4 of the instruction is set to one (addic, addikc), the content of the carry flag (MSR[C]) affects the execution of the instruction. When bit 4 is cleared (addi, addik), the content of the carry flag does not affect the execution of the instruction (providing a normal addition).</p>",
                "tooltip": "Add Immediate and Keep Carry",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/addi",
            };

        case "ADDIKC":
            return {
                "html": "<p>The sum of the contents of registers rA and the value in the IMM field, sign-extended to 32 bits, is placed into register rD. Bit 3 of the instruction (labeled as K in the figure) is set to one for the mnemonic addik. Bit 4 of the instruction (labeled as C in the figure) is set to one for the mnemonic addic. Both bits are set to one for the mnemonic addikc. When an addi instruction has bit 3 set (addik, addikc), the carry flag will keep its previous value regardless of the outcome of the execution of the instruction. If bit 3 is cleared (addi, addic), then the carry flag will be affected by the execution of the instruction. When bit 4 of the instruction is set to one (addic, addikc), the content of the carry flag (MSR[C]) affects the execution of the instruction. When bit 4 is cleared (addi, addik), the content of the carry flag does not affect the execution of the instruction (providing a normal addition).</p>",
                "tooltip": "Add Immediate with Carry and Keep Carry",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/addi",
            };

        case "ADDK":
            return {
                "html": "<p>The sum of the contents of registers rA and rB, is placed into register rD. Bit 3 of the instruction (labeled as K in the figure) is set to one for the mnemonic addk. Bit 4 of the instruction (labeled as C in the figure) is set to one for the mnemonic addc. Both bits are set to one for the mnemonic addkc. When an add instruction has bit 3 set (addk, addkc), the carry flag will Keep its previous value regardless of the outcome of the execution of the instruction. If bit 3 is cleared (add, addc), then the carry flag will be affected by the execution of the instruction. When bit 4 of the instruction is set to one (addc, addkc), the content of the carry flag (MSR[C]) affects the execution of the instruction. When bit 4 is cleared (add, addk), the content of the carry flag does not affect the execution of the instruction (providing a normal addition).</p>",
                "tooltip": "Add and Keep Carry",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/add",
            };

        case "ADDKC":
            return {
                "html": "<p>The sum of the contents of registers rA and rB, is placed into register rD. Bit 3 of the instruction (labeled as K in the figure) is set to one for the mnemonic addk. Bit 4 of the instruction (labeled as C in the figure) is set to one for the mnemonic addc. Both bits are set to one for the mnemonic addkc. When an add instruction has bit 3 set (addk, addkc), the carry flag will Keep its previous value regardless of the outcome of the execution of the instruction. If bit 3 is cleared (add, addc), then the carry flag will be affected by the execution of the instruction. When bit 4 of the instruction is set to one (addc, addkc), the content of the carry flag (MSR[C]) affects the execution of the instruction. When bit 4 is cleared (add, addk), the content of the carry flag does not affect the execution of the instruction (providing a normal addition).</p>",
                "tooltip": "Add with Carry and Keep Carry",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/add",
            };

        case "AND":
            return {
                "html": "<p>The contents of register rA are ANDed with the contents of register rB; the result is placed into register rD.</p>",
                "tooltip": "Logical AND",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/and",
            };

        case "ANDI":
            return {
                "html": "<p>The contents of register rA are ANDed with the value of the IMM field, sign-extended to 32 bits; the result is placed into register rD.</p>",
                "tooltip": "Logial AND with Immediate",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/andi",
            };

        case "ANDN":
            return {
                "html": "<p>The contents of register rA are ANDed with the logical complement of the contents of register rB; the result is placed into register rD.</p>",
                "tooltip": "Logical AND NOT",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/andn",
            };

        case "ANDNI":
            return {
                "html": "<p>The IMM field is sign-extended to 32 bits. The contents of register rA are ANDed with the logical complement of the extended IMM field; the result is placed into register rD.</p>",
                "tooltip": "Logical AND NOT with Immediate",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/andni",
            };

        case "BEQ":
            return {
                "html": "<p>Branch if rA is equal to 0, to the instruction located in the offset value of rB. The target of the branch will be the instruction at address PC + rB. The mnemonic beqd will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction.</p>",
                "tooltip": "Branch if Equal",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/beq",
            };

        case "BEQD":
            return {
                "html": "<p>Branch if rA is equal to 0, to the instruction located in the offset value of rB. The target of the branch will be the instruction at address PC + rB. The mnemonic beqd will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction.</p>",
                "tooltip": "Branch if Equal with Delay",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/beq",
            };

        case "BEQI":
            return {
                "html": "<p>Branch if rA is equal to 0, to the instruction located in the offset value of IMM. The target of the branch will be the instruction at address PC + IMM. The mnemonic beqid will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction.</p>",
                "tooltip": "Branch Immediate if Equal",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/beqi",
            };

        case "BEQID":
            return {
                "html": "<p>Branch if rA is equal to 0, to the instruction located in the offset value of IMM. The target of the branch will be the instruction at address PC + IMM. The mnemonic beqid will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction.</p>",
                "tooltip": "Branch Immediate if Equal with Delay",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/beqi",
            };

        case "BGE":
            return {
                "html": "<p>Branch if rA is greater or equal to 0, to the instruction located in the offset value of rB. The target of the branch will be the instruction at address PC + rB. The mnemonic bged will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction.</p>",
                "tooltip": "Branch if Greater or Equal",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/bge",
            };

        case "BGED":
            return {
                "html": "<p>Branch if rA is greater or equal to 0, to the instruction located in the offset value of rB. The target of the branch will be the instruction at address PC + rB. The mnemonic bged will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction.</p>",
                "tooltip": "Branch if Greater or Equal with Delay",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/bge",
            };

        case "BGEI":
            return {
                "html": "<p>Branch if rA is greater or equal to 0, to the instruction located in the offset value of IMM. The target of the branch will be the instruction at address PC + IMM. The mnemonic bgeid will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction.</p>",
                "tooltip": "Branch Immediate if Greater or Equal",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/bgei",
            };

        case "BGEID":
            return {
                "html": "<p>Branch if rA is greater or equal to 0, to the instruction located in the offset value of IMM. The target of the branch will be the instruction at address PC + IMM. The mnemonic bgeid will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction.</p>",
                "tooltip": "Branch Immediate if Greater or Equal with Delay",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/bgei",
            };

        case "BGT":
            return {
                "html": "<p>Branch if rA is greater than 0, to the instruction located in the offset value of rB. The target of the branch will be the instruction at address PC + rB. The mnemonic bgtd will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction.</p>",
                "tooltip": "Branch if Greater Than",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/bgt",
            };

        case "BGTD":
            return {
                "html": "<p>Branch if rA is greater than 0, to the instruction located in the offset value of rB. The target of the branch will be the instruction at address PC + rB. The mnemonic bgtd will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction.</p>",
                "tooltip": "Branch if Greater Than with Delay",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/bgt",
            };

        case "BGTI":
            return {
                "html": "<p>Branch if rA is greater than 0, to the instruction located in the offset value of IMM. The target of the branch will be the instruction at address PC + IMM. The mnemonic bgtid will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction.</p>",
                "tooltip": "Branch Immediate if Greater Than",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/bgti",
            };

        case "BGTID":
            return {
                "html": "<p>Branch if rA is greater than 0, to the instruction located in the offset value of IMM. The target of the branch will be the instruction at address PC + IMM. The mnemonic bgtid will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction.</p>",
                "tooltip": "Branch Immediate if Greater Than with Delay",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/bgti",
            };

        case "BLE":
            return {
                "html": "<p>Branch if rA is less or equal to 0, to the instruction located in the offset value of rB. The target of the branch will be the instruction at address PC + rB. The mnemonic bled will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction.</p>",
                "tooltip": "Branch if Less or Equal",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/ble",
            };

        case "BLED":
            return {
                "html": "<p>Branch if rA is less or equal to 0, to the instruction located in the offset value of rB. The target of the branch will be the instruction at address PC + rB. The mnemonic bled will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction.</p>",
                "tooltip": "Branch if Less or Equal with Delay",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/ble",
            };

        case "BLEI":
            return {
                "html": "<p>Branch if rA is less or equal to 0, to the instruction located in the offset value of IMM. The target of the branch will be the instruction at address PC + IMM. The mnemonic bleid will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction.</p>",
                "tooltip": "Branch Immediate if Less or Equal",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/blei",
            };

        case "BLEID":
            return {
                "html": "<p>Branch if rA is less or equal to 0, to the instruction located in the offset value of IMM. The target of the branch will be the instruction at address PC + IMM. The mnemonic bleid will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction.</p>",
                "tooltip": "Branch Immediate if Less or Equal with Delay",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/blei",
            };

        case "BLT":
            return {
                "html": "<p>Branch if rA is less than 0, to the instruction located in the offset value of rB. The target of the branch will be the instruction at address PC + rB. The mnemonic bltd will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction.</p>",
                "tooltip": "Branch if Less Than",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/blt",
            };

        case "BLTD":
            return {
                "html": "<p>Branch if rA is less than 0, to the instruction located in the offset value of rB. The target of the branch will be the instruction at address PC + rB. The mnemonic bltd will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction.</p>",
                "tooltip": "Branch if Less Than with Delay",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/blt",
            };

        case "BLTI":
            return {
                "html": "<p>Branch if rA is less than 0, to the instruction located in the offset value of IMM. The target of the branch will be the instruction at address PC + IMM. The mnemonic bltid will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction.</p>",
                "tooltip": "Branch Immediate if Less Than",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/blti",
            };

        case "BLTID":
            return {
                "html": "<p>Branch if rA is less than 0, to the instruction located in the offset value of IMM. The target of the branch will be the instruction at address PC + IMM. The mnemonic bltid will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction.</p>",
                "tooltip": "Branch Immediate if Less Than with Delay",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/blti",
            };

        case "BNE":
            return {
                "html": "<p>Branch if rA not equal to 0, to the instruction located in the offset value of rB. The target of the branch will be the instruction at address PC + rB. The mnemonic bned will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction.</p>",
                "tooltip": "Branch if Not Equal",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/bne",
            };

        case "BNED":
            return {
                "html": "<p>Branch if rA not equal to 0, to the instruction located in the offset value of rB. The target of the branch will be the instruction at address PC + rB. The mnemonic bned will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction.</p>",
                "tooltip": "Branch if Not Equal with Delay",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/bne",
            };

        case "BNEI":
            return {
                "html": "<p>Branch if rA not equal to 0, to the instruction located in the offset value of IMM. The target of the branch will be the instruction at address PC + IMM. The mnemonic bneid will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction.</p>",
                "tooltip": "Branch Immediate if Not Equal",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/bnei",
            };

        case "BNEID":
            return {
                "html": "<p>Branch if rA not equal to 0, to the instruction located in the offset value of IMM. The target of the branch will be the instruction at address PC + IMM. The mnemonic bneid will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction.</p>",
                "tooltip": "Branch Immediate if Not Equal with Delay",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/bnei",
            };

        case "BR":
            return {
                "html": "<p>Branch to the instruction located at address determined by rB. The mnemonics brld and brald will set the L bit. If the L bit is set, linking will be performed. The current value of PC will be stored in rD. The mnemonics bra, brad and brald will set the A bit. If the A bit is set, it means that the branch is to an absolute value and the target is the value in rB, otherwise, it is a relative branch and the target will be PC + rB. The mnemonics brd, brad, brld and brald will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction.</p>",
                "tooltip": "Branch",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/br",
            };

        case "BRA":
            return {
                "html": "<p>Branch to the instruction located at address determined by rB. The mnemonics brld and brald will set the L bit. If the L bit is set, linking will be performed. The current value of PC will be stored in rD. The mnemonics bra, brad and brald will set the A bit. If the A bit is set, it means that the branch is to an absolute value and the target is the value in rB, otherwise, it is a relative branch and the target will be PC + rB. The mnemonics brd, brad, brld and brald will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction.</p>",
                "tooltip": "Branch Absolute",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/br",
            };

        case "BRAD":
            return {
                "html": "<p>Branch to the instruction located at address determined by rB. The mnemonics brld and brald will set the L bit. If the L bit is set, linking will be performed. The current value of PC will be stored in rD. The mnemonics bra, brad and brald will set the A bit. If the A bit is set, it means that the branch is to an absolute value and the target is the value in rB, otherwise, it is a relative branch and the target will be PC + rB. The mnemonics brd, brad, brld and brald will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction.</p>",
                "tooltip": "Branch Absolute with Delay",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/br",
            };

        case "BRAI":
            return {
                "html": "<p>Branch to the instruction located at address determined by IMM, sign-extended to 32 bits. The mnemonics brlid and bralid will set the L bit. If the L bit is set, linking will be performed. The current value of PC will be stored in rD. The mnemonics brai, braid and bralid will set the A bit. If the A bit is set, it means that the branch is to an absolute value and the target is the value in IMM, otherwise, it is a relative branch and the target will be PC + IMM. The mnemonics brid, braid, brlid and bralid will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction. As a special case, when MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) and “bralid rD, C_BASE_VECTORS+0x8“ is used to perform a User Vector Exception, the Machine Status Register bits User Mode and Virtual Mode are cleared.</p>",
                "tooltip": "Branch Absolute Immediate",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/bri",
            };

        case "BRAID":
            return {
                "html": "<p>Branch to the instruction located at address determined by IMM, sign-extended to 32 bits. The mnemonics brlid and bralid will set the L bit. If the L bit is set, linking will be performed. The current value of PC will be stored in rD. The mnemonics brai, braid and bralid will set the A bit. If the A bit is set, it means that the branch is to an absolute value and the target is the value in IMM, otherwise, it is a relative branch and the target will be PC + IMM. The mnemonics brid, braid, brlid and bralid will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction. As a special case, when MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) and “bralid rD, C_BASE_VECTORS+0x8“ is used to perform a User Vector Exception, the Machine Status Register bits User Mode and Virtual Mode are cleared.</p>",
                "tooltip": "Branch Absolute Immediate with Delay",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/bri",
            };

        case "BRALD":
            return {
                "html": "<p>Branch to the instruction located at address determined by rB. The mnemonics brld and brald will set the L bit. If the L bit is set, linking will be performed. The current value of PC will be stored in rD. The mnemonics bra, brad and brald will set the A bit. If the A bit is set, it means that the branch is to an absolute value and the target is the value in rB, otherwise, it is a relative branch and the target will be PC + rB. The mnemonics brd, brad, brld and brald will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction.</p>",
                "tooltip": "Branch Absolute and Link with Delay",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/br",
            };

        case "BRALID":
            return {
                "html": "<p>Branch to the instruction located at address determined by IMM, sign-extended to 32 bits. The mnemonics brlid and bralid will set the L bit. If the L bit is set, linking will be performed. The current value of PC will be stored in rD. The mnemonics brai, braid and bralid will set the A bit. If the A bit is set, it means that the branch is to an absolute value and the target is the value in IMM, otherwise, it is a relative branch and the target will be PC + IMM. The mnemonics brid, braid, brlid and bralid will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction. As a special case, when MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) and “bralid rD, C_BASE_VECTORS+0x8“ is used to perform a User Vector Exception, the Machine Status Register bits User Mode and Virtual Mode are cleared.</p>",
                "tooltip": "Branch Absolute and Link Immediate with Delay",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/bri",
            };

        case "BRD":
            return {
                "html": "<p>Branch to the instruction located at address determined by rB. The mnemonics brld and brald will set the L bit. If the L bit is set, linking will be performed. The current value of PC will be stored in rD. The mnemonics bra, brad and brald will set the A bit. If the A bit is set, it means that the branch is to an absolute value and the target is the value in rB, otherwise, it is a relative branch and the target will be PC + rB. The mnemonics brd, brad, brld and brald will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction.</p>",
                "tooltip": "Branch with Delay",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/br",
            };

        case "BRI":
            return {
                "html": "<p>Branch to the instruction located at address determined by IMM, sign-extended to 32 bits. The mnemonics brlid and bralid will set the L bit. If the L bit is set, linking will be performed. The current value of PC will be stored in rD. The mnemonics brai, braid and bralid will set the A bit. If the A bit is set, it means that the branch is to an absolute value and the target is the value in IMM, otherwise, it is a relative branch and the target will be PC + IMM. The mnemonics brid, braid, brlid and bralid will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction. As a special case, when MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) and “bralid rD, C_BASE_VECTORS+0x8“ is used to perform a User Vector Exception, the Machine Status Register bits User Mode and Virtual Mode are cleared.</p>",
                "tooltip": "Branch Immediate",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/bri",
            };

        case "BRID":
            return {
                "html": "<p>Branch to the instruction located at address determined by IMM, sign-extended to 32 bits. The mnemonics brlid and bralid will set the L bit. If the L bit is set, linking will be performed. The current value of PC will be stored in rD. The mnemonics brai, braid and bralid will set the A bit. If the A bit is set, it means that the branch is to an absolute value and the target is the value in IMM, otherwise, it is a relative branch and the target will be PC + IMM. The mnemonics brid, braid, brlid and bralid will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction. As a special case, when MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) and “bralid rD, C_BASE_VECTORS+0x8“ is used to perform a User Vector Exception, the Machine Status Register bits User Mode and Virtual Mode are cleared.</p>",
                "tooltip": "Branch Immediate with Delay",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/bri",
            };

        case "BRK":
            return {
                "html": "<p>Branch and link to the instruction located at address value in rB. The current value of PC will be stored in rD. The BIP flag in the MSR will be set, and the reservation bit will be cleared. When MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) this instruction is privileged. This means that if the instruction is attempted in User Mode (MSR[UM] = 1) a Privileged Instruction exception occurs.</p>",
                "tooltip": "Break",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/brk",
            };

        case "BRKI":
            return {
                "html": "<p>Branch and link to the instruction located at address value in IMM, sign-extended to 32 bits. The current value of PC will be stored in rD. The BIP flag in the MSR will be set, except in case of a Software Break, and the reservation bit will be cleared. When MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) this instruction is privileged, except as a special case when “brki rD, C_BASE_VECTORS+0x8” or “brki rD, C_BASE_VECTORS+0x18” is used to perform a Software Break. This means that, apart from the special case, if the instruction is attempted in User Mode (MSR[UM] = 1) a Privileged Instruction exception occurs. As a special case, when MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) and “brki rD, C_BASE_VECTORS+0x8” or “brki rD, C_BASE_VECTORS+0x18” is used to perform a Software Break, the Machine Status Register bits User Mode and Virtual Mode are cleared.</p>",
                "tooltip": "Break Immediate",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/brki",
            };

        case "BRLD":
            return {
                "html": "<p>Branch to the instruction located at address determined by rB. The mnemonics brld and brald will set the L bit. If the L bit is set, linking will be performed. The current value of PC will be stored in rD. The mnemonics bra, brad and brald will set the A bit. If the A bit is set, it means that the branch is to an absolute value and the target is the value in rB, otherwise, it is a relative branch and the target will be PC + rB. The mnemonics brd, brad, brld and brald will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction.</p>",
                "tooltip": "Branch and Link with Delay",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/br",
            };

        case "BRLID":
            return {
                "html": "<p>Branch to the instruction located at address determined by IMM, sign-extended to 32 bits. The mnemonics brlid and bralid will set the L bit. If the L bit is set, linking will be performed. The current value of PC will be stored in rD. The mnemonics brai, braid and bralid will set the A bit. If the A bit is set, it means that the branch is to an absolute value and the target is the value in IMM, otherwise, it is a relative branch and the target will be PC + IMM. The mnemonics brid, braid, brlid and bralid will set the D bit. The D bit determines whether there is a branch delay slot or not. If the D bit is set, it means that there is a delay slot and the instruction following the branch (that is, in the branch delay slot) is allowed to complete execution before executing the target instruction. If the D bit is not set, it means that there is no delay slot, so the instruction to be executed after the branch is the target instruction. As a special case, when MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) and “bralid rD, C_BASE_VECTORS+0x8“ is used to perform a User Vector Exception, the Machine Status Register bits User Mode and Virtual Mode are cleared.</p>",
                "tooltip": "Branch and Link Immediate with Delay",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/bri",
            };

        case "BS":
            return {
                "html": "<p>Shifts the contents of register rA by the amount specified in register rB and puts the result in register rD. The mnemonic bsll sets the S bit (Side bit). If the S bit is set, the barrel shift is done to the left. The mnemonics bsrl and bsra clear the S bit and the shift is done to the right. The mnemonic bsra will set the T bit (Type bit). If the T bit is set, the barrel shift performed is Arithmetical. The mnemonics bsrl and bsll clear the T bit and the shift performed is Logical.</p>",
                "tooltip": "Barrel Shift",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/bs",
            };

        case "BSEFI":
            return {
                "html": "<p>The first three instructions shift the contents of register rA by the amount specified by IMM and put the result in register rD. Barrel Shift Extract Field extracts a bit field from register rA and puts the result in register rD. The bit field width is specified by IMMW and the shift amount is specified by IMMS. The bit field width must be in the range 1 - 31, and the condition IMMW + IMMS≤32 must apply. Barrel Shift Insert Field inserts a bit field from register rA into register rD, modifying the existing value in register rD. The bit field width is defined by IMMW - IMMS + 1, and the shift amount is specified by IMMS. The condition IMMW ≥ IMMS must apply. The mnemonic bslli sets the S bit (Side bit). If the S bit is set, the barrel shift is done to the left. The mnemonics bsrli and bsrai clear the S bit and the shift is done to the right. The mnemonic bsrai sets the T bit (Type bit). If the T bit is set, the barrel shift performed is Arithmetical. The mnemonics bsrli and bslli clear the T bit and the shift performed is Logical. The mnemonic bsefi sets the E bit (Extract bit). In this case the S and T bits are not used. The mnemonic bsifi sets the I bit (Insert bit). In this case the S and T bits are not used.</p>",
                "tooltip": "Barrel Shift Extract Field Immediate",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/bsefi",
            };

        case "BSIFI":
            return {
                "html": "<p>The first three instructions shift the contents of register rA by the amount specified by IMM and put the result in register rD. Barrel Shift Extract Field extracts a bit field from register rA and puts the result in register rD. The bit field width is specified by IMMW and the shift amount is specified by IMMS. The bit field width must be in the range 1 - 31, and the condition IMMW + IMMS≤32 must apply. Barrel Shift Insert Field inserts a bit field from register rA into register rD, modifying the existing value in register rD. The bit field width is defined by IMMW - IMMS + 1, and the shift amount is specified by IMMS. The condition IMMW ≥ IMMS must apply. The mnemonic bslli sets the S bit (Side bit). If the S bit is set, the barrel shift is done to the left. The mnemonics bsrli and bsrai clear the S bit and the shift is done to the right. The mnemonic bsrai sets the T bit (Type bit). If the T bit is set, the barrel shift performed is Arithmetical. The mnemonics bsrli and bslli clear the T bit and the shift performed is Logical. The mnemonic bsefi sets the E bit (Extract bit). In this case the S and T bits are not used. The mnemonic bsifi sets the I bit (Insert bit). In this case the S and T bits are not used.</p>",
                "tooltip": "1. Width = IMMW - IMMS + 1",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/bsefi",
            };

        case "BSLL":
            return {
                "html": "<p>Shifts the contents of register rA by the amount specified in register rB and puts the result in register rD. The mnemonic bsll sets the S bit (Side bit). If the S bit is set, the barrel shift is done to the left. The mnemonics bsrl and bsra clear the S bit and the shift is done to the right. The mnemonic bsra will set the T bit (Type bit). If the T bit is set, the barrel shift performed is Arithmetical. The mnemonics bsrl and bsll clear the T bit and the shift performed is Logical.</p>",
                "tooltip": "Barrel Shift Left Logical",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/bs",
            };

        case "BSRA":
            return {
                "html": "<p>Shifts the contents of register rA by the amount specified in register rB and puts the result in register rD. The mnemonic bsll sets the S bit (Side bit). If the S bit is set, the barrel shift is done to the left. The mnemonics bsrl and bsra clear the S bit and the shift is done to the right. The mnemonic bsra will set the T bit (Type bit). If the T bit is set, the barrel shift performed is Arithmetical. The mnemonics bsrl and bsll clear the T bit and the shift performed is Logical.</p>",
                "tooltip": "Barrel Shift Right Arithmetical",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/bs",
            };

        case "BSRL":
            return {
                "html": "<p>Shifts the contents of register rA by the amount specified in register rB and puts the result in register rD. The mnemonic bsll sets the S bit (Side bit). If the S bit is set, the barrel shift is done to the left. The mnemonics bsrl and bsra clear the S bit and the shift is done to the right. The mnemonic bsra will set the T bit (Type bit). If the T bit is set, the barrel shift performed is Arithmetical. The mnemonics bsrl and bsll clear the T bit and the shift performed is Logical.</p>",
                "tooltip": "Barrel Shift Right Logical",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/bs",
            };

        case "CLZ":
            return {
                "html": "<p>This instruction counts the number of leading zeros in register rA starting from the most significant bit. The result is a number between 0 and 32, stored in register rD. The result in rD is 32 when rA is 0, and it is 0 if rA is 0xFFFFFFFF.</p>",
                "tooltip": "Count Leading Zeros",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/clz",
            };

        case "CMP":
            return {
                "html": "<p>The contents of register rA are subtracted from the contents of register rB and the result is placed into register rD. The MSB bit of rD is adjusted to shown true relation between rA and rB. If the U bit is set, rA and rB is considered unsigned values. If the U bit is clear, rA and rB is considered signed values.</p>",
                "tooltip": "Integer Compare",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/cmp",
            };

        case "CMPU":
            return {
                "html": "<p>The contents of register rA are subtracted from the contents of register rB and the result is placed into register rD. The MSB bit of rD is adjusted to shown true relation between rA and rB. If the U bit is set, rA and rB is considered unsigned values. If the U bit is clear, rA and rB is considered signed values.</p>",
                "tooltip": "Integer Compare",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/cmp",
            };

        case "FADD":
            return {
                "html": "<p>The floating-point sum of registers rA and rB, is placed into register rD.</p>",
                "tooltip": "Add",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/fadd",
            };

        case "FCMP":
            return {
                "html": "<p>The floating-point value in rB is compared with the floating-point value in rA and the comparison result is placed into register rD. The OpSel field in the instruction code determines the type of comparison performed.</p>",
                "tooltip": "Floating-Point Number Comparison",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/fcmp",
            };

        case "FCMP.EQ":
            return {
                "html": "<p>The floating-point value in rB is compared with the floating-point value in rA and the comparison result is placed into register rD. The OpSel field in the instruction code determines the type of comparison performed.</p>",
                "tooltip": "Equal floating-point comparison",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/fcmp",
            };

        case "FCMP.GE":
            return {
                "html": "<p>The floating-point value in rB is compared with the floating-point value in rA and the comparison result is placed into register rD. The OpSel field in the instruction code determines the type of comparison performed.</p>",
                "tooltip": "Greater-or-Equal floating-point comparison",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/fcmp",
            };

        case "FCMP.GT":
            return {
                "html": "<p>The floating-point value in rB is compared with the floating-point value in rA and the comparison result is placed into register rD. The OpSel field in the instruction code determines the type of comparison performed.</p>",
                "tooltip": "Greater-than floating-point comparison",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/fcmp",
            };

        case "FCMP.LE":
            return {
                "html": "<p>The floating-point value in rB is compared with the floating-point value in rA and the comparison result is placed into register rD. The OpSel field in the instruction code determines the type of comparison performed.</p>",
                "tooltip": "Less-or-Equal floating-point comparison",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/fcmp",
            };

        case "FCMP.LT":
            return {
                "html": "<p>The floating-point value in rB is compared with the floating-point value in rA and the comparison result is placed into register rD. The OpSel field in the instruction code determines the type of comparison performed.</p>",
                "tooltip": "Less-than floating-point comparison",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/fcmp",
            };

        case "FCMP.NE":
            return {
                "html": "<p>The floating-point value in rB is compared with the floating-point value in rA and the comparison result is placed into register rD. The OpSel field in the instruction code determines the type of comparison performed.</p>",
                "tooltip": "Not-Equal floating-point comparison",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/fcmp",
            };

        case "FCMP.UN":
            return {
                "html": "<p>The floating-point value in rB is compared with the floating-point value in rA and the comparison result is placed into register rD. The OpSel field in the instruction code determines the type of comparison performed.</p>",
                "tooltip": "Unordered floating-point comparison",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/fcmp",
            };

        case "FDIV":
            return {
                "html": "<p>The floating-point value in rB is divided by the floating-point value in rA and the result is placed into register rD.</p>",
                "tooltip": "Divide",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/fdiv",
            };

        case "FINT":
            return {
                "html": "<p>Converts the floating-point number in register rA to a signed integer and puts the result in register rD. This is a 32-bit truncating signed conversion that will produce a 32-bit integer result.</p>",
                "tooltip": "Floating-Point Convert Float to Integer",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/fint",
            };

        case "FLT":
            return {
                "html": "<p>Converts the signed integer in register rA to floating-point and puts the result in register rD. This is a 32-bit rounding signed conversion that will produce a 32-bit floating-point result.</p>",
                "tooltip": "Floating-Point Convert Integer to Float",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/flt",
            };

        case "FMUL":
            return {
                "html": "<p>The floating-point value in rA is multiplied with the floating-point value in rB and the result is placed into register rD.</p>",
                "tooltip": "Multiply",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/fmul",
            };

        case "FRSUB":
            return {
                "html": "<p>The floating-point value in rA is subtracted from the floating-point value in rB and the result is placed into register rD.</p>",
                "tooltip": "Reverse subtract",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/frsub",
            };

        case "FSQRT":
            return {
                "html": "<p>Performs a floating-point square root on the value in rA and puts the result in register rD.</p>",
                "tooltip": "Square Root",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/fsqrt",
            };

        case "IDIV":
            return {
                "html": "<p>The contents of register rB are divided by the contents of register rA and the result is placed into register rD. If the U bit is set, rA and rB are considered unsigned values. If the U bit is clear, rA and rB are considered signed values. If the value of rA is 0 (divide by zero), the DZO bit in MSR will be set and the value in rD will be 0, unless an exception is generated. If the U bit is clear, the value of rA is -1, and the value of rB is -2147483648 (divide overflow), the DZO bit in MSR will be set and the value in rD will be -2147483648, unless an exception is generated.</p>",
                "tooltip": "Integer Divide",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/idiv",
            };

        case "IDIVU":
            return {
                "html": "<p>The contents of register rB are divided by the contents of register rA and the result is placed into register rD. If the U bit is set, rA and rB are considered unsigned values. If the U bit is clear, rA and rB are considered signed values. If the value of rA is 0 (divide by zero), the DZO bit in MSR will be set and the value in rD will be 0, unless an exception is generated. If the U bit is clear, the value of rA is -1, and the value of rB is -2147483648 (divide overflow), the DZO bit in MSR will be set and the value in rD will be -2147483648, unless an exception is generated.</p>",
                "tooltip": "Integer Divide",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/idiv",
            };

        case "IMM":
            return {
                "html": "<p>The instruction imm loads the IMM value into a temporary register. It also locks this value so it can be used by the following instruction and form a 32-bit immediate value. The instruction imm is used in conjunction with Type B instructions. Since Type B instructions have only a 16-bit immediate value field, a 32-bit immediate value cannot be used directly. However, 32-bit immediate values can be used in MicroBlaze. By default, Type B Instructions will take the 16-bit IMM field value and sign extend it to 32 bits to use as the immediate operand. This behavior can be overridden by preceding the Type B instruction with an imm instruction. The imm instruction locks the 16-bit IMM value temporarily for the next instruction. A Type B instruction that immediately follows the imm instruction will then form a 32-bit immediate value from the 16-bit IMM value of the imm instruction (upper 16 bits) and its own 16-bit immediate value field (lower 16 bits). If no Type B instruction follows the imm instruction, the locked value gets unlocked and becomes useless.</p>",
                "tooltip": "Immediate",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/imm",
            };

        case "LBU":
            return {
                "html": "<p>Loads a byte (8 bits) from the memory location that results from adding the contents of registers rAX and rBX. The data is placed in the least significant byte of register rDX and the other bytes in rDX are cleared. If the R bit is set, a byte reversed memory location is used, loading data with the opposite endianness of the endianness defined by the E bit (if virtual protected mode is enabled). If the EA bit is set, an extended address is used, formed by concatenating rA and rB instead of adding them. A data TLB miss exception occurs if virtual protected mode is enabled, and a valid translation entry corresponding to the address is not found in the TLB. A data storage exception occurs if access is prevented by a no-access-allowed zone protection. This only applies to accesses with user mode and virtual protected mode enabled. A privileged instruction error occurs if the EA bit is set, Physical Address Extension (PAE) is enabled, and the instruction is not explicitly allowed.</p>",
                "tooltip": "Load Byte Unsigned",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/lbu",
            };

        case "LBUEA":
            return {
                "html": "<p>Loads a byte (8 bits) from the memory location that results from adding the contents of registers rAX and rBX. The data is placed in the least significant byte of register rDX and the other bytes in rDX are cleared. If the R bit is set, a byte reversed memory location is used, loading data with the opposite endianness of the endianness defined by the E bit (if virtual protected mode is enabled). If the EA bit is set, an extended address is used, formed by concatenating rA and rB instead of adding them. A data TLB miss exception occurs if virtual protected mode is enabled, and a valid translation entry corresponding to the address is not found in the TLB. A data storage exception occurs if access is prevented by a no-access-allowed zone protection. This only applies to accesses with user mode and virtual protected mode enabled. A privileged instruction error occurs if the EA bit is set, Physical Address Extension (PAE) is enabled, and the instruction is not explicitly allowed.</p>",
                "tooltip": "Load Byte Unsigned",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/lbu",
            };

        case "LBUI":
            return {
                "html": "<p>Loads a byte (8 bits) from the memory location that results from adding the contents of register rAX with the sign-extended value in IMM. The data is placed in the least significant byte of register rDX and the other bytes in rDX are cleared. A data TLB miss exception occurs if virtual protected mode is enabled, and a valid translation entry corresponding to the address is not found in the TLB. A data storage exception occurs if access is prevented by a no-access-allowed zone protection. This only applies to accesses with user mode and virtual protected mode enabled.</p>",
                "tooltip": "Load Byte Unsigned Immediate",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/lbui",
            };

        case "LBUR":
            return {
                "html": "<p>Loads a byte (8 bits) from the memory location that results from adding the contents of registers rAX and rBX. The data is placed in the least significant byte of register rDX and the other bytes in rDX are cleared. If the R bit is set, a byte reversed memory location is used, loading data with the opposite endianness of the endianness defined by the E bit (if virtual protected mode is enabled). If the EA bit is set, an extended address is used, formed by concatenating rA and rB instead of adding them. A data TLB miss exception occurs if virtual protected mode is enabled, and a valid translation entry corresponding to the address is not found in the TLB. A data storage exception occurs if access is prevented by a no-access-allowed zone protection. This only applies to accesses with user mode and virtual protected mode enabled. A privileged instruction error occurs if the EA bit is set, Physical Address Extension (PAE) is enabled, and the instruction is not explicitly allowed.</p>",
                "tooltip": "Load Byte Unsigned",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/lbu",
            };

        case "LHU":
            return {
                "html": "<p>Loads a halfword (16 bits) from the halfword aligned memory location that results from adding the contents of registers rAX and rBX. The data is placed in the least significant halfword of register rDX and the other halfwords in rDX is cleared. If the R bit is set, a halfword reversed memory location is used and the two bytes in the halfword are reversed, loading data with the opposite endianness of the endianness defined by the E bit (if virtual protected mode is enabled). If the EA bit is set, an extended address is used, formed by concatenating rA and rB instead of adding them. A data TLB miss exception occurs if virtual protected mode is enabled, and a valid translation entry corresponding to the address is not found in the TLB. A data storage exception occurs if access is prevented by a no-access-allowed zone protection. This only applies to accesses with user mode and virtual protected mode enabled. An unaligned data access exception occurs if the least significant bit in the address is not zero. A privileged instruction error occurs if the EA bit is set, Physical Address Extension (PAE) is enabled, and the instruction is not explicitly allowed.</p>",
                "tooltip": "Load Halfword Unsigned",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/lhu",
            };

        case "LHUEA":
            return {
                "html": "<p>Loads a halfword (16 bits) from the halfword aligned memory location that results from adding the contents of registers rAX and rBX. The data is placed in the least significant halfword of register rDX and the other halfwords in rDX is cleared. If the R bit is set, a halfword reversed memory location is used and the two bytes in the halfword are reversed, loading data with the opposite endianness of the endianness defined by the E bit (if virtual protected mode is enabled). If the EA bit is set, an extended address is used, formed by concatenating rA and rB instead of adding them. A data TLB miss exception occurs if virtual protected mode is enabled, and a valid translation entry corresponding to the address is not found in the TLB. A data storage exception occurs if access is prevented by a no-access-allowed zone protection. This only applies to accesses with user mode and virtual protected mode enabled. An unaligned data access exception occurs if the least significant bit in the address is not zero. A privileged instruction error occurs if the EA bit is set, Physical Address Extension (PAE) is enabled, and the instruction is not explicitly allowed.</p>",
                "tooltip": "Load Halfword Unsigned",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/lhu",
            };

        case "LHUI":
            return {
                "html": "<p>Loads a halfword (16 bits) from the halfword aligned memory location that results from adding the contents of register rAX and the sign-extended value in IMM. The data is placed in the least significant halfword of register rDX and the other halfwords in rDX is cleared. A data TLB miss exception occurs if virtual protected mode is enabled, and a valid translation entry corresponding to the address is not found in the TLB. A data storage exception occurs if access is prevented by a no-access-allowed zone protection. This only applies to accesses with user mode and virtual protected mode enabled. An unaligned data access exception occurs if the least significant bit in the address is not zero.</p>",
                "tooltip": "Load Halfword Unsigned Immediate",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/lhui",
            };

        case "LHUR":
            return {
                "html": "<p>Loads a halfword (16 bits) from the halfword aligned memory location that results from adding the contents of registers rAX and rBX. The data is placed in the least significant halfword of register rDX and the other halfwords in rDX is cleared. If the R bit is set, a halfword reversed memory location is used and the two bytes in the halfword are reversed, loading data with the opposite endianness of the endianness defined by the E bit (if virtual protected mode is enabled). If the EA bit is set, an extended address is used, formed by concatenating rA and rB instead of adding them. A data TLB miss exception occurs if virtual protected mode is enabled, and a valid translation entry corresponding to the address is not found in the TLB. A data storage exception occurs if access is prevented by a no-access-allowed zone protection. This only applies to accesses with user mode and virtual protected mode enabled. An unaligned data access exception occurs if the least significant bit in the address is not zero. A privileged instruction error occurs if the EA bit is set, Physical Address Extension (PAE) is enabled, and the instruction is not explicitly allowed.</p>",
                "tooltip": "Load Halfword Unsigned",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/lhu",
            };

        case "LW":
            return {
                "html": "<p>Loads a word (32 bits) from the word aligned memory location that results from adding the contents of registers rAX and rBX. The data is placed in least significant word of register rDX and the most significant word (if any) is cleared. If the R bit is set, the bytes in the loaded word are reversed, loading data with the opposite endianness of the endianness defined by the E bit (if virtual protected mode is enabled). If the EA bit is set, an extended address is used, formed by concatenating rA and rB instead of adding them. A data TLB miss exception occurs if virtual protected mode is enabled, and a valid translation entry corresponding to the address is not found in the TLB. A data storage exception occurs if access is prevented by a no-access-allowed zone protection. This only applies to accesses with user mode and virtual protected mode enabled. An unaligned data access exception occurs if the two least significant bits in the address are not zero. A privileged instruction error occurs if the EA bit is set, Physical Address Extension (PAE) is enabled, and the instruction is not explicitly allowed.</p>",
                "tooltip": "Load Word",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/lw",
            };

        case "LWEA":
            return {
                "html": "<p>Loads a word (32 bits) from the word aligned memory location that results from adding the contents of registers rAX and rBX. The data is placed in least significant word of register rDX and the most significant word (if any) is cleared. If the R bit is set, the bytes in the loaded word are reversed, loading data with the opposite endianness of the endianness defined by the E bit (if virtual protected mode is enabled). If the EA bit is set, an extended address is used, formed by concatenating rA and rB instead of adding them. A data TLB miss exception occurs if virtual protected mode is enabled, and a valid translation entry corresponding to the address is not found in the TLB. A data storage exception occurs if access is prevented by a no-access-allowed zone protection. This only applies to accesses with user mode and virtual protected mode enabled. An unaligned data access exception occurs if the two least significant bits in the address are not zero. A privileged instruction error occurs if the EA bit is set, Physical Address Extension (PAE) is enabled, and the instruction is not explicitly allowed.</p>",
                "tooltip": "Load Word",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/lw",
            };

        case "LWI":
            return {
                "html": "<p>Loads a word (32 bits) from the word aligned memory location that results from adding the contents of register rAX and the sign-extended value IMM. The data is placed in the least significant word of register rDX and the most significant word (if any) is cleared. A data TLB miss exception occurs if virtual protected mode is enabled, and a valid translation entry corresponding to the address is not found in the TLB. A data storage exception occurs if access is prevented by a no-access-allowed zone protection. This only applies to accesses with user mode and virtual protected mode enabled. An unaligned data access exception occurs if the two least significant bits in the address are not zero</p>",
                "tooltip": "Load Word Immediate",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/lwi",
            };

        case "LWR":
            return {
                "html": "<p>Loads a word (32 bits) from the word aligned memory location that results from adding the contents of registers rAX and rBX. The data is placed in least significant word of register rDX and the most significant word (if any) is cleared. If the R bit is set, the bytes in the loaded word are reversed, loading data with the opposite endianness of the endianness defined by the E bit (if virtual protected mode is enabled). If the EA bit is set, an extended address is used, formed by concatenating rA and rB instead of adding them. A data TLB miss exception occurs if virtual protected mode is enabled, and a valid translation entry corresponding to the address is not found in the TLB. A data storage exception occurs if access is prevented by a no-access-allowed zone protection. This only applies to accesses with user mode and virtual protected mode enabled. An unaligned data access exception occurs if the two least significant bits in the address are not zero. A privileged instruction error occurs if the EA bit is set, Physical Address Extension (PAE) is enabled, and the instruction is not explicitly allowed.</p>",
                "tooltip": "Load Word",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/lw",
            };

        case "LWX":
            return {
                "html": "<p>Loads a word (32 bits) from the word aligned memory location that results from adding the contents of registers rA and rB. The data is placed in register rD, and the reservation bit is set. If an AXI4 interconnect with exclusive access enabled is used, and the interconnect response is not EXOKAY, the carry flag (MSR[C]) is set; otherwise the carry flag is cleared. A data TLB miss exception occurs if virtual protected mode is enabled, and a valid translation entry corresponding to the address is not found in the TLB. A data storage exception occurs if access is prevented by a no-access-allowed zone protection. This only applies to accesses with user mode and virtual protected mode enabled. An unaligned data access exception will not occur, even if the two least significant bits in the address are not zero. A data bus exception can occur when an AXI4 interconnect with exclusive access enabled is used, and the interconnect response is not EXOKAY, which means that an exclusive access cannot be handled. Enabling AXI exclusive access ensures that the operation is protected from other bus masters, but requires that the addressed slave supports exclusive access. When exclusive access is not enabled, only the internal reservation bit is used. Exclusive access is enabled using the two parameters C_M_AXI_DP_EXCLUSIVE_ACCESS and C_M_AXI_DC_EXCLUSIVE_ACCESS for the peripheral and cache interconnect, respectively.</p>",
                "tooltip": "Load Word Exclusive",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/lwx",
            };

        case "MBAR":
            return {
                "html": "<p>This instruction ensures that outstanding memory accesses on memory interfaces are completed before any subsequent instructions are executed. This is necessary to guarantee that self-modifying code is handled correctly, and that a DMA transfer can be safely started. With self-modifying code, it is necessary to first use an MBAR instruction to wait for data accesses, which can be done by setting IMM to 1, and then use another MBAR instruction to clear the Branch Target Cache and empty the instruction prefetch buffer, which can be done by setting IMM to 2. To ensure that data to be read by a DMA unit has been written to memory, it is only necessary to wait for data accesses, which can be done by setting IMM to 1. When MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) this instruction is privileged when the most significant bit in IMM is set to 1. This means that if the instruction is attempted in User Mode (MSR[UM] = 1) a Privileged Instruction exception occurs. When the two most significant bits in IMM are set to 10 (Sleep), 01 (Hibernate), or 11 (Suspend) and no exception occurs, MicroBlaze enters sleep mode after all outstanding accesses have been completed. and sets the Sleep, Hibernate or Suspend output signal respectively to indicate this. The pipeline is halted, and MicroBlaze will not continue execution until a bit in the Wakeup input signal is asserted.</p>",
                "tooltip": "Memory Barrier",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/mbar",
            };

        case "MFS":
            return {
                "html": "<p>Copies the contents of the special purpose register rS into register rD. The special purpose registers TLBLO and TLBHI are used to copy the contents of the Unified TLB entry indexed by TLBX. If the E bit is set, the extended part of the special register is moved. The EAR, PVR[8] and PVR[9} registers have extended parts when extended addressing is enabled (C_ADDR_SIZE &gt; 32), and the TLBLO, PVR[6] and PVR[7] registers have extended parts when Physical Address Extension (PAE) is enabled.</p>",
                "tooltip": "Move From Special Purpose Register",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/mfs",
            };

        case "MFSE":
            return {
                "html": "<p>Copies the contents of the special purpose register rS into register rD. The special purpose registers TLBLO and TLBHI are used to copy the contents of the Unified TLB entry indexed by TLBX. If the E bit is set, the extended part of the special register is moved. The EAR, PVR[8] and PVR[9} registers have extended parts when extended addressing is enabled (C_ADDR_SIZE &gt; 32), and the TLBLO, PVR[6] and PVR[7] registers have extended parts when Physical Address Extension (PAE) is enabled.</p>",
                "tooltip": "0 E 0 0 0 1 0",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/mfs",
            };

        case "MSRCLR":
            return {
                "html": "<p>Copies the contents of the special purpose register MSR into register rD. Bit positions in the IMM value that are 1 are cleared in the MSR. Bit positions that are 0 in the IMM value are left untouched. When MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) this instruction is privileged for all IMM values except those only affecting C. This means that if the instruction is attempted in User Mode (MSR[UM] = 1) in this case a Privileged Instruction exception occurs.</p>",
                "tooltip": "Read MSR and clear bits in MSR",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/msrclr",
            };

        case "MSRSET":
            return {
                "html": "<p>Copies the contents of the special purpose register MSR into register rD. Bit positions in the IMM value that are 1 are set in the MSR. Bit positions that are 0 in the IMM value are left untouched. When MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) this instruction is privileged for all IMM values except those only affecting C. This means that if the instruction is attempted in User Mode (MSR[UM] = 1) in this case a Privileged Instruction exception occurs. With low-latency interrupt mode (C_USE_INTERRUPT = 2), the Interrupt_Ack output port is set to 11 if the MSR{IE] bit is set by executing this instruction.</p>",
                "tooltip": "Read MSR and set bits in MSR",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/msrset",
            };

        case "MTS":
            return {
                "html": "<p>Copies the contents of register rD into the special purpose register rS. The special purpose registers TLBLO and TLBHI are used to copy to the Unified TLB entry indexed by TLBX. If the E bit is set, the extended part of the special register is moved. The TLBLO register has an extended part when the Physical Address Extension (PAE) is enabled. When MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) this instruction is privileged. This means that if the instruction is attempted in User Mode (MSR[UM] = 1) a Privileged Instruction exception occurs. With low-latency interrupt mode (C_USE_INTERRUPT = 2), the Interrupt_Ack output port is set to 11 if the MSR{IE] bit is set by executing this instruction.</p>",
                "tooltip": "Move To Special Purpose Register",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/mts",
            };

        case "MTSE":
            return {
                "html": "<p>Copies the contents of register rD into the special purpose register rS. The special purpose registers TLBLO and TLBHI are used to copy to the Unified TLB entry indexed by TLBX. If the E bit is set, the extended part of the special register is moved. The TLBLO register has an extended part when the Physical Address Extension (PAE) is enabled. When MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) this instruction is privileged. This means that if the instruction is attempted in User Mode (MSR[UM] = 1) a Privileged Instruction exception occurs. With low-latency interrupt mode (C_USE_INTERRUPT = 2), the Interrupt_Ack output port is set to 11 if the MSR{IE] bit is set by executing this instruction.</p>",
                "tooltip": "1 0 0 1 0 1 0 E 0 0 0",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/mts",
            };

        case "MUL":
            return {
                "html": "<p>Multiplies the contents of registers rA and rB and puts the result in register rD. This is a 32-bit by 32- bit multiplication that will produce a 64-bit result. The least significant word of this value is placed in rD. The most significant word is discarded.</p>",
                "tooltip": "Multiply",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/mul",
            };

        case "MULH":
            return {
                "html": "<p>Multiplies the contents of registers rA and rB and puts the result in register rD. This is a 32-bit by 32- bit signed multiplication that will produce a 64-bit result. The most significant word of this value is placed in rD. The least significant word is discarded.</p>",
                "tooltip": "Multiply High",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/mulh",
            };

        case "MULHSU":
            return {
                "html": "<p>Multiplies the contents of registers rA and rB and puts the result in register rD. This is a 32-bit signed by 32-bit unsigned multiplication that will produce a 64-bit signed result. The most significant word of this value is placed in rD. The least significant word is discarded.</p>",
                "tooltip": "Multiply High Signed Unsigned",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/mulhsu",
            };

        case "MULHU":
            return {
                "html": "<p>Multiplies the contents of registers rA and rB and puts the result in register rD. This is a 32-bit by 32- bit unsigned multiplication that will produce a 64-bit unsigned result. The most significant word of this value is placed in rD. The least significant word is discarded.</p>",
                "tooltip": "Multiply High Unsigned",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/mulhu",
            };

        case "MULI":
            return {
                "html": "<p>Multiplies the contents of registers rA and the value IMM, sign-extended to 32 bits; and puts the result in register rD. This is a 32-bit by 32-bit multiplication that will produce a 64-bit result. The least significant word of this value is placed in rD. The most significant word is discarded.</p>",
                "tooltip": "Multiply Immediate",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/muli",
            };

        case "NAPUT":
            return {
                "html": "<p>MicroBlaze will write the value from register rA to the link x interface. If the available number of links set by C_FSL_LINKS is less than or equal to FSLx, link 0 is used. The put instruction has 16 variants. The blocking versions (when ‘n’ is ‘0’) will stall MicroBlaze until there is space available in the interface. The non-blocking versions will not stall MicroBlaze and will set carry to ‘0’ if space was available and to ‘1’ if no space was available. All data put instructions (when ‘c’ is ‘0’) will set the control bit to the interface to ‘0’ and all control put instructions (when ‘c’ is ‘1’) will set the control bit to ‘1’. The test versions (when ‘t’ bit is ‘1’) will be handled as the normal case, except that the write signal to the link is not asserted (thus no source register is required). Atomic versions (when ‘a’ bit is ‘1’) are not interruptible. Each atomic instruction prevents the subsequent instruction from being interrupted. This means that a sequence of atomic instructions can be grouped together without an interrupt breaking the program flow. However, note that exceptions might still occur. When MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) and not explicitly allowed by setting C_MMU_PRIVILEGED_INSTR to 1 these instructions are privileged. This means that if these instructions are attempted in User Mode (MSR[UM] = 1) a Privileged Instruction exception occurs.</p>",
                "tooltip": "Put to stream interface",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/put",
            };

        case "NAPUTD":
            return {
                "html": "<p>MicroBlaze will write the value from register rA to the link interface defined by the four least significant bits in rB. If the available number of links set by C_FSL_LINKS is less than or equal to the four least significant bits in rB, link 0 is used. The putd instruction has 16 variants. The blocking versions (when ‘n’ is ‘0’) will stall MicroBlaze until there is space available in the interface. The non-blocking versions will not stall MicroBlaze and will set carry to ‘0’ if space was available and to ‘1’ if no space was available. All data putd instructions (when ‘c’ is ‘0’) will set the control bit to the interface to ‘0’ and all control putd instructions (when ‘c’ is ‘1’) will set the control bit to ‘1’. The test versions (when ‘t’ bit is ‘1’) will be handled as the normal case, except that the write signal to the link is not asserted (thus no source register is required). Atomic versions (when ‘a’ bit is ‘1’) are not interruptible. Each atomic instruction prevents the subsequent instruction from being interrupted. This means that a sequence of atomic instructions can be grouped together without an interrupt breaking the program flow. However, note that exceptions might still occur. When MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) and not explicitly allowed by setting C_MMU_PRIVILEGED_INSTR to 1 these instructions are privileged. This means that if these instructions are attempted in User Mode (MSR[UM] = 1) a Privileged Instruction exception occurs.</p>",
                "tooltip": "Put to stream interface dynamic",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/putd",
            };

        case "NCAPUT":
            return {
                "html": "<p>MicroBlaze will write the value from register rA to the link x interface. If the available number of links set by C_FSL_LINKS is less than or equal to FSLx, link 0 is used. The put instruction has 16 variants. The blocking versions (when ‘n’ is ‘0’) will stall MicroBlaze until there is space available in the interface. The non-blocking versions will not stall MicroBlaze and will set carry to ‘0’ if space was available and to ‘1’ if no space was available. All data put instructions (when ‘c’ is ‘0’) will set the control bit to the interface to ‘0’ and all control put instructions (when ‘c’ is ‘1’) will set the control bit to ‘1’. The test versions (when ‘t’ bit is ‘1’) will be handled as the normal case, except that the write signal to the link is not asserted (thus no source register is required). Atomic versions (when ‘a’ bit is ‘1’) are not interruptible. Each atomic instruction prevents the subsequent instruction from being interrupted. This means that a sequence of atomic instructions can be grouped together without an interrupt breaking the program flow. However, note that exceptions might still occur. When MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) and not explicitly allowed by setting C_MMU_PRIVILEGED_INSTR to 1 these instructions are privileged. This means that if these instructions are attempted in User Mode (MSR[UM] = 1) a Privileged Instruction exception occurs.</p>",
                "tooltip": "Put to stream interface",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/put",
            };

        case "NCAPUTD":
            return {
                "html": "<p>MicroBlaze will write the value from register rA to the link interface defined by the four least significant bits in rB. If the available number of links set by C_FSL_LINKS is less than or equal to the four least significant bits in rB, link 0 is used. The putd instruction has 16 variants. The blocking versions (when ‘n’ is ‘0’) will stall MicroBlaze until there is space available in the interface. The non-blocking versions will not stall MicroBlaze and will set carry to ‘0’ if space was available and to ‘1’ if no space was available. All data putd instructions (when ‘c’ is ‘0’) will set the control bit to the interface to ‘0’ and all control putd instructions (when ‘c’ is ‘1’) will set the control bit to ‘1’. The test versions (when ‘t’ bit is ‘1’) will be handled as the normal case, except that the write signal to the link is not asserted (thus no source register is required). Atomic versions (when ‘a’ bit is ‘1’) are not interruptible. Each atomic instruction prevents the subsequent instruction from being interrupted. This means that a sequence of atomic instructions can be grouped together without an interrupt breaking the program flow. However, note that exceptions might still occur. When MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) and not explicitly allowed by setting C_MMU_PRIVILEGED_INSTR to 1 these instructions are privileged. This means that if these instructions are attempted in User Mode (MSR[UM] = 1) a Privileged Instruction exception occurs.</p>",
                "tooltip": "Put to stream interface dynamic",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/putd",
            };

        case "OR":
            return {
                "html": "<p>The contents of register rA are ORed with the contents of register rB; the result is placed into register rD.</p>",
                "tooltip": "Logical OR",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/or",
            };

        case "ORI":
            return {
                "html": "<p>The contents of register rA are ORed with the extended IMM field, sign-extended to 32 bits; the result is placed into register rD.</p>",
                "tooltip": "Logical OR with Immediate",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/ori",
            };

        case "PCMPBF":
            return {
                "html": "<p>The contents of register rA are bytewise compared with the contents in register rB. • rD is loaded with the position of the first matching byte pair, starting with MSB as position 1, and comparing until LSB as position 4 • If none of the byte pairs match, rD is set to 0</p>",
                "tooltip": "Pattern Compare Byte Find",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/pcmpbf",
            };

        case "PUT":
            return {
                "html": "<p>MicroBlaze will write the value from register rA to the link x interface. If the available number of links set by C_FSL_LINKS is less than or equal to FSLx, link 0 is used. The put instruction has 16 variants. The blocking versions (when ‘n’ is ‘0’) will stall MicroBlaze until there is space available in the interface. The non-blocking versions will not stall MicroBlaze and will set carry to ‘0’ if space was available and to ‘1’ if no space was available. All data put instructions (when ‘c’ is ‘0’) will set the control bit to the interface to ‘0’ and all control put instructions (when ‘c’ is ‘1’) will set the control bit to ‘1’. The test versions (when ‘t’ bit is ‘1’) will be handled as the normal case, except that the write signal to the link is not asserted (thus no source register is required). Atomic versions (when ‘a’ bit is ‘1’) are not interruptible. Each atomic instruction prevents the subsequent instruction from being interrupted. This means that a sequence of atomic instructions can be grouped together without an interrupt breaking the program flow. However, note that exceptions might still occur. When MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) and not explicitly allowed by setting C_MMU_PRIVILEGED_INSTR to 1 these instructions are privileged. This means that if these instructions are attempted in User Mode (MSR[UM] = 1) a Privileged Instruction exception occurs.</p>",
                "tooltip": "Put to stream interface",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/put",
            };

        case "PUTD":
            return {
                "html": "<p>MicroBlaze will write the value from register rA to the link interface defined by the four least significant bits in rB. If the available number of links set by C_FSL_LINKS is less than or equal to the four least significant bits in rB, link 0 is used. The putd instruction has 16 variants. The blocking versions (when ‘n’ is ‘0’) will stall MicroBlaze until there is space available in the interface. The non-blocking versions will not stall MicroBlaze and will set carry to ‘0’ if space was available and to ‘1’ if no space was available. All data putd instructions (when ‘c’ is ‘0’) will set the control bit to the interface to ‘0’ and all control putd instructions (when ‘c’ is ‘1’) will set the control bit to ‘1’. The test versions (when ‘t’ bit is ‘1’) will be handled as the normal case, except that the write signal to the link is not asserted (thus no source register is required). Atomic versions (when ‘a’ bit is ‘1’) are not interruptible. Each atomic instruction prevents the subsequent instruction from being interrupted. This means that a sequence of atomic instructions can be grouped together without an interrupt breaking the program flow. However, note that exceptions might still occur. When MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) and not explicitly allowed by setting C_MMU_PRIVILEGED_INSTR to 1 these instructions are privileged. This means that if these instructions are attempted in User Mode (MSR[UM] = 1) a Privileged Instruction exception occurs.</p>",
                "tooltip": "Put to stream interface dynamic",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/putd",
            };

        case "RSUB":
            return {
                "html": "<p>The contents of register rA are subtracted from the contents of register rB and the result is placed into register rD. Bit 3 of the instruction (labeled as K in the figure) is set to one for the mnemonic rsubk. Bit 4 of the instruction (labeled as C in the figure) is set to one for the mnemonic rsubc. Both bits are set to one for the mnemonic rsubkc. When an rsub instruction has bit 3 set (rsubk, rsubkc), the carry flag will Keep its previous value regardless of the outcome of the execution of the instruction. If bit 3 is cleared (rsub, rsubc), then the carry flag will be affected by the execution of the instruction. When bit 4 of the instruction is set to one (rsubc, rsubkc), the content of the carry flag (MSR[C]) affects the execution of the instruction. When bit 4 is cleared (rsub, rsubk), the content of the carry flag does not affect the execution of the instruction (providing a normal subtraction).</p>",
                "tooltip": "Subtract",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/rsub",
            };

        case "RSUBC":
            return {
                "html": "<p>The contents of register rA are subtracted from the contents of register rB and the result is placed into register rD. Bit 3 of the instruction (labeled as K in the figure) is set to one for the mnemonic rsubk. Bit 4 of the instruction (labeled as C in the figure) is set to one for the mnemonic rsubc. Both bits are set to one for the mnemonic rsubkc. When an rsub instruction has bit 3 set (rsubk, rsubkc), the carry flag will Keep its previous value regardless of the outcome of the execution of the instruction. If bit 3 is cleared (rsub, rsubc), then the carry flag will be affected by the execution of the instruction. When bit 4 of the instruction is set to one (rsubc, rsubkc), the content of the carry flag (MSR[C]) affects the execution of the instruction. When bit 4 is cleared (rsub, rsubk), the content of the carry flag does not affect the execution of the instruction (providing a normal subtraction).</p>",
                "tooltip": "Subtract with Carry",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/rsub",
            };

        case "RSUBI":
            return {
                "html": "<p>The contents of register rA are subtracted from the value of IMM, sign-extended to 32 bits, and the result is placed into register rD. Bit 3 of the instruction (labeled as K in the figure) is set to one for the mnemonic rsubik. Bit 4 of the instruction (labeled as C in the figure) is set to one for the mnemonic rsubic. Both bits are set to one for the mnemonic rsubikc. When an rsubi instruction has bit 3 set (rsubik, rsubikc), the carry flag will Keep its previous value regardless of the outcome of the execution of the instruction. If bit 3 is cleared (rsubi, rsubic), then the carry flag will be affected by the execution of the instruction. When bit 4 of the instruction is set to one (rsubic, rsubikc), the content of the carry flag (MSR[C]) affects the execution of the instruction. When bit 4 is cleared (rsubi, rsubik), the content of the carry flag does not affect the execution of the instruction (providing a normal subtraction).</p>",
                "tooltip": "Subtract Immediate",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/rsubi",
            };

        case "RSUBIC":
            return {
                "html": "<p>The contents of register rA are subtracted from the value of IMM, sign-extended to 32 bits, and the result is placed into register rD. Bit 3 of the instruction (labeled as K in the figure) is set to one for the mnemonic rsubik. Bit 4 of the instruction (labeled as C in the figure) is set to one for the mnemonic rsubic. Both bits are set to one for the mnemonic rsubikc. When an rsubi instruction has bit 3 set (rsubik, rsubikc), the carry flag will Keep its previous value regardless of the outcome of the execution of the instruction. If bit 3 is cleared (rsubi, rsubic), then the carry flag will be affected by the execution of the instruction. When bit 4 of the instruction is set to one (rsubic, rsubikc), the content of the carry flag (MSR[C]) affects the execution of the instruction. When bit 4 is cleared (rsubi, rsubik), the content of the carry flag does not affect the execution of the instruction (providing a normal subtraction).</p>",
                "tooltip": "Subtract Immediate with Carry",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/rsubi",
            };

        case "RSUBIK":
            return {
                "html": "<p>The contents of register rA are subtracted from the value of IMM, sign-extended to 32 bits, and the result is placed into register rD. Bit 3 of the instruction (labeled as K in the figure) is set to one for the mnemonic rsubik. Bit 4 of the instruction (labeled as C in the figure) is set to one for the mnemonic rsubic. Both bits are set to one for the mnemonic rsubikc. When an rsubi instruction has bit 3 set (rsubik, rsubikc), the carry flag will Keep its previous value regardless of the outcome of the execution of the instruction. If bit 3 is cleared (rsubi, rsubic), then the carry flag will be affected by the execution of the instruction. When bit 4 of the instruction is set to one (rsubic, rsubikc), the content of the carry flag (MSR[C]) affects the execution of the instruction. When bit 4 is cleared (rsubi, rsubik), the content of the carry flag does not affect the execution of the instruction (providing a normal subtraction).</p>",
                "tooltip": "Subtract Immediate and Keep Carry",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/rsubi",
            };

        case "RSUBIKC":
            return {
                "html": "<p>The contents of register rA are subtracted from the value of IMM, sign-extended to 32 bits, and the result is placed into register rD. Bit 3 of the instruction (labeled as K in the figure) is set to one for the mnemonic rsubik. Bit 4 of the instruction (labeled as C in the figure) is set to one for the mnemonic rsubic. Both bits are set to one for the mnemonic rsubikc. When an rsubi instruction has bit 3 set (rsubik, rsubikc), the carry flag will Keep its previous value regardless of the outcome of the execution of the instruction. If bit 3 is cleared (rsubi, rsubic), then the carry flag will be affected by the execution of the instruction. When bit 4 of the instruction is set to one (rsubic, rsubikc), the content of the carry flag (MSR[C]) affects the execution of the instruction. When bit 4 is cleared (rsubi, rsubik), the content of the carry flag does not affect the execution of the instruction (providing a normal subtraction).</p>",
                "tooltip": "Subtract Immediate with Carry and Keep Carry",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/rsubi",
            };

        case "RSUBK":
            return {
                "html": "<p>The contents of register rA are subtracted from the contents of register rB and the result is placed into register rD. Bit 3 of the instruction (labeled as K in the figure) is set to one for the mnemonic rsubk. Bit 4 of the instruction (labeled as C in the figure) is set to one for the mnemonic rsubc. Both bits are set to one for the mnemonic rsubkc. When an rsub instruction has bit 3 set (rsubk, rsubkc), the carry flag will Keep its previous value regardless of the outcome of the execution of the instruction. If bit 3 is cleared (rsub, rsubc), then the carry flag will be affected by the execution of the instruction. When bit 4 of the instruction is set to one (rsubc, rsubkc), the content of the carry flag (MSR[C]) affects the execution of the instruction. When bit 4 is cleared (rsub, rsubk), the content of the carry flag does not affect the execution of the instruction (providing a normal subtraction).</p>",
                "tooltip": "Subtract and Keep Carry",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/rsub",
            };

        case "RSUBKC":
            return {
                "html": "<p>The contents of register rA are subtracted from the contents of register rB and the result is placed into register rD. Bit 3 of the instruction (labeled as K in the figure) is set to one for the mnemonic rsubk. Bit 4 of the instruction (labeled as C in the figure) is set to one for the mnemonic rsubc. Both bits are set to one for the mnemonic rsubkc. When an rsub instruction has bit 3 set (rsubk, rsubkc), the carry flag will Keep its previous value regardless of the outcome of the execution of the instruction. If bit 3 is cleared (rsub, rsubc), then the carry flag will be affected by the execution of the instruction. When bit 4 of the instruction is set to one (rsubc, rsubkc), the content of the carry flag (MSR[C]) affects the execution of the instruction. When bit 4 is cleared (rsub, rsubk), the content of the carry flag does not affect the execution of the instruction (providing a normal subtraction).</p>",
                "tooltip": "Subtract with Carry and Keep Carry",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/rsub",
            };

        case "RTBD":
            return {
                "html": "<p>Return from break will branch to the location specified by the contents of rAX plus the sign-extended IMM field. It will also enable breaks after execution by clearing the BIP flag in the MSR. This instruction always has a delay slot. The instruction following the RTBD is always executed before the branch target. That delay slot instruction has breaks disabled. When MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) this instruction is privileged. This means that if the instruction is attempted in User Mode (MSR[UM] = 1) a Privileged Instruction exception occurs.</p>",
                "tooltip": "Return from Break",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/rtbd",
            };

        case "RTED":
            return {
                "html": "<p>Return from exception will branch to the location specified by the contents of rAX plus the sign- extended IMM field. The instruction will also enable exceptions after execution. This instruction always has a delay slot. The instruction following the RTED is always executed before the branch target. When MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) this instruction is privileged. This means that if the instruction is attempted in User Mode (MSR[UM] = 1) a Privileged Instruction exception occurs.</p>",
                "tooltip": "Return from Exception",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/rted",
            };

        case "RTID":
            return {
                "html": "<p>Return from interrupt will branch to the location specified by the contents of rAX plus the sign- extended IMM field. It will also enable interrupts after execution. This instruction always has a delay slot. The instruction following the RTID is always executed before the branch target. That delay slot instruction has interrupts disabled. When MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) this instruction is privileged. This means that if the instruction is attempted in User Mode (MSR[UM] = 1) a Privileged Instruction exception occurs. With low-latency interrupt mode (C_USE_INTERRUPT = 2), the Interrupt_Ack output port is set to 10 when this instruction is executed, and subsequently to 11 when the MSR{IE] bit is set.</p>",
                "tooltip": "Return from Interrupt",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/rtid",
            };

        case "RTSD":
            return {
                "html": "<p>Return from subroutine will branch to the location specified by the contents of rAX plus the sign- extended IMM field. This instruction always has a delay slot. The instruction following the RTSD is always executed before the branch target.</p>",
                "tooltip": "Return from Subroutine",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/rtsd",
            };

        case "SB":
            return {
                "html": "<p>Stores the contents of the least significant byte of register rD, into the memory location that results from adding the contents of registers rAX and rBX. If the R bit is set, a byte reversed memory location is used, storing data with the opposite endianness of the endianness defined by the E bit (if virtual protected mode is enabled). If the EA bit is set, an extended address is used, formed by concatenating rA and rB instead of adding them. A data TLB miss exception occurs if virtual protected mode is enabled, and a valid translation entry corresponding to the address is not found in the TLB. A data storage exception occurs if virtual protected mode is enabled, and access is prevented by no- access-allowed or read-only zone protection. No-access-allowed can only occur in user mode. A privileged instruction error occurs if the EA bit is set, Physical Address Extension (PAE) is enabled, and the instruction is not explicitly allowed.</p>",
                "tooltip": "Store Byte",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/sb",
            };

        case "SBEA":
            return {
                "html": "<p>Stores the contents of the least significant byte of register rD, into the memory location that results from adding the contents of registers rAX and rBX. If the R bit is set, a byte reversed memory location is used, storing data with the opposite endianness of the endianness defined by the E bit (if virtual protected mode is enabled). If the EA bit is set, an extended address is used, formed by concatenating rA and rB instead of adding them. A data TLB miss exception occurs if virtual protected mode is enabled, and a valid translation entry corresponding to the address is not found in the TLB. A data storage exception occurs if virtual protected mode is enabled, and access is prevented by no- access-allowed or read-only zone protection. No-access-allowed can only occur in user mode. A privileged instruction error occurs if the EA bit is set, Physical Address Extension (PAE) is enabled, and the instruction is not explicitly allowed.</p>",
                "tooltip": "Store Byte",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/sb",
            };

        case "SBI":
            return {
                "html": "<p>Stores the contents of the least significant byte of register rD, into the memory location that results from adding the contents of register rAX and the sign-extended IMM value. A data TLB miss exception occurs if virtual protected mode is enabled, and a valid translation entry corresponding to the address is not found in the TLB. A data storage exception occurs if virtual protected mode is enabled, and access is prevented by no- access-allowed or read-only zone protection. No-access-allowed can only occur in user mode.</p>",
                "tooltip": "Store Byte Immediate",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/sbi",
            };

        case "SBR":
            return {
                "html": "<p>Stores the contents of the least significant byte of register rD, into the memory location that results from adding the contents of registers rAX and rBX. If the R bit is set, a byte reversed memory location is used, storing data with the opposite endianness of the endianness defined by the E bit (if virtual protected mode is enabled). If the EA bit is set, an extended address is used, formed by concatenating rA and rB instead of adding them. A data TLB miss exception occurs if virtual protected mode is enabled, and a valid translation entry corresponding to the address is not found in the TLB. A data storage exception occurs if virtual protected mode is enabled, and access is prevented by no- access-allowed or read-only zone protection. No-access-allowed can only occur in user mode. A privileged instruction error occurs if the EA bit is set, Physical Address Extension (PAE) is enabled, and the instruction is not explicitly allowed.</p>",
                "tooltip": "Store Byte",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/sb",
            };

        case "SEXT16":
            return {
                "html": "<p>This instruction sign-extends a halfword (16 bits) into a word (32 bits). Bit 16 in rA will be copied into bits 0-15 of rD. Bits 16-31 in rA will be copied into bits 16-31 of rD.</p>",
                "tooltip": "Sign Extend Halfword",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/sext16",
            };

        case "SEXT8":
            return {
                "html": "<p>This instruction sign-extends a byte (8 bits) into a word (32 bits). Bit 24 in rA will be copied into bits 0-23 of rD. Bits 24-31 in rA will be copied into bits 24-31 of rD.</p>",
                "tooltip": "Sign Extend Byte",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/sext8",
            };

        case "SH":
            return {
                "html": "<p>Stores the contents of the least significant halfword of register rD, into the halfword aligned memory location that results from adding the contents of registers rAX and rBX. If the R bit is set, a halfword reversed memory location is used and the two bytes in the halfword are reversed, storing data with the opposite endianness of the endianness defined by the E bit (if virtual protected mode is enabled). If the EA bit is set, an extended address is used, formed by concatenating rA and rB instead of adding them. A data TLB miss exception occurs if virtual protected mode is enabled, and a valid translation entry corresponding to the address is not found in the TLB. A data storage exception occurs if virtual protected mode is enabled, and access is prevented by no- access-allowed or read-only zone protection. No-access-allowed can only occur in user mode. An unaligned data access exception occurs if the least significant bit in the address is not zero. A privileged instruction error occurs if the EA bit is set, Physical Address Extension (PAE) is enabled, and the instruction is not explicitly allowed.</p>",
                "tooltip": "Store Halfword",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/sh",
            };

        case "SHEA":
            return {
                "html": "<p>Stores the contents of the least significant halfword of register rD, into the halfword aligned memory location that results from adding the contents of registers rAX and rBX. If the R bit is set, a halfword reversed memory location is used and the two bytes in the halfword are reversed, storing data with the opposite endianness of the endianness defined by the E bit (if virtual protected mode is enabled). If the EA bit is set, an extended address is used, formed by concatenating rA and rB instead of adding them. A data TLB miss exception occurs if virtual protected mode is enabled, and a valid translation entry corresponding to the address is not found in the TLB. A data storage exception occurs if virtual protected mode is enabled, and access is prevented by no- access-allowed or read-only zone protection. No-access-allowed can only occur in user mode. An unaligned data access exception occurs if the least significant bit in the address is not zero. A privileged instruction error occurs if the EA bit is set, Physical Address Extension (PAE) is enabled, and the instruction is not explicitly allowed.</p>",
                "tooltip": "Store Halfword",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/sh",
            };

        case "SHI":
            return {
                "html": "<p>Stores the contents of the least significant halfword of register rD, into the halfword aligned memory location that results from adding the contents of register rAX and the sign-extended IMM value. A data TLB miss exception occurs if virtual protected mode is enabled, and a valid translation entry corresponding to the address is not found in the TLB. A data storage exception occurs if virtual protected mode is enabled, and access is prevented by no-access-allowed or read-only zone protection. No-access-allowed can only occur in user mode. An unaligned data access exception occurs if the least significant bit in the address is not zero.</p>",
                "tooltip": "Store Halfword Immediate",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/shi",
            };

        case "SHR":
            return {
                "html": "<p>Stores the contents of the least significant halfword of register rD, into the halfword aligned memory location that results from adding the contents of registers rAX and rBX. If the R bit is set, a halfword reversed memory location is used and the two bytes in the halfword are reversed, storing data with the opposite endianness of the endianness defined by the E bit (if virtual protected mode is enabled). If the EA bit is set, an extended address is used, formed by concatenating rA and rB instead of adding them. A data TLB miss exception occurs if virtual protected mode is enabled, and a valid translation entry corresponding to the address is not found in the TLB. A data storage exception occurs if virtual protected mode is enabled, and access is prevented by no- access-allowed or read-only zone protection. No-access-allowed can only occur in user mode. An unaligned data access exception occurs if the least significant bit in the address is not zero. A privileged instruction error occurs if the EA bit is set, Physical Address Extension (PAE) is enabled, and the instruction is not explicitly allowed.</p>",
                "tooltip": "Store Halfword",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/sh",
            };

        case "SRA":
            return {
                "html": "<p>Shifts arithmetically the contents of register rA, one bit to the right, and places the result in rD. The most significant bit of rA (that is, the sign bit) placed in the most significant bit of rD. The least significant bit coming out of the shift chain is placed in the Carry flag.</p>",
                "tooltip": "Shift Right Arithmetic",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/sra",
            };

        case "SRC":
            return {
                "html": "<p>Shifts the contents of register rA, one bit to the right, and places the result in rD. The Carry flag is shifted in the shift chain and placed in the most significant bit of rD. The least significant bit coming out of the shift chain is placed in the Carry flag.</p>",
                "tooltip": "Shift Right with Carry",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/src",
            };

        case "SRL":
            return {
                "html": "<p>Shifts logically the contents of register rA, one bit to the right, and places the result in rD. A zero is shifted in the shift chain and placed in the most significant bit of rD. The least significant bit coming out of the shift chain is placed in the Carry flag.</p>",
                "tooltip": "Shift Right Logical",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/srl",
            };

        case "SW":
            return {
                "html": "<p>Stores the contents of register rD, into the word aligned memory location that results from adding the contents of registers rAX and rBX. If the R bit is set, the bytes in the stored word are reversed, storing data with the opposite endianness of the endianness defined by the E bit (if virtual protected mode is enabled). If the EA bit is set, an extended address is used, formed by concatenating rA and rB instead of adding them. A data TLB miss exception occurs if virtual protected mode is enabled, and a valid translation entry corresponding to the address is not found in the TLB. A data storage exception occurs if virtual protected mode is enabled, and access is prevented by no- access-allowed or read-only zone protection. No-access-allowed can only occur in user mode. An unaligned data access exception occurs if the two least significant bits in the address are not zero. A privileged instruction error occurs if the EA bit is set, Physical Address Extension (PAE) is enabled, and the instruction is not explicitly allowed.</p>",
                "tooltip": "Store Word",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/sw",
            };

        case "SWAPB":
            return {
                "html": "<p>Swaps the contents of register rA treated as four bytes, and places the result in rD. This effectively converts the byte sequence in the register between endianness formats, either from little-endian to big-endian or vice versa.</p>",
                "tooltip": "Swap Bytes",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/swapb",
            };

        case "SWAPH":
            return {
                "html": "<p>Swaps the contents of register rA treated as two halfwords, and places the result in rD. This effectively converts the two halfwords in the register between endianness formats, either from little-endian to big-endian or vice versa.</p>",
                "tooltip": "Swap Halfwords",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/swaph",
            };

        case "SWEA":
            return {
                "html": "<p>Stores the contents of register rD, into the word aligned memory location that results from adding the contents of registers rAX and rBX. If the R bit is set, the bytes in the stored word are reversed, storing data with the opposite endianness of the endianness defined by the E bit (if virtual protected mode is enabled). If the EA bit is set, an extended address is used, formed by concatenating rA and rB instead of adding them. A data TLB miss exception occurs if virtual protected mode is enabled, and a valid translation entry corresponding to the address is not found in the TLB. A data storage exception occurs if virtual protected mode is enabled, and access is prevented by no- access-allowed or read-only zone protection. No-access-allowed can only occur in user mode. An unaligned data access exception occurs if the two least significant bits in the address are not zero. A privileged instruction error occurs if the EA bit is set, Physical Address Extension (PAE) is enabled, and the instruction is not explicitly allowed.</p>",
                "tooltip": "Store Word",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/sw",
            };

        case "SWI":
            return {
                "html": "<p>Stores the contents of register rD, into the word aligned memory location that results from adding the contents of registers rAX and the sign-extended IMM value. A data TLB miss exception occurs if virtual protected mode is enabled, and a valid translation entry corresponding to the address is not found in the TLB. A data storage exception occurs if virtual protected mode is enabled, and access is prevented by no- access-allowed or read-only zone protection. No-access-allowed can only occur in user mode. An unaligned data access exception occurs if the two least significant bits in the address are not zero.</p>",
                "tooltip": "Store Word Immediate",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/swi",
            };

        case "SWR":
            return {
                "html": "<p>Stores the contents of register rD, into the word aligned memory location that results from adding the contents of registers rAX and rBX. If the R bit is set, the bytes in the stored word are reversed, storing data with the opposite endianness of the endianness defined by the E bit (if virtual protected mode is enabled). If the EA bit is set, an extended address is used, formed by concatenating rA and rB instead of adding them. A data TLB miss exception occurs if virtual protected mode is enabled, and a valid translation entry corresponding to the address is not found in the TLB. A data storage exception occurs if virtual protected mode is enabled, and access is prevented by no- access-allowed or read-only zone protection. No-access-allowed can only occur in user mode. An unaligned data access exception occurs if the two least significant bits in the address are not zero. A privileged instruction error occurs if the EA bit is set, Physical Address Extension (PAE) is enabled, and the instruction is not explicitly allowed.</p>",
                "tooltip": "Store Word",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/sw",
            };

        case "SWX":
            return {
                "html": "<p>Conditionally stores the contents of register rD, into the word aligned memory location that results from adding the contents of registers rA and rB. If an AXI4 interconnect with exclusive access enabled is used, the store occurs if the interconnect response is EXOKAY, and the reservation bit is set; otherwise the store occurs when the reservation bit is set. The carry flag (MSR[C]) is set if the store does not occur, otherwise it is cleared. The reservation bit is cleared. A data TLB miss exception occurs if virtual protected mode is enabled, and a valid translation entry corresponding to the address is not found in the TLB. A data storage exception occurs if virtual protected mode is enabled, and access is prevented by no- access-allowed or read-only zone protection. No-access-allowed can only occur in user mode. An unaligned data access exception will not occur even if the two least significant bits in the address are not zero. Enabling AXI exclusive access ensures that the operation is protected from other bus masters, but requires that the addressed slave supports exclusive access. When exclusive access is not enabled, only the internal reservation bit is used. Exclusive access is enabled using the two parameters C_M_AXI_DP_EXCLUSIVE_ACCESS and C_M_AXI_DC_EXCLUSIVE_ACCESS for the peripheral and cache interconnect, respectively.</p>",
                "tooltip": "Store Word Exclusive",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/swx",
            };

        case "TNAPUT":
            return {
                "html": "<p>MicroBlaze will write the value from register rA to the link x interface. If the available number of links set by C_FSL_LINKS is less than or equal to FSLx, link 0 is used. The put instruction has 16 variants. The blocking versions (when ‘n’ is ‘0’) will stall MicroBlaze until there is space available in the interface. The non-blocking versions will not stall MicroBlaze and will set carry to ‘0’ if space was available and to ‘1’ if no space was available. All data put instructions (when ‘c’ is ‘0’) will set the control bit to the interface to ‘0’ and all control put instructions (when ‘c’ is ‘1’) will set the control bit to ‘1’. The test versions (when ‘t’ bit is ‘1’) will be handled as the normal case, except that the write signal to the link is not asserted (thus no source register is required). Atomic versions (when ‘a’ bit is ‘1’) are not interruptible. Each atomic instruction prevents the subsequent instruction from being interrupted. This means that a sequence of atomic instructions can be grouped together without an interrupt breaking the program flow. However, note that exceptions might still occur. When MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) and not explicitly allowed by setting C_MMU_PRIVILEGED_INSTR to 1 these instructions are privileged. This means that if these instructions are attempted in User Mode (MSR[UM] = 1) a Privileged Instruction exception occurs.</p>",
                "tooltip": "FSLx",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/put",
            };

        case "TNAPUTD":
            return {
                "html": "<p>MicroBlaze will write the value from register rA to the link interface defined by the four least significant bits in rB. If the available number of links set by C_FSL_LINKS is less than or equal to the four least significant bits in rB, link 0 is used. The putd instruction has 16 variants. The blocking versions (when ‘n’ is ‘0’) will stall MicroBlaze until there is space available in the interface. The non-blocking versions will not stall MicroBlaze and will set carry to ‘0’ if space was available and to ‘1’ if no space was available. All data putd instructions (when ‘c’ is ‘0’) will set the control bit to the interface to ‘0’ and all control putd instructions (when ‘c’ is ‘1’) will set the control bit to ‘1’. The test versions (when ‘t’ bit is ‘1’) will be handled as the normal case, except that the write signal to the link is not asserted (thus no source register is required). Atomic versions (when ‘a’ bit is ‘1’) are not interruptible. Each atomic instruction prevents the subsequent instruction from being interrupted. This means that a sequence of atomic instructions can be grouped together without an interrupt breaking the program flow. However, note that exceptions might still occur. When MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) and not explicitly allowed by setting C_MMU_PRIVILEGED_INSTR to 1 these instructions are privileged. This means that if these instructions are attempted in User Mode (MSR[UM] = 1) a Privileged Instruction exception occurs.</p>",
                "tooltip": "Put to stream interface dynamic",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/putd",
            };

        case "TNCAPUT":
            return {
                "html": "<p>MicroBlaze will write the value from register rA to the link x interface. If the available number of links set by C_FSL_LINKS is less than or equal to FSLx, link 0 is used. The put instruction has 16 variants. The blocking versions (when ‘n’ is ‘0’) will stall MicroBlaze until there is space available in the interface. The non-blocking versions will not stall MicroBlaze and will set carry to ‘0’ if space was available and to ‘1’ if no space was available. All data put instructions (when ‘c’ is ‘0’) will set the control bit to the interface to ‘0’ and all control put instructions (when ‘c’ is ‘1’) will set the control bit to ‘1’. The test versions (when ‘t’ bit is ‘1’) will be handled as the normal case, except that the write signal to the link is not asserted (thus no source register is required). Atomic versions (when ‘a’ bit is ‘1’) are not interruptible. Each atomic instruction prevents the subsequent instruction from being interrupted. This means that a sequence of atomic instructions can be grouped together without an interrupt breaking the program flow. However, note that exceptions might still occur. When MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) and not explicitly allowed by setting C_MMU_PRIVILEGED_INSTR to 1 these instructions are privileged. This means that if these instructions are attempted in User Mode (MSR[UM] = 1) a Privileged Instruction exception occurs.</p>",
                "tooltip": "FSLx",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/put",
            };

        case "TNCAPUTD":
            return {
                "html": "<p>MicroBlaze will write the value from register rA to the link interface defined by the four least significant bits in rB. If the available number of links set by C_FSL_LINKS is less than or equal to the four least significant bits in rB, link 0 is used. The putd instruction has 16 variants. The blocking versions (when ‘n’ is ‘0’) will stall MicroBlaze until there is space available in the interface. The non-blocking versions will not stall MicroBlaze and will set carry to ‘0’ if space was available and to ‘1’ if no space was available. All data putd instructions (when ‘c’ is ‘0’) will set the control bit to the interface to ‘0’ and all control putd instructions (when ‘c’ is ‘1’) will set the control bit to ‘1’. The test versions (when ‘t’ bit is ‘1’) will be handled as the normal case, except that the write signal to the link is not asserted (thus no source register is required). Atomic versions (when ‘a’ bit is ‘1’) are not interruptible. Each atomic instruction prevents the subsequent instruction from being interrupted. This means that a sequence of atomic instructions can be grouped together without an interrupt breaking the program flow. However, note that exceptions might still occur. When MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) and not explicitly allowed by setting C_MMU_PRIVILEGED_INSTR to 1 these instructions are privileged. This means that if these instructions are attempted in User Mode (MSR[UM] = 1) a Privileged Instruction exception occurs.</p>",
                "tooltip": "Put to stream interface dynamic",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/putd",
            };

        case "WDC":
            return {
                "html": "<p>Write into the data cache tag to invalidate or flush a cache line. The mnemonic wdc.flush is used to set the F bit, wdc.clear is used to set the T bit, wdc.clear.ea is used to set the T and EA bits, wdc.ext.flush is used to set the E, F and T bits, and wdc.ext.clear is used to set the E and T bits. When C_DCACHE_USE_WRITEBACK is set to 1: • If the F bits is set, the instruction will flush and invalidate the cache line. • Otherwise, the instruction will only invalidate the cache line and discard any data that has not been written to memory. • If the T bit is set, only a cache line with a matching address is invalidated: ° If the EA bit is set register rA concatenated with rB is the extended address of the affected cache line. ° Otherwise, register rA added with rB is the address of the affected cache line. The EA bit is only taken into account when the parameter C_ADDR_SIZE &gt; 32. • ° The E bit is not taken into account. • The F and T bits cannot be used at the same time. When C_DCACHE_USE_WRITEBACK is cleared to 0: • If the E bit is not set, the instruction will invalidate the cache line. Register rA contains the address of the affected cache line, and the register rB value is not used. • Otherwise, MicroBlaze will request that the matching address in an external cache should be invalidated or flushed, depending on the value of the F bit, and invalidate the internal affected cache line. Register rA added with rB is the address in the external cache, and of the affected cache line. • The E bit is only taken into account when the parameter C_INTERCONNECT is set to 3 (ACE). When MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) the instruction is privileged. This means that if the instruction is attempted in User Mode (MSR[UM] = 1) a Privileged Instruction exception occurs.</p>",
                "tooltip": "Write to Data Cache",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/wdc",
            };

        case "WDC.CLEAR":
            return {
                "html": "<p>Write into the data cache tag to invalidate or flush a cache line. The mnemonic wdc.flush is used to set the F bit, wdc.clear is used to set the T bit, wdc.clear.ea is used to set the T and EA bits, wdc.ext.flush is used to set the E, F and T bits, and wdc.ext.clear is used to set the E and T bits. When C_DCACHE_USE_WRITEBACK is set to 1: • If the F bits is set, the instruction will flush and invalidate the cache line. • Otherwise, the instruction will only invalidate the cache line and discard any data that has not been written to memory. • If the T bit is set, only a cache line with a matching address is invalidated: ° If the EA bit is set register rA concatenated with rB is the extended address of the affected cache line. ° Otherwise, register rA added with rB is the address of the affected cache line. The EA bit is only taken into account when the parameter C_ADDR_SIZE &gt; 32. • ° The E bit is not taken into account. • The F and T bits cannot be used at the same time. When C_DCACHE_USE_WRITEBACK is cleared to 0: • If the E bit is not set, the instruction will invalidate the cache line. Register rA contains the address of the affected cache line, and the register rB value is not used. • Otherwise, MicroBlaze will request that the matching address in an external cache should be invalidated or flushed, depending on the value of the F bit, and invalidate the internal affected cache line. Register rA added with rB is the address in the external cache, and of the affected cache line. • The E bit is only taken into account when the parameter C_INTERCONNECT is set to 3 (ACE). When MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) the instruction is privileged. This means that if the instruction is attempted in User Mode (MSR[UM] = 1) a Privileged Instruction exception occurs.</p>",
                "tooltip": "Write to Data Cache",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/wdc",
            };

        case "WDC.CLEAR.EA":
            return {
                "html": "<p>Write into the data cache tag to invalidate or flush a cache line. The mnemonic wdc.flush is used to set the F bit, wdc.clear is used to set the T bit, wdc.clear.ea is used to set the T and EA bits, wdc.ext.flush is used to set the E, F and T bits, and wdc.ext.clear is used to set the E and T bits. When C_DCACHE_USE_WRITEBACK is set to 1: • If the F bits is set, the instruction will flush and invalidate the cache line. • Otherwise, the instruction will only invalidate the cache line and discard any data that has not been written to memory. • If the T bit is set, only a cache line with a matching address is invalidated: ° If the EA bit is set register rA concatenated with rB is the extended address of the affected cache line. ° Otherwise, register rA added with rB is the address of the affected cache line. The EA bit is only taken into account when the parameter C_ADDR_SIZE &gt; 32. • ° The E bit is not taken into account. • The F and T bits cannot be used at the same time. When C_DCACHE_USE_WRITEBACK is cleared to 0: • If the E bit is not set, the instruction will invalidate the cache line. Register rA contains the address of the affected cache line, and the register rB value is not used. • Otherwise, MicroBlaze will request that the matching address in an external cache should be invalidated or flushed, depending on the value of the F bit, and invalidate the internal affected cache line. Register rA added with rB is the address in the external cache, and of the affected cache line. • The E bit is only taken into account when the parameter C_INTERCONNECT is set to 3 (ACE). When MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) the instruction is privileged. This means that if the instruction is attempted in User Mode (MSR[UM] = 1) a Privileged Instruction exception occurs.</p>",
                "tooltip": "Write to Data Cache",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/wdc",
            };

        case "WDC.EXT.CLEAR":
            return {
                "html": "<p>Write into the data cache tag to invalidate or flush a cache line. The mnemonic wdc.flush is used to set the F bit, wdc.clear is used to set the T bit, wdc.clear.ea is used to set the T and EA bits, wdc.ext.flush is used to set the E, F and T bits, and wdc.ext.clear is used to set the E and T bits. When C_DCACHE_USE_WRITEBACK is set to 1: • If the F bits is set, the instruction will flush and invalidate the cache line. • Otherwise, the instruction will only invalidate the cache line and discard any data that has not been written to memory. • If the T bit is set, only a cache line with a matching address is invalidated: ° If the EA bit is set register rA concatenated with rB is the extended address of the affected cache line. ° Otherwise, register rA added with rB is the address of the affected cache line. The EA bit is only taken into account when the parameter C_ADDR_SIZE &gt; 32. • ° The E bit is not taken into account. • The F and T bits cannot be used at the same time. When C_DCACHE_USE_WRITEBACK is cleared to 0: • If the E bit is not set, the instruction will invalidate the cache line. Register rA contains the address of the affected cache line, and the register rB value is not used. • Otherwise, MicroBlaze will request that the matching address in an external cache should be invalidated or flushed, depending on the value of the F bit, and invalidate the internal affected cache line. Register rA added with rB is the address in the external cache, and of the affected cache line. • The E bit is only taken into account when the parameter C_INTERCONNECT is set to 3 (ACE). When MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) the instruction is privileged. This means that if the instruction is attempted in User Mode (MSR[UM] = 1) a Privileged Instruction exception occurs.</p>",
                "tooltip": "Write to Data Cache",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/wdc",
            };

        case "WDC.EXT.FLUSH":
            return {
                "html": "<p>Write into the data cache tag to invalidate or flush a cache line. The mnemonic wdc.flush is used to set the F bit, wdc.clear is used to set the T bit, wdc.clear.ea is used to set the T and EA bits, wdc.ext.flush is used to set the E, F and T bits, and wdc.ext.clear is used to set the E and T bits. When C_DCACHE_USE_WRITEBACK is set to 1: • If the F bits is set, the instruction will flush and invalidate the cache line. • Otherwise, the instruction will only invalidate the cache line and discard any data that has not been written to memory. • If the T bit is set, only a cache line with a matching address is invalidated: ° If the EA bit is set register rA concatenated with rB is the extended address of the affected cache line. ° Otherwise, register rA added with rB is the address of the affected cache line. The EA bit is only taken into account when the parameter C_ADDR_SIZE &gt; 32. • ° The E bit is not taken into account. • The F and T bits cannot be used at the same time. When C_DCACHE_USE_WRITEBACK is cleared to 0: • If the E bit is not set, the instruction will invalidate the cache line. Register rA contains the address of the affected cache line, and the register rB value is not used. • Otherwise, MicroBlaze will request that the matching address in an external cache should be invalidated or flushed, depending on the value of the F bit, and invalidate the internal affected cache line. Register rA added with rB is the address in the external cache, and of the affected cache line. • The E bit is only taken into account when the parameter C_INTERCONNECT is set to 3 (ACE). When MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) the instruction is privileged. This means that if the instruction is attempted in User Mode (MSR[UM] = 1) a Privileged Instruction exception occurs.</p>",
                "tooltip": "Write to Data Cache",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/wdc",
            };

        case "WDC.FLUSH":
            return {
                "html": "<p>Write into the data cache tag to invalidate or flush a cache line. The mnemonic wdc.flush is used to set the F bit, wdc.clear is used to set the T bit, wdc.clear.ea is used to set the T and EA bits, wdc.ext.flush is used to set the E, F and T bits, and wdc.ext.clear is used to set the E and T bits. When C_DCACHE_USE_WRITEBACK is set to 1: • If the F bits is set, the instruction will flush and invalidate the cache line. • Otherwise, the instruction will only invalidate the cache line and discard any data that has not been written to memory. • If the T bit is set, only a cache line with a matching address is invalidated: ° If the EA bit is set register rA concatenated with rB is the extended address of the affected cache line. ° Otherwise, register rA added with rB is the address of the affected cache line. The EA bit is only taken into account when the parameter C_ADDR_SIZE &gt; 32. • ° The E bit is not taken into account. • The F and T bits cannot be used at the same time. When C_DCACHE_USE_WRITEBACK is cleared to 0: • If the E bit is not set, the instruction will invalidate the cache line. Register rA contains the address of the affected cache line, and the register rB value is not used. • Otherwise, MicroBlaze will request that the matching address in an external cache should be invalidated or flushed, depending on the value of the F bit, and invalidate the internal affected cache line. Register rA added with rB is the address in the external cache, and of the affected cache line. • The E bit is only taken into account when the parameter C_INTERCONNECT is set to 3 (ACE). When MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) the instruction is privileged. This means that if the instruction is attempted in User Mode (MSR[UM] = 1) a Privileged Instruction exception occurs.</p>",
                "tooltip": "Write to Data Cache",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/wdc",
            };

        case "WIC":
            return {
                "html": "<p>Write into the instruction cache tag to invalidate a cache line. The register rB value is not used. Register rA contains the address of the affected cache line. When MicroBlaze is configured to use an MMU (C_USE_MMU &gt;= 1) this instruction is privileged. This means that if the instruction is attempted in User Mode (MSR[UM] = 1) a Privileged Instruction exception occurs.</p>",
                "tooltip": "Write to Instruction Cache",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/wic",
            };

        case "XOR":
            return {
                "html": "<p>The contents of register rA are XORed with the contents of register rB; the result is placed into register rD.</p>",
                "tooltip": "Logical Exclusive OR",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/xor",
            };

        case "XORI":
            return {
                "html": "<p>The IMM field is extended to 32 bits by concatenating 16 0-bits on the left. The contents of register rA are XOR’ed with the extended IMM field; the result is placed into register rD.</p>",
                "tooltip": "Logical Exclusive OR with Immediate",
                "url": "https://docs.amd.com/r/en-US/ug984-vivado-microblaze-ref/xori",
            };

    }
}
