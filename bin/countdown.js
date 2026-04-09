#!/usr/bin/env node

'use strict';

const readline = require('readline');

// Parse command-line arguments
const args = process.argv.slice(2);

if (args.includes('--help') || args.includes('-h')) {
  console.log(`用法: countdown [秒数]

Node.js 命令行倒计时工具

参数:
  秒数        倒计时秒数 (1-86400)

选项:
  --help, -h  显示帮助信息

示例:
  countdown 30      # 倒计时 30 秒
  countdown         # 交互式输入秒数`);
  process.exit(0);
}

function validate(input) {
  const num = Number(input);
  if (isNaN(num) || input.trim() === '') {
    console.error('错误：请输入有效的数字');
    process.exit(1);
  }
  if (num <= 0) {
    console.error('错误：秒数必须大于 0');
    process.exit(1);
  }
  if (num > 86400) {
    console.error('错误：最大支持 86400 秒（24小时）');
    process.exit(1);
  }
  return Math.floor(num);
}

function formatTime(seconds) {
  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

function startCountdown(totalSeconds) {
  let remaining = totalSeconds;

  const timer = setInterval(() => {
    process.stdout.write(`\r⏳ ${formatTime(remaining)}`);
    if (remaining === 0) {
      clearInterval(timer);
      process.stdout.write('\n');
      console.log('🔔 时间到！');
      process.stdout.write('\x07');
      process.exit(0);
    }
    remaining--;
  }, 1000);

  // Show initial value immediately
  process.stdout.write(`\r⏳ ${formatTime(remaining)}`);
  remaining--;
}

if (args.length > 0) {
  const seconds = validate(args[0]);
  startCountdown(seconds);
} else {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  rl.question('请输入倒计时秒数：', (answer) => {
    rl.close();
    const seconds = validate(answer);
    startCountdown(seconds);
  });
}
