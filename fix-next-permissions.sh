#!/bin/bash
# إصلاح صلاحيات مجلد .next ثم حذفه
# شغّل من الطرفية: chmod +x fix-next-permissions.sh && ./fix-next-permissions.sh

cd "$(dirname "$0")"

echo "Stopping any process on ports 3000 and 3001..."
lsof -ti:3000,3001 2>/dev/null | xargs kill -9 2>/dev/null || true

echo "Fixing ownership of .next (may ask for your password)..."
sudo chown -R "$(whoami):staff" .next 2>/dev/null || true

echo "Removing .next folder..."
rm -rf .next

if [ ! -d .next ]; then
  echo "Done. You can now run: npm run dev"
else
  echo "Some files could not be removed. Try: sudo rm -rf .next"
fi
