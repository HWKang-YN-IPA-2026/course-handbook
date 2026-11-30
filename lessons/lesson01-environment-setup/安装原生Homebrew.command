#!/bin/bash
set -euo pipefail

echo "本脚本将为Apple Silicon Mac安装原生Homebrew到 /opt/homebrew。"
echo "现有 /usr/local 下的Intel Homebrew不会被删除。"
echo

if [[ "$(uname -m)" != "arm64" ]]; then
  echo "错误：当前机器不是arm64架构，脚本停止。" >&2
  exit 1
fi

installer_file="/private/tmp/homebrew-install.sh"

echo "[1/4] 下载Homebrew官方安装脚本……"
/usr/bin/curl -fsSL \
  https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh \
  -o "$installer_file"

echo "[2/4] 运行官方安装脚本……"
echo "系统可能要求输入本机管理员密码。输入时不会显示字符。"
/bin/bash "$installer_file"

if [[ ! -x "/opt/homebrew/bin/brew" ]]; then
  echo "错误：未发现 /opt/homebrew/bin/brew，请检查上面的安装输出。" >&2
  exit 1
fi

echo "[3/4] 配置zsh环境……"
profile_file="${ZDOTDIR:-$HOME}/.zprofile"
shellenv_line='eval "$(/opt/homebrew/bin/brew shellenv)"'

if ! /usr/bin/grep -Fq "$shellenv_line" "$profile_file" 2>/dev/null; then
  printf '\n%s\n' "$shellenv_line" >> "$profile_file"
fi

eval "$(/opt/homebrew/bin/brew shellenv)"

echo "[4/4] 验证安装……"
/opt/homebrew/bin/brew --version
/opt/homebrew/bin/brew --prefix

echo
echo "Homebrew安装完成。"
echo "请关闭并重新打开终端，然后执行：brew --prefix"
echo "正确结果应为：/opt/homebrew"
