#!/bin/bash
# =========================================================
# GitHubリポジトリ作成 & push スクリプト
# 使い方:
#   export GITHUB_TOKEN=your_personal_access_token
#   export GITHUB_USER=your_github_username
#   bash setup_github.sh
# =========================================================

set -e

REPO_NAME="kondate-app"
REPO_DESC="🍱 AI献立サポートアプリ - 季節旬食材×履歴学習×タッチ買い物リスト"

if [ -z "$GITHUB_TOKEN" ] || [ -z "$GITHUB_USER" ]; then
  echo "❌ 環境変数を設定してください:"
  echo "   export GITHUB_TOKEN=ghp_xxxxxxxxxxxx"
  echo "   export GITHUB_USER=your_github_username"
  exit 1
fi

echo "📦 GitHubリポジトリを作成中: $GITHUB_USER/$REPO_NAME"

# Create repo via GitHub API
HTTP_STATUS=$(curl -s -o /tmp/gh_response.json -w "%{http_code}" \
  -X POST \
  -H "Authorization: token $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github.v3+json" \
  https://api.github.com/user/repos \
  -d "{
    \"name\": \"$REPO_NAME\",
    \"description\": \"$REPO_DESC\",
    \"private\": false,
    \"auto_init\": false
  }")

if [ "$HTTP_STATUS" = "201" ]; then
  echo "✅ リポジトリ作成成功！"
elif [ "$HTTP_STATUS" = "422" ]; then
  echo "⚠️  リポジトリは既に存在します。pushを続行します。"
else
  echo "❌ リポジトリ作成失敗 (HTTP $HTTP_STATUS)"
  cat /tmp/gh_response.json
  exit 1
fi

echo "🚀 GitHubへpush中..."
git remote remove origin 2>/dev/null || true
git remote add origin "https://${GITHUB_TOKEN}@github.com/${GITHUB_USER}/${REPO_NAME}.git"
git push -u origin main

echo ""
echo "🎉 完了！リポジトリURL:"
echo "   https://github.com/$GITHUB_USER/$REPO_NAME"
