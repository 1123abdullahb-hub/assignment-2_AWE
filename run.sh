#!/usr/bin/env sh

set -eu

ROOT=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)

cleanup() {
  trap - EXIT INT TERM
  if [ -n "${TASK1_PID:-}" ]; then kill "$TASK1_PID" 2>/dev/null || true; fi
  if [ -n "${TASK2_PID:-}" ]; then kill "$TASK2_PID" 2>/dev/null || true; fi
  exit 0
}

trap cleanup EXIT INT TERM

if [ ! -d "$ROOT/TASK-1/node_modules" ]; then
  echo "Installing Task 1 dependencies..."
  (cd "$ROOT/TASK-1" && npm install)
fi

if [ ! -d "$ROOT/TASK-2/node_modules" ]; then
  echo "Installing Task 2 dependencies..."
  (cd "$ROOT/TASK-2" && npm install)
fi

echo "Starting Task 1..."
(cd "$ROOT/TASK-1" && npm start) &
TASK1_PID=$!

echo "Starting Task 2..."
(cd "$ROOT/TASK-2" && npm start) &
TASK2_PID=$!

echo ""
echo "CampusConnect is starting:"
echo "  Task 1: http://localhost:3001"
echo "  Task 2: http://localhost:3002"
echo ""
echo "Press Ctrl+C to stop both servers."

wait
