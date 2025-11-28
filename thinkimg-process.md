# Thinking Process Guidelines

## Table of Contents

- [Thinking Process Guidelines](#thinking-process-guidelines)
  - [Table of Contents](#table-of-contents)
  - [1. Workflow Planning](#1-workflow-planning)
  - [2.1. Board Functions (Hardcoded)](#21-board-functions-hardcoded)
  - [2.2. Board Functions (Generated)](#22-board-functions-generated)
  - [3. Input Functions](#3-input-functions)
  - [4. Movement Functions](#4-movement-functions)
  - [5. Game Rule Functions](#5-game-rule-functions)
  - [6. Game Play Loop](#6-game-play-loop)
- [WRITE YOUR THINKING PROCESS BELOW. ](#write-your-thinking-process-below)

## <span style="font-weight:bold; color: black; background-color: gold; padding: 0.5rem 2rem;">1. Workflow Planning</span>

↳ Draw a flowchart or write steps describing:

<p style="display: flex; align-items: center; gap: 1rem;">
<span style="font-weight:bold; color: wheat; background-color: blue; padding: 0.5rem 2rem; border-radius: 0.5em;">Game start</span>
<span style="color: wheat; font-weight:bold; font-size:2rem; ">→</span>
<span style="font-weight:bold; color: wheat; background-color: blue; padding: 0.5rem 2rem; border-radius: 0.5em;">Read input</span>
<span style="color: wheat; font-weight:bold; font-size:2rem;">→</span>
<span style="font-weight:bold; color: wheat; background-color: blue; padding: 0.5rem 2rem; border-radius: 0.5em;">Update position</span>
<span style="color: wheat; font-weight:bold; font-size:2rem;">→</span>
<span style="font-weight:bold; color: wheat; background-color: blue; padding: 0.5rem 2rem; border-radius: 0.5em;">Check rules</span>
<span style="color: wheat; font-weight:bold; font-size:2rem;">→</span>
<span style="font-weight:bold; color: wheat; background-color: blue; padding: 0.5rem 2rem; border-radius: 0.5em;">End/Continue</span>
</p>

↳ Must include:

- Input/output of each function.
- Edge cases (invalid input, boundaries, hole/hat tiles).

## <span style="font-weight:bold; color: black; background-color: gold; padding: 0.5rem 2rem; margin-top: 1rem; border-buttom: none;">2.1. Board Functions (Hardcoded)</span>

↳ Prints the hardcoded board in terminal.

<span style="font-weight:bold; color: gold;">Thinking process should explain:</span>

- How the board is represented (2D array).
- Tile types (PLAYER, EMPTY, HOLE, HAT).

## <span style="font-weight:bold; color: black; background-color: gold; padding: 0.5rem 2rem;">2.2. Board Functions (Generated)</span>

↳ Creates a random board with player, hat, and holes.
↳ Prints the board in terminal.

<span style="font-weight:bold; color: gold;">Thinking process should explain:</span>

- How the board is represented (2D array).
- Tile types (PLAYER, EMPTY, HOLE, HAT).
- How random placement avoids overlaps.

## <span style="font-weight:bold; color: black; background-color: gold; padding: 0.5rem 2rem;">3. Input Functions</span>

↳ Reads and validates user input (w, a, s, d).
↳ Logs invalid input.

<span style="font-weight:bold; color: gold;">Thinking process should explain:</span>

- Input/output.
- Edge cases (invalid input, boundaries).
- How player position is updated.

## <span style="font-weight:bold; color: black; background-color: gold; padding: 0.5rem 2rem;">4. Movement Functions</span>

↳ Updates playerRow / playerCol based on the move.

<span style="font-weight:bold; color: gold;">Thinking process should explain:</span>

- Input/output.
- Edge cases (invalid input, boundaries).
- How player position is updated.

## <span style="font-weight:bold; color: black; background-color: gold; padding: 0.5rem 2rem;">5. Game Rule Functions</span>

↳ Checks for out-of-bounds, falling into a hole, or finding the hat.

<span style="font-weight:bold; color: pink;">&nbsp;Game Rules:&nbsp;</span>

- Wins by finding the hat.
- Loses by landing in a hole.
- Loses by moving outside the board.

<span style="font-weight:bold; color: gold;">Thinking process should explain:</span>

- How to determine win/loss conditions.
- Handling messages for win/loss conditions.

## <span style="font-weight:bold; color: black; background-color: gold; padding: 0.5rem 2rem;">6. Game Play Loop</span>

↳ Combine all functions into a playable loop.
↳ Ensure messages appear correctly, board prints at start, and invalid input is handled.

<span style="font-weight:bold; color: gold;">Thinking process should explain:</span>

- How to determine win/loss conditions.
- Handling messages for win/loss conditions
- How to update the board when the player moves.

---

# <p style="display: flex; align-items: center; gap: 0.5em;"><span style="font-weight:bold; color: white; background-color: lightSeaGreen; padding: 0.5rem 2rem;">WRITE YOUR THINKING PROCESS BELOW.</span><span style="font-weight:bold; color: white; background-color: lightSeaGreen; padding: 0.5rem 0;">&nbsp;</span></p>

<!-- Thinking Process -->
<!-- 1. Workflow Planning -->
<!-- 2.1. Board Functions (Hardcoded) -->
<!-- 2.2. Board Functions (Generated) -->
<!-- 3. Input Functions -->
<!-- 4. Movement Functions -->
<!-- 5. Game Rule Functions -->
<!-- 6. Game Play Loop -->

[Back to Table of Contents](#table-of-contents)

---
## <span style="font-weight:bold; color: black; background-color: pink; padding: 0.5rem 2rem; margin-top: 1rem; border-buttom: none;">Thinking Process </span>


<span style="font-weight:bold; color: red;">Workflow Planning:</span>

- set board ให้เป็น 3*3
- รับค่าจาก keyboard >> ปุ่ม w , a , s , d
- ตรวจสอบเงื่อนไขให้รับค่าได้แค่ w a s d ถ้าใช่ถึงเดินต่อได้ ถ้าไม่ใช่ ให้ขึ้นข้อความ <span style="color: orange;">SORRY YOU CAN TYPE ONLY W / A / S / D. PLEASE TYPE AGAIN</span> พร้อมกับให้ user พิมพ์ใหม่ได้เลย

↳ ในกรณีที่พิมพ์ถูก w a s d ถึงเดินต่อได้ 
- กรณีเดินไปเจอ hat ถือว่า win เกมจบได้เลย
- กรณีเดินไปเจอ EMPTY ก็จะให้ user ทำการเดินต่อไปได้เรื่อยๆ <span style="font-weight:bold; color: white;">จนกว่าจะจบเกม</span>

↳ วิธีจบเกม มีสองแบบ ** โดยรับค่าแค่ปุ่ม w a s d เท่านั้น ** คือ
- user เป็นฝ่าย <span style="font-weight:bold; color: green;">ชนะ</span> คือเดินจนกว่าจะเจอ hat พร้อมข้อความว่า <span style="font-weight:bold;">"CONGRATULATIONS! You found the hat."</span>
- user เป็นฝ่าย <span style="font-weight:bold; color: red;"> Loses</span> มี 2 กรณีด้วยกัน คือ 
 
  <span style="font-weight:bold; color: red;"> กรณีที่ 1</span> เดินไปเจอ (hole) จะถือว่าแพ้จบเกมทันที พร้อมขึ้นข้อความว่า <span style="font-weight:bold;">"GAME OVER! You fell into a hole."</span>

  <span style="font-weight:bold; color: red;"> กรณีที่ 2</span> เดินออกนอกพื้นที่ outside  ก็จะถือว่าแพ้จบเกมทันทีเช่นกัน พร้อมขึ้นข้อความว่า <span style="font-weight:bold;">"GAME OVER! You moved outside the field."</span>

<span style="font-*weight:bold; color: yellow;">Flowchart:</span>

<a href="> https://www.figma.com/board/45uhQFrPRWIvUImszRdyrh/Untitled?node-id=0-1"> Link click </a>

<img src="image/flowchart.png">
