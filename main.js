"use strict";
import promptSync from "prompt-sync";

const prompt = promptSync({ sigint: true });

// Board tiles
const PLAYER = "*";
const EMPTY = "░";
const HOLE = "O";
const HAT = "^";

// Hardcoded board
let board = [
	[PLAYER, EMPTY, HOLE],
	[EMPTY, HOLE, EMPTY],
	[EMPTY, HAT, EMPTY],
];

// Game state
let playerRow = 0;
let playerCol = 0;
let playing = true;

// Print board
function printBoard(board) {
	console.log("Find the Hat Game (w:UP, s:Down, a:Left, d:Right, q:Quite)");
	console.log("----------------------");
	for (const row of board){
		console.log(row.join(''));  // row.join คือรวมตัวแปรทั้งหมดในแถวนั้น และconsole.log เพื่อแสดงตัวแปรทั้งหมดที่รวมกันก่อนหน้าออกมาเป็นบอร์ด
	}
	console.log("----------------------");
}


// ออกนอกขอบเขต
function isOutOfBounds(row, col, Board) {
    return (
        row < 0 ||
        row >= Board.length ||
        col < 0 ||
        col >= Board[0].length
    );
}

// Input Validation รับค่าจาก user ที่พิมพ์เข้ามาพร้อมตรวจสอบการ input ของ user ว่าถูกหรือไม่ + สร้างเงื่อนไข
function getInput() {
    let input;
    const validMoves = ['w', 'a', 's', 'd', 'q'];
    // ใช้ function getinput เพื่อคืนค่าที่เป็น true และประกาศตัวแปรโดยใช้ let = input เพื่อเก็บข้อมูลจาก user ได้ซ้ำๆในลูป
    // ใช้ const เพื่อเก็บค่า input ที่userป้อนเข้ามาอันที่ถูกต้องทั้งหมด คือ  w a s d q

    while (true) {
        input = prompt("Which way? (w/a/s/d, or q to quit): ");

        if (input === null) return 'q';
        const move = input.toLowerCase();

        if (validMoves.includes(move)) {
            return move;
        } else {
            console.log("SORRY YOU CAN TYPE ONLY W / A / S / D. PLEASE TYPE AGAIN.");
        }
    }
    // เมื่อผู้ใช้ไม่ได้ป้อนข้อมูลหรือกดปิด terminal จะคืนค่าเป็น q เกมจะจบลง และคำสั่ง const move เพื่อแปลง input ตัวอักษรพิมพ์ใหญ่ให้เป็นอักษรพิมพ์เล็ก
    // if (validMoves.includes(move)) เพื่อเช็คตัวแปร move มีอยู่ใน vaildMove ไหม ถ้าใช่ให้ออกจากลูป ถ้าไม่ใช่ ให้แสดงข้อความแจ้งเตือน และกลับไปให้ผู้ใช้ป้อนค่าใหม่อีกรอบ
}


// Handle Move Logic
function handleMove(direction) {
    let newRow = playerRow;
    let newCol = playerCol;


	// คำนวณ Position
    switch (direction) {
        case 'w': newRow -= 1; break;
        case 's': newRow += 1; break;
        case 'a': newCol -= 1; break;
        case 'd': newCol += 1; break;
        default: return;
    }

// A. Check Loss 1: Out of Bounds
    if (isOutOfBounds(newRow, newCol, board)) {
        playing = false;
        board[playerRow][playerCol] = EMPTY;
        console.log("GAME OVER! You moved outside the field.");
        return;
    }

    const nextTile = board[newRow][newCol];

// B. Check Loss 2: Hole / C. Check Win: Hat
    if (nextTile === HOLE) {
        playing = false;
        board[playerRow][playerCol] = EMPTY;
        board[newRow][newCol] = PLAYER;
        console.log("GAME OVER! You fell into a hole (O).");
    } else if (nextTile === HAT) {
        playing = false;
        board[playerRow][playerCol] = EMPTY;
        board[newRow][newCol] = PLAYER;
        console.log("CONGRATULATIONS! You found the hat (^). YOU WIN!");
    } else {
// ถ้าไม่แพ้/ไม่ชนะ และไม่นอกขอบเขต แสดงว่าเป็นทางเดินที่ถูกต้อง วนลูปเดินต่อไปเรื่อยๆ

        // 1. ลบผู้เล่นออกจากตำแหน่งเก่า และแทนที่กลับมาด้วยสัญลักษณ์ EMPTY เดิม
        board[playerRow][playerCol] = EMPTY;

        // 2. อัพเดตตำแหน่งตัวแปร Global
        playerRow = newRow;
        playerCol = newCol;

        // 3. วางผู้เล่นลงในตำแหน่งใหม่ ทำให้เห็นสัญลักษณ์ของ PLAYER = "*" ในตำแหน่งใหม่ที่ผ่านการอัพเดตจาก ขั้นตอนที่ 2
        board[playerRow][playerCol] = PLAYER;
    }
}

// --- GAME PLAY LOOP  ---
while (playing) {
    printBoard(board);

    const input = getInput();

    if (input === 'q') {
        playing = false;
        console.log("Game quit by user.");
        break;
    }
    handleMove(input);
}

// Final board print
printBoard(board);
console.log("Thanks for playing!");